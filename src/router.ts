import { useSyncExternalStore } from 'react';

// Normalizes path e.g. "/menu" -> "/menu/", "" -> "/"
export function normalizePath(path: string): string {
  if (!path || path === '/' || path === '') return '/';
  const clean = path.split('?')[0].split('#')[0];
  return clean.endsWith('/') ? clean : `${clean}/`;
}

let navigationRevision = 0;
const locationSubscribers = new Set<() => void>();

function publishLocationChange(): void {
  navigationRevision += 1;
  locationSubscribers.forEach((subscriber) => subscriber());
}

function handlePopState(): void {
  publishLocationChange();
}

function getLocationSnapshot(): string {
  if (typeof window === 'undefined') return '/';
  return `${window.location.pathname}${window.location.search}${window.location.hash}\u0000${navigationRevision}`;
}

function subscribeToLocation(onChange: () => void): () => void {
  locationSubscribers.add(onChange);
  if (locationSubscribers.size === 1) window.addEventListener('popstate', handlePopState);
  return () => {
    locationSubscribers.delete(onChange);
    if (locationSubscribers.size === 0) window.removeEventListener('popstate', handlePopState);
  };
}

function navigateTo(to: string, e?: React.MouseEvent): void {
  if (e && (e.metaKey || e.ctrlKey || e.shiftKey || e.altKey)) return;
  if (e) e.preventDefault();

  if (typeof window === 'undefined') return;
  if (/^(tel:|mailto:)/i.test(to)) {
    window.location.href = to;
    return;
  }

  const target = new URL(to, window.location.href);
  if (target.origin !== window.location.origin) {
    window.location.href = target.href;
    return;
  }

  const destination = `${target.pathname}${target.search}${target.hash}`;
  if (destination !== `${window.location.pathname}${window.location.search}${window.location.hash}`) {
    window.history.pushState({}, '', destination);
  }
  // All useRouter consumers subscribe to this same browser location store.
  publishLocationChange();
}

export function useRouter() {
  const navigationKey = useSyncExternalStore(
    subscribeToLocation,
    getLocationSnapshot,
    () => '/',
  );
  const currentPath = navigationKey.split('\u0000')[0];

  return { currentPath, navigationKey, navigate: navigateTo };
}
