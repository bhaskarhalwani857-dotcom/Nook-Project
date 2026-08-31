(function () {
  let savedConfig = {};
  try { savedConfig = JSON.parse(localStorage.getItem('nook-supabase-config') || '{}'); } catch (_) { savedConfig = {}; }
  const config = savedConfig.url ? savedConfig : (window.NOOK_SUPABASE_CONFIG || {});
  const configured = /^https:\/\/.+\.supabase\.co$/i.test(config.url || '') &&
    /^(eyJ|sb_publishable_)/.test(config.publishableKey || '');
  const client = configured && window.supabase
    ? window.supabase.createClient(config.url, config.publishableKey, { auth: { persistSession: true, autoRefreshToken: true } })
    : null;

  window.nookDb = {
    configured: Boolean(client),
    client,
    configure(url, publishableKey) {
      const validUrl = /^https:\/\/.+\.supabase\.co$/i.test(url || '');
      const validKey = /^(eyJ|sb_publishable_)/.test(publishableKey || '');
      if (!validUrl || !validKey) throw new Error('Enter a valid Supabase project URL and publishable/anon key.');
      localStorage.setItem('nook-supabase-config', JSON.stringify({ url, publishableKey }));
      window.location.reload();
    },
    async listHelpers(city) {
      if (!client) return null;
      const { data, error } = await client.from('helpers').select('*').eq('city', city).eq('active', true).eq('accepting_jobs', true).order('eta_minutes');
      if (error) throw error;
      return data.map(row => ({
        id: row.id, name: row.display_name, initials: row.initials, area: row.area,
        skills: row.skills || [], rating: Number(row.rating), jobs: row.completed_jobs,
        eta: row.eta_minutes, safetyChecked: row.safety_checked, languages: row.languages || [],
        hourlyRate: row.hourly_rate, acceptingJobs: row.accepting_jobs
      }));
    },
    async getCurrentUser() {
      if (!client) return null;
      const { data: { user }, error } = await client.auth.getUser();
      if (error) throw error;
      return user;
    },
    async signIn(email, password) {
      if (!client) throw new Error('Supabase is not configured.');
      const { error } = await client.auth.signInWithPassword({ email, password });
      if (error) throw error;
    },
    async signUp(email, password, fullName) {
      if (!client) throw new Error('Supabase is not configured.');
      const { error } = await client.auth.signUp({ email, password, options: { data: { full_name: fullName } } });
      if (error) throw error;
    },
    async saveCustomer(profile) {
      if (!client) return false;
      const { error } = await client.rpc('update_my_customer_profile', {
        new_full_name: profile.name, new_phone: profile.phone || '', new_address: profile.address, new_city: profile.city || ''
      });
      if (error) throw error;
      return true;
    },
    async saveBooking(booking, helperId) {
      if (!client || !helperId) return false;
      const { data: { user } } = await client.auth.getUser();
      if (!user) return false;
      const { data, error } = await client.rpc('create_my_booking', { new_helper_id: helperId, new_service_name: booking.serviceName, new_address: booking.address, new_slot_label: booking.slot, new_instructions: booking.instructions || '', new_recurrence: booking.recurrence });
      if (error) throw error;
      return data;
    },
    async listBookings() {
      if (!client) return null;
      const { data, error } = await client.from('bookings').select('id, service_name, status, customer_address, slot_label, instructions, recurrence, created_at, helpers(display_name)').order('created_at', { ascending: false });
      if (error) throw error;
      return data;
    },
    async updateBookingStatus(id, status) {
      if (!client) return null;
      if (status !== 'cancelled') throw new Error('Only booking cancellation is available to customers.');
      const { data, error } = await client.rpc('cancel_my_booking', { booking_id: id });
      if (error) throw error;
      return data;
    },
    async updateBooking(id, changes) {
      if (!client) return null;
      const { data, error } = await client.rpc('update_my_booking', { booking_id: id, new_slot_label: changes.slot_label || '', new_address: changes.customer_address, new_instructions: changes.instructions || '', new_recurrence: changes.recurrence });
      if (error) throw error;
      return data;
    },
    async deleteBooking(id) {
      if (!client) return false;
      const { error } = await client.from('bookings').delete().eq('id', id);
      if (error) throw error;
      return true;
    },
    async manageCustomers(action, payload = {}) {
      if (!client) throw new Error('Supabase is not configured.');
      const { data, error } = await client.functions.invoke('admin-users', { body: { action, ...payload } });
      if (error) throw error;
      if (data?.error) throw new Error(data.error);
      return data;
    },
    async deleteMyAccount() {
      if (!client) throw new Error('Supabase is not configured.');
      const { data, error } = await client.functions.invoke('delete-account', { body: {} });
      if (error) throw error;
      if (data?.error) throw new Error(data.error);
      return data;
    },
    async signOut() {
      if (!client) return;
      const { error } = await client.auth.signOut();
      if (error) throw error;
    },
    subscribeToHelpers(onChange) {
      if (!client) return null;
      return client.channel('helpers-sync').on('postgres_changes', { event: '*', schema: 'public', table: 'helpers' }, onChange).subscribe();
    }
  };
}());
