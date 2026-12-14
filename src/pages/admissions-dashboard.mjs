export default {
  title: 'Admissions Dashboard',
  description: 'Staff admissions enquiries.',
  noIndex: true,
  render: ({ masthead, url }) => `
    ${masthead('Staff', 'Admissions dashboard', 'Review admissions enquiries and track follow-up.')}
    <section class="section"><div class="shell" data-admissions-dashboard>
      <p role="status" data-dashboard-message>Checking your session…</p>
      <form class="enquiry-form" data-staff-login hidden>
        <label>School email <input type="email" name="email" autocomplete="email" maxlength="120" required></label>
        <button class="button button-blue" type="submit">Email a sign-in code</button>
      </form>
      <form class="enquiry-form" data-staff-code hidden>
        <label>Six-digit code <input name="code" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]{6}" maxlength="6" required></label>
        <button class="button button-blue" type="submit">Sign in</button>
        <button class="button button-blue" type="button" data-change-address>Use a different email</button>
      </form>
      <section data-staff-inbox hidden aria-label="Enquiries">
        <div class="admissions-toolbar">
          <label>Status <select data-status-filter>
            <option value="">All enquiries</option><option value="new">New</option>
            <option value="contacted">Contacted</option><option value="closed">Closed</option>
          </select></label>
          <button class="button button-blue" type="button" data-sign-out>Sign out</button>
        </div>
        <div class="admissions-inbox" data-enquiries></div>
        <button class="button button-blue" type="button" data-load-more hidden>Load more enquiries</button>
      </section>
    </div></section>
    <script type="module" src="${url('assets/admissions-dashboard.js')}"></script>`,
};
