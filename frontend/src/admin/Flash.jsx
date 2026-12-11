/** A single flash message in the dashboard. */
export default function Flash({ type = "success", children }) {
  if (!children) return null;

  const alert = type === "error" || type === "warning";

  return (
    <p className={`flash flash--${type}`} role={alert ? "alert" : "status"}>
      {children}
    </p>
  );
}

/** Keeps several flash messages together. */
export function FlashStack({ messages }) {
  if (!messages || messages.length === 0) return null;

  return (
    <div className="flash-stack">
      {messages.map((message, index) => (
        <Flash key={`${message.type}-${index}`} type={message.type}>
          {message.text}
        </Flash>
      ))}
    </div>
  );
}
