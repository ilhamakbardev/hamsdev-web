'use client';

import { useSyncExternalStore } from 'react';

/**
 * Snapshot taken when the module is evaluated. On the server that is build
 * time (public pages are statically prerendered), so it is only ever used as
 * the pre-hydration value — never as what the visitor ends up reading.
 */
const PRERENDER_NOW = new Date();

/** Local (not UTC) calendar date, so the value matches the visitor's own day. */
function toLocalISODate(date: Date): string {
  const month = `${date.getMonth() + 1}`.padStart(2, '0');
  const day = `${date.getDate()}`.padStart(2, '0');
  return `${date.getFullYear()}-${month}-${day}`;
}

/**
 * The clock is read on demand rather than pushed, so there is nothing to
 * subscribe to. Snapshots below return primitives, which React compares by
 * value — so repeated reads stay stable and never loop.
 */
const subscribe = () => () => {};

/**
 * The current year on the visitor's clock.
 *
 * Public pages are statically prerendered, so a year computed during render on
 * the server would be frozen at build time and go stale every New Year. The
 * server snapshot keeps the static HTML (and no-JS visitors) sensible, then
 * React swaps in the visitor's own year after hydration.
 */
export function useCurrentYear(): number {
  return useSyncExternalStore(
    subscribe,
    () => new Date().getFullYear(),
    () => PRERENDER_NOW.getFullYear(),
  );
}

/** Today on the visitor's clock, as `YYYY-MM-DD`. */
export function useTodayISO(): string {
  return useSyncExternalStore(
    subscribe,
    () => toLocalISODate(new Date()),
    () => toLocalISODate(PRERENDER_NOW),
  );
}
