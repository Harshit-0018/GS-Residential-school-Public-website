const form = document.querySelector('[data-admissions-enquiry]');
if (form) {
  const status = form.querySelector('.form-status');
  const submit = form.querySelector('[type="submit"]');
  const submission = crypto.randomUUID();
  submit.disabled = false;
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    submit.disabled = true;
    status.hidden = false;
    status.textContent = 'Sending your enquiry…';
    try {
      const body = new URLSearchParams(new FormData(form));
      body.set('submission', submission);
      const response = await fetch(form.action, { method: 'POST', body });
      const result = await response.json();
      if (!response.ok || !result.saved) throw new Error(result.error || 'Unable to save your enquiry.');
      location.assign('../enquiry-received/');
    } catch (error) {
      status.textContent = error instanceof TypeError ? 'Connection interrupted. Please try again.' : error.message;
      submit.disabled = false;
    }
  });
}
