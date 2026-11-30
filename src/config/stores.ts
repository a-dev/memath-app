/** The numeric App Store ID, shared by the listing and Smart App Banner. */
export const APP_STORE_ID = '6834571955';

export type Store = {
  id: 'app-store' | 'google-play';
  name: string;
  url: string | null;
};

export const STORES: readonly Store[] = [
  {
    id: 'app-store',
    name: 'App Store',
    url: `https://apps.apple.com/app/memath-speed-math-game/id${APP_STORE_ID}`,
  },
  { id: 'google-play', name: 'Google Play', url: null },
];

export function isLive(store: Store): store is Store & { url: string } {
  return store.url !== null;
}
