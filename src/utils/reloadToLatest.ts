const UPDATE_TIMEOUT_MS = 15000;

/**
 * A plain reload is answered from the service worker's cache, i.e. the old
 * version. So fetch and activate the new service worker first, then reload.
 */
export async function reloadToLatest() {
  try {
    const registration = await navigator.serviceWorker?.getRegistration();
    if (registration) {
      await registration.update();
      const worker = registration.waiting ?? registration.installing;
      if (worker) await activate(worker);
    }
  } catch (e) {
    console.error("Could not update the service worker", e);
  }
  window.location.reload();
}

function activate(worker: ServiceWorker) {
  return new Promise<void>((resolve) => {
    const onStateChange = () => {
      if (worker.state === "installed") {
        worker.postMessage({ type: "SKIP_WAITING" });
      } else if (worker.state === "activated" || worker.state === "redundant") {
        resolve();
      }
    };
    worker.addEventListener("statechange", onStateChange);
    onStateChange();
    setTimeout(resolve, UPDATE_TIMEOUT_MS);
  });
}
