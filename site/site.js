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

// On the home page, mark the sidebar link of the section that has reached the top of the window.
if (document.body.hasAttribute('data-home')) {
  const links = [...document.querySelectorAll('[data-nav]')];
  const sections = ['writing', 'design', 'software', 'web-eras', 'visual-display'].map((id) => document.getElementById(id));
  let queued = false;
  const mark = () => {
    queued = false;
    const reached = sections.filter((section) => section.getBoundingClientRect().top <= 140).pop();
    const key = reached ? reached.id : 'overview';
    for (const a of links) a.toggleAttribute('aria-current', a.dataset.nav === key);
  };
  addEventListener('scroll', () => {
    if (!queued) { queued = true; requestAnimationFrame(mark); }
  }, { passive: true });
  mark();
}
