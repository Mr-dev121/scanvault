/* ------------------------------------------------------------------
   WHATSAPP FLOAT
   Circular floating WhatsApp button (bottom-right, on top of the
   page) that opens a chat with +91 81288 40055. On hover/focus it
   expands to reveal the number. Rendered on public pages only —
   the admin console in App.jsx returns early without it.
------------------------------------------------------------------- */

export const WHATSAPP_NUMBER_DISPLAY = "+91 81288 40055";
export const WHATSAPP_LINK = `https://wa.me/918128840055?text=${encodeURIComponent(
  "Hello, I want to know more about ScanVault.",
)}`;

export default function WhatsAppFloat() {
  return (
    <a
      className="whatsapp-float"
      href={WHATSAPP_LINK}
      target="_blank"
      rel="noopener noreferrer"
      aria-label={`Chat with us on WhatsApp at ${WHATSAPP_NUMBER_DISPLAY}`}
    >
      <span className="whatsapp-float__label" aria-hidden="true">
        {WHATSAPP_NUMBER_DISPLAY}
      </span>
      <span className="whatsapp-float__icon" aria-hidden="true">
        <i className="bi bi-whatsapp" />
      </span>
    </a>
  );
}
