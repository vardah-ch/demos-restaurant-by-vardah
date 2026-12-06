import { useState } from 'react';

const KEY = 'demos-kitchen-notice';

/** Tells visitors what the browser keeps. Nothing is tracked, so this is a notice, not a consent wall. */
export function CookieNotice() {
  const [hidden, setHidden] = useState(() => {
    try {
      return localStorage.getItem(KEY) === '1';
    } catch {
      return true;
    }
  });
  if (hidden) return null;
  return (
    <div
      role="region"
      aria-label="Storage notice"
      className="fixed inset-x-3 bottom-3 z-50 flex flex-col gap-4 rounded-2xl border border-primary/10 bg-white p-4 shadow-lift sm:flex-row sm:items-center sm:justify-between md:inset-x-auto md:bottom-6 md:right-6 md:max-w-md"
    >
      <p className="text-sm leading-relaxed text-ink">
        Your cart and orders are saved in this browser so they are still there when you return. We don't use tracking or advertising cookies.
      </p>
      <button
        type="button"
        onClick={() => {
          try {
            localStorage.setItem(KEY, '1');
          } catch {
            /* storage blocked: just hide for this visit */
          }
          setHidden(true);
        }}
        className="shrink-0 rounded-full bg-primary px-5 py-2.5 text-sm font-semibold text-background hover:opacity-90"
      >
        OK
      </button>
    </div>
  );
}
