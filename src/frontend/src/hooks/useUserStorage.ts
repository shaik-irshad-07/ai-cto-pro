/**
 * User-scoped localStorage utilities.
 * Keys are namespaced per user principal so every user starts with a clean slate.
 */
import { useInternetIdentity } from "./useInternetIdentity";

/**
 * Returns a storage-key prefixed with the current user's principal.
 * Falls back to "anonymous" when the user is not logged in.
 */
export function useUserStorageKey(key: string): string {
  const { identity } = useInternetIdentity();
  const principal = identity?.getPrincipal().toString() ?? "anonymous";
  return `${principal}:${key}`;
}

/**
 * Returns scoped load/save helpers for a given user principal.
 * Pass `principalStr` explicitly (from identity outside React) when needed.
 */
export function getScopedStorage(principalStr: string) {
  return {
    getKey: (key: string) => `${principalStr}:${key}`,
    load: <T>(key: string, fallback: T): T => {
      try {
        const raw = localStorage.getItem(`${principalStr}:${key}`);
        if (!raw) return fallback;
        return JSON.parse(raw) as T;
      } catch {
        return fallback;
      }
    },
    save: <T>(key: string, value: T): void => {
      localStorage.setItem(`${principalStr}:${key}`, JSON.stringify(value));
    },
    remove: (key: string): void => {
      localStorage.removeItem(`${principalStr}:${key}`);
    },
  };
}
