/* Customer booking/account CRUD controls that build on app.js state. */
(function () {
  const slots = [
    'Now — 15 min away', 'Today — 5:30 AM', 'Today — 7:30 AM', 'Today — 10:00 AM',
    'Today — 1:00 PM', 'Today — 6:30 PM', 'Today — 9:30 PM', 'Today — 11:00 PM'
  ];
  const escapeHtml = value => String(value || '').replace(/[&<>'"]/g, char => ({ '&':'&amp;', '<':'&lt;', '>':'&gt;', "'":'&#39;', '"':'&quot;' })[char]);

  function openBookingEditor(id) {
    const booking = state.bookings.find(item => item.id === id);
    if (!booking) return;
    const options = slots.map(slot => `<option ${booking.slot === slot ? 'selected' : ''}>${slot}</option>`).join('');
    bookingContent.innerHTML = `<p class="eyebrow">UPDATE BOOKING</p><h2>${escapeHtml(booking.serviceName)}</h2><form class="form" id="bookingEditForm"><input type="hidden" name="id" value="${escapeHtml(booking.id)}"><label>New time slot<select name="slot">${options}</select></label><label>Address<textarea name="address" required>${escapeHtml(booking.address)}</textarea></label><label>Special instructions<textarea name="instructions">${escapeHtml(booking.instructions)}</textarea></label><label class="admin-check"><input type="checkbox" name="recurrence" value="weekly" ${booking.recurrence === 'weekly' ? 'checked' : ''}> Repeat weekly</label><button class="primary">Save booking changes <span>→</span></button></form>`;
    bookingDialog.showModal();
  }

  const originalRender = render;
  render = function () {
    originalRender();
    if (view === 'account' && window.nookDb?.configured && !document.querySelector('[data-action="delete-account"]')) {
      document.querySelector('.account-actions')?.insertAdjacentHTML('beforeend', '<button class="danger" data-action="delete-account">Delete my account <span>›</span></button>');
    }
  };

  document.addEventListener('submit', event => {
    if (event.target.id !== 'bookingEditForm') return;
    event.preventDefault();
    const form = new FormData(event.target);
    const booking = state.bookings.find(item => item.id === form.get('id'));
    if (!booking) return;
    const changes = { slot: form.get('slot'), address: form.get('address'), instructions: form.get('instructions') || '', recurrence: form.get('recurrence') === 'weekly' ? 'weekly' : 'one_time' };
    Object.assign(booking, changes); save(); bookingDialog.close(); render();
    if (window.nookDb?.configured) {
      window.nookDb.updateBooking(booking.id, { slot_label: changes.slot, customer_address: changes.address, instructions: changes.instructions, recurrence: changes.recurrence }).then(syncBookingsFromSupabase).catch(error => toastMessage(error.message));
    }
  });

  document.addEventListener('click', event => {
    const button = event.target.closest('[data-action]');
    if (!button) return;
    if (button.dataset.action === 'edit-booking') openBookingEditor(button.dataset.booking);
    if (button.dataset.action === 'delete-account') {
      if (!window.confirm('Delete your account, profile, and booking history permanently? This cannot be undone.')) return;
      window.nookDb.deleteMyAccount().then(async () => {
        await window.nookDb.signOut();
        localStorage.removeItem('nook-state');
        window.location.reload();
      }).catch(error => toastMessage(error.message));
    }
  });
}());
