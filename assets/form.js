// Service links preselect the matching option in the form.
const form = document.getElementById('lead-form');
const statusEl = document.getElementById('form-status');
const button = form.querySelector('button');

document.querySelectorAll('[data-service]').forEach((link) => {
  link.addEventListener('click', () => { form.elements.service.value = link.dataset.service; });
});

// Sends in the page. Without JavaScript the form posts to the same service directly.
form.addEventListener('submit', async (event) => {
  event.preventDefault();
  const data = Object.fromEntries(new FormData(form));
  button.disabled = true;
  button.textContent = 'Sending';
  statusEl.textContent = '';
  try {
    const response = await fetch(form.action.replace('formsubmit.co/', 'formsubmit.co/ajax/'), {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(data),
    });
    const result = await response.json();
    if (!response.ok || String(result.success) !== 'true') throw new Error(result.message);
    form.reset();
    statusEl.textContent = 'Your note was sent to Matt.';
  } catch {
    // Keep what they typed and offer the same note as an email.
    const address = decodeURIComponent(new URL(form.action).pathname.slice(1));
    const body = `${data.message}\n\n${[data.name, data.company, data.phone, data.service].filter(Boolean).join('\n')}`;
    const link = document.createElement('a');
    link.href = `mailto:${address}?subject=${encodeURIComponent('Inquiry: ' + data.service)}&body=${encodeURIComponent(body)}`;
    link.textContent = `Email it to ${address}`;
    statusEl.append('The note was not sent. ', link, ' instead; your text is already filled in.');
  } finally {
    button.disabled = false;
    button.textContent = 'Send to Matt';
  }
});
