import { useState } from "react";

// shortcut: encoding deters basic scrapers only; use a verified server endpoint for stronger protection.
const contacts = [
  {
    label: "email",
    encoded: "cm9tYW4ua2Fsb3VzQGRldmJhbC5jb20=",
    scheme: "mailto:",
  },
  { label: "phone", encoded: "KzQyMCA2MDUgNTM0IDAxMQ==", scheme: "tel:" },
];

export function ContactDetails() {
  const [revealed, setRevealed] = useState({});
  return (
    <div className="contact-details">
      {contacts.map(({ label, encoded, scheme }) => (
        <div key={label}>
          <button
            className="button secondary"
            aria-expanded={Boolean(revealed[label])}
            aria-controls={`contact-${label}`}
            onClick={() =>
              setRevealed((current) => ({ ...current, [label]: atob(encoded) }))
            }
          >
            {revealed[label]
              ? `${label === "email" ? "Email" : "Phone"} shown`
              : `Show ${label}`}
          </button>
          <span id={`contact-${label}`} aria-live="polite">
            {revealed[label] && (
              <a
                className="text-link"
                href={
                  scheme +
                  (label === "phone"
                    ? revealed[label].replaceAll(" ", "")
                    : revealed[label])
                }
              >
                {revealed[label]}
              </a>
            )}
          </span>
        </div>
      ))}
    </div>
  );
}
