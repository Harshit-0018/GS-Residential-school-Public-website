const dashboard = document.querySelector('[data-admissions-dashboard]');
const login = dashboard.querySelector('[data-staff-login]');
const code = dashboard.querySelector('[data-staff-code]');
const inbox = dashboard.querySelector('[data-staff-inbox]');
const message = dashboard.querySelector('[data-dashboard-message]');
const list = dashboard.querySelector('[data-enquiries]');
const filter = dashboard.querySelector('[data-status-filter]');
const more = dashboard.querySelector('[data-load-more]');
const signOut = dashboard.querySelector('[data-sign-out]');
const statusNames = { new: 'New', contacted: 'Contacted', closed: 'Closed' };
const dateFormat = new Intl.DateTimeFormat('en-IN', {
  dateStyle: 'medium', timeStyle: 'short', timeZone: 'Asia/Kolkata'
});
let email = '';
let cursor;
let loadVersion = 0;

function show(panel) {
  for (const section of [login, code, inbox]) section.hidden = section !== panel;
  if (panel !== inbox) {
    loadVersion++;
    list.replaceChildren();
    cursor = undefined;
  }
}

async function api(query = '', body) {
  const response = await fetch('/api/admissions/staff' + query, body ? {
    method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body)
  } : {});
  const data = await response.json();
  if (!response.ok) throw Object.assign(new Error(data.error || 'Request failed.'), { status: response.status });
  return data;
}

function report(error) {
  if (error.status === 401 && !inbox.hidden) show(login);
  message.textContent = error.message;
}

function element(tag, text) {
  const node = document.createElement(tag);
  node.textContent = text;
  return node;
}

function enquiryCard(entry) {
  const card = document.createElement('article');
  card.className = 'info-card';
  card.append(
    element('h2', entry.parent),
    element('p', entry.grade + ' · ' + dateFormat.format(new Date(entry.created_at))),
    element('p', entry.question)
  );
  const reply = element('a', entry.email);
  reply.href = 'mailto:' + encodeURIComponent(entry.email);
  card.append(reply);
  if (entry.phone) card.append(element('p', entry.phone));
  const retryDeadline = Date.parse(entry.created_at) + 23 * 60 * 60 * 1000;
  const deliveryStatus = entry.email_sent_at ? 'Email provider accepted the notification' :
    Date.now() < retryDeadline ? 'Email notification pending' : 'Email notification needs attention';
  card.append(element('p', deliveryStatus));
  const label = element('label', 'Enquiry status ');
  const select = document.createElement('select');
  for (const [value, name] of Object.entries(statusNames)) select.add(new Option(name, value));
  select.value = entry.status;
  label.append(select);
  card.append(label);
  select.addEventListener('change', async () => {
    select.disabled = true;
    try {
      const result = await api('', { action: 'update-status', id: entry.id, status: select.value, previousStatus: entry.status });
      entry.status = result.status;
      message.textContent = 'Enquiry marked ' + statusNames[entry.status].toLowerCase() + '.';
      if (filter.value && entry.status !== filter.value) card.remove();
    } catch (error) {
      select.value = entry.status;
      report(error);
    } finally {
      select.disabled = false;
    }
  });
  return card;
}

async function loadEnquiries(append = false) {
  const currentLoad = ++loadVersion;
  const params = new URLSearchParams({ status: filter.value });
  if (append && cursor) {
    params.set('before', cursor.created_at);
    params.set('beforeId', cursor.id);
  }
  more.hidden = true;
  if (!append) list.replaceChildren();
  message.textContent = 'Loading enquiries…';
  try {
    const result = await api('?' + params);
    if (currentLoad !== loadVersion) return;
    show(inbox);
    list.append(...result.enquiries.map(enquiryCard));
    cursor = result.enquiries.at(-1);
    more.hidden = !result.hasMore;
    message.textContent = list.childElementCount ? '' : 'No enquiries in this view.';
  } catch (error) {
    if (currentLoad !== loadVersion) return;
    if (error.status === 401) {
      const wasSignedIn = !inbox.hidden;
      show(login);
      message.textContent = wasSignedIn ? 'Your session ended. Sign in again.' : '';
    } else {
      show(login);
      report(error);
    }
  }
}

function submit(form, handler) {
  form.addEventListener('submit', async (event) => {
    event.preventDefault();
    const button = form.querySelector('[type="submit"]');
    button.disabled = true;
    message.textContent = 'Please wait…';
    try { await handler(new FormData(form)); }
    catch (error) { report(error); }
    finally { button.disabled = false; }
  });
}

submit(login, async (data) => {
  email = data.get('email');
  const result = await api('', { action: 'request-code', email });
  show(code);
  code.elements.code.focus();
  message.textContent = result.message;
});
submit(code, async (data) => {
  await api('', { action: 'verify-code', email, code: data.get('code') });
  code.reset();
  await loadEnquiries();
});
dashboard.querySelector('[data-change-address]').addEventListener('click', () => {
  code.reset();
  show(login);
  login.elements.email.focus();
  message.textContent = '';
});
signOut.addEventListener('click', async () => {
  signOut.disabled = true;
  try {
    await api('', { action: 'sign-out' });
    show(login);
    message.textContent = 'Signed out.';
  } catch (error) { report(error); }
  finally { signOut.disabled = false; }
});
filter.addEventListener('change', () => loadEnquiries());
more.addEventListener('click', () => loadEnquiries(true));
await loadEnquiries();
