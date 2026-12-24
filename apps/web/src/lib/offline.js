/* On the home screen, or in a mobile app's own window */
export const installed = () =>
  matchMedia('(display-mode: standalone)').matches || navigator.standalone === true;

/* Works without a connection after the first visit, and asks the browser to keep saved answers once installed. */
export function keepOffline(worker) {
  if (import.meta.env.PROD && 'serviceWorker' in navigator)
    navigator.serviceWorker.register(worker).catch(() => {});
  if (installed()) navigator.storage?.persist?.().catch(() => {});
}
