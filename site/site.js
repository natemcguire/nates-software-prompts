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

// On the home page, mark the sidebar link of the section in view.
if (document.body.hasAttribute('data-home') && 'IntersectionObserver' in window) {
  const links = new Map([...document.querySelectorAll('[data-nav]')].map((a) => [a.dataset.nav, a]));
  const mark = (key) => {
    for (const [name, a] of links) a.toggleAttribute('aria-current', name === key);
  };
  const seen = new Set();
  const watch = new IntersectionObserver((entries) => {
    for (const entry of entries) {
      if (entry.isIntersecting) seen.add(entry.target.id);
      else seen.delete(entry.target.id);
    }
    const order = ['writing', 'design', 'web-eras', 'visual-display'];
    mark(order.find((id) => seen.has(id)) || 'overview');
  }, { rootMargin: '-30% 0px -60% 0px' });
  for (const id of ['writing', 'design', 'web-eras', 'visual-display']) watch.observe(document.getElementById(id));
}
