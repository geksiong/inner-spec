/* Short messages at the bottom of the screen. The element is in layouts/Base.astro. */
const PENDING = 'inner-spec:toast';
let timer;

export function toast(text) {
  const box = document.getElementById('toast');
  box.textContent = text;
  clearTimeout(timer);
  timer = setTimeout(() => (box.textContent = ''), 2600);
}

/* Go to a page and show the message there. */
export function leaveFor(url, text) {
  try {
    if (text) sessionStorage.setItem(PENDING, text);
  } catch {
    /* the message is not essential */
  }
  location.href = url;
}

export function showPendingToast() {
  try {
    const text = sessionStorage.getItem(PENDING);
    sessionStorage.removeItem(PENDING);
    if (text) toast(text);
  } catch {
    /* the message is not essential */
  }
}

export async function copy(text, done) {
  try {
    await navigator.clipboard.writeText(text);
    toast(done);
  } catch {
    toast('Copying was blocked by this browser');
  }
}
