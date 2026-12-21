// Copy buttons: put the prompt text on the clipboard and say so.
const raw = document.getElementById('raw');
for (const button of document.querySelectorAll('[data-copy]')) {
  const label = button.textContent;
  button.addEventListener('click', async () => {
    let done = false;
    try {
      await navigator.clipboard.writeText(raw.value);
      done = true;
    } catch (error) {
      // Older browsers and pages opened from a file: select the text and use the copy command.
      raw.hidden = false;
      raw.select();
      done = document.execCommand('copy');
      raw.hidden = true;
    }
    button.textContent = done ? 'Copied' : 'Copy failed. Select the text below.';
    button.toggleAttribute('data-done', done);
    setTimeout(() => {
      button.textContent = label;
      button.removeAttribute('data-done');
    }, 2200);
  });
}
