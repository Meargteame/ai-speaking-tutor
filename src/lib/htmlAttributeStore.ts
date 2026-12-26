/**
 * A tiny external store backed by an attribute on <html>, persisted to
 * localStorage. Used for theme (data-theme), locale (lang) and
 * the minimized sidebar (data-sidebar).
 *
 * The attribute is the source of truth: the pre-hydration script in
 * layout.tsx sets it before first paint, and a MutationObserver notifies
 * React (via useSyncExternalStore) whenever anything changes it.
 */
export function createHtmlAttributeStore<T extends string>(options: {
  attribute: string;
  storageKey: string;
  fallback: T;
  isValid: (value: unknown) => value is T;
}) {
  const { attribute, storageKey, fallback, isValid } = options;

  function get(): T {
    const value = document.documentElement.getAttribute(attribute);
    return isValid(value) ? value : fallback;
  }

  function set(value: T) {
    document.documentElement.setAttribute(attribute, value);
    try {
      localStorage.setItem(storageKey, value);
    } catch {
      // Private mode / storage disabled: the attribute still updates.
    }
  }

  function subscribe(onChange: () => void) {
    const observer = new MutationObserver(onChange);
    observer.observe(document.documentElement, { attributeFilter: [attribute] });
    return () => observer.disconnect();
  }

  return { get, set, subscribe, getServerSnapshot: () => fallback };
}

/** Keys shared with the inline pre-hydration script in layout.tsx. */
export const STORAGE_KEYS = {
  theme: "st-theme",
  locale: "st-locale",
  sidebar: "st-sidebar",
} as const;
