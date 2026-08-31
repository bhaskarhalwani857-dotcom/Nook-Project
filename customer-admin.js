/* Admin-side customer CRUD through the admin-users Edge Function. */
(function () {
  let customers = [];
  const esc = value => { const node = document.createElement('div'); node.textContent = value || ''; return node.innerHTML; };
  const cities = ['Delhi', 'Bengaluru', 'Mumbai', 'Pune', 'Dehradun', 'Hyderabad'];

  function customerForm(customer = {}) {
    const existing = Boolean(customer.id);
    const cityOptions = cities.map(city => `<option ${customer.city === city || (!customer.city && city === 'Delhi') ? 'selected' : ''}>${city}</option>`).join('');
    return `<form class="form admin-form" id="customerForm"><input type="hidden" name="id" value="${esc(customer.id)}"><label>Full name<input name="full_name" required value="${esc(customer.full_name || 'Test Customer')}"></label><label>Email<input type="email" name="email" required value="${esc(customer.email || 'customer@nook.test')}"></label><label>Phone<input name="phone" required value="${esc(customer.phone || '0000000000')}"></label><label>${existing ? 'New password (optional)' : 'Password'}<input type="password" name="password" ${existing ? '' : 'required minlength="6"'} value="${existing ? '' : 'DemoPass123!'}"></label><label>Address<textarea name="default_address" required>${esc(customer.default_address || 'Flat 302, Maple Residency, Koramangala')}</textarea></label><label>City<select name="city">${cityOptions}</select></label><button class="primary">${existing ? 'Save customer changes' : 'Create customer'} <span>→</span></button></form>`;
  }

  async function loadCustomers() {
    const panel = document.querySelector('#customersPanel');
    if (!panel || !window.nookDb?.configured) return;
    try {
      const result = await window.nookDb.manageCustomers('list');
      customers = result.customers || [];
      const rows = customers.map(customer => `<article class="admin-helper"><span class="avatar">${esc((customer.full_name || 'C').slice(0,2).toUpperCase())}</span><div><strong>${esc(customer.full_name)}</strong><small>${esc(customer.email)} · ${esc(customer.city || 'No city')}</small></div><button class="text-button" data-customer-edit="${customer.id}">Edit</button><button class="danger" data-customer-delete="${customer.id}" data-customer-name="${esc(customer.full_name)}">Delete</button></article>`).join('') || '<p class="admin-empty">No customer records yet.</p>';
      panel.innerHTML = `<h2>Manage customers</h2><section class="admin-card"><h3>Create customer</h3>${customerForm()}</section><div class="admin-list">${rows}</div>`;
    } catch (error) { panel.innerHTML = `<p class="admin-error">Customer management unavailable: ${esc(error.message)}</p>`; }
  }

  const dashboardBase = dashboard;
  dashboard = async function () { await dashboardBase(); adminApp.insertAdjacentHTML('beforeend', '<section id="customersPanel" class="admin-list"></section>'); await loadCustomers(); };

  document.addEventListener('submit', async event => {
    if (event.target.id !== 'customerForm') return;
    event.preventDefault();
    const data = Object.fromEntries(new FormData(event.target));
    try { await window.nookDb.manageCustomers(data.id ? 'update' : 'create', data); toastAdmin(data.id ? 'Customer updated.' : 'Customer created.'); await loadCustomers(); }
    catch (error) { toastAdmin(error.message); }
  });

  document.addEventListener('click', async event => {
    const editId = event.target.dataset.customerEdit, deleteId = event.target.dataset.customerDelete;
    if (editId) { document.querySelector('#customerForm').outerHTML = customerForm(customers.find(customer => customer.id === editId)); document.querySelector('#customersPanel').scrollIntoView({ behavior: 'smooth' }); }
    if (deleteId) { if (!window.confirm(`Delete ${event.target.dataset.customerName || 'this customer'} and all bookings? This cannot be undone.`)) return; try { await window.nookDb.manageCustomers('delete', { id: deleteId }); toastAdmin('Customer deleted.'); await loadCustomers(); } catch (error) { toastAdmin(error.message); } }
  });
}());
