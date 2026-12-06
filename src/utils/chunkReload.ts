// After a deploy the old JS chunks are gone. A tab (or a cached index.html)
// that still points at them fails to import a lazy route and React renders
// nothing: the white screen. Reload once to pick up the new build; the
// session flag stops a reload loop if the failure has another cause.
const FLAG = 'evo:chunk-reload-at';
const WINDOW_MS = 10 * 60_000;

export const shouldReloadForChunkError = (now: number, storage: Pick<Storage, 'getItem' | 'setItem'>): boolean => {
  const last = Number(storage.getItem(FLAG) || 0);
  if (last && now - last < WINDOW_MS) return false;
  storage.setItem(FLAG, String(now));
  return true;
};

export const installChunkReload = (): void => {
  const reload = (event?: Event) => {
    try {
      if (!shouldReloadForChunkError(Date.now(), window.sessionStorage)) return;
    } catch {
      return;
    }
    event?.preventDefault();
    window.location.reload();
  };

  window.addEventListener('vite:preloadError', reload);
  window.addEventListener('unhandledrejection', event => {
    const message = String((event.reason as { message?: string })?.message ?? event.reason ?? '');
    if (/Failed to fetch dynamically imported module|Importing a module script failed|error loading dynamically imported module/i.test(message)) {
      reload(event);
    }
  });
};
