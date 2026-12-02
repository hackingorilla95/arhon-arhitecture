"use client";

/** Re-opens the cookie banner so the visitor can change their choice. */
export function CookieReset() {
  return (
    <button
      type="button"
      className="btn"
      onClick={() => {
        localStorage.removeItem("arhon-consent-v1");
        window.dispatchEvent(new Event("arhon:cookies"));
      }}
    >
      Schimbă preferințele de cookies
    </button>
  );
}
