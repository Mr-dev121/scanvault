export default function SectionTitle({
  eyebrow,
  title,
  text,
  center = false,
  tone = "light",
  as = "h2",
  id,
}) {
  const Heading = as;

  return (
    <div
      className={`section-title ${center ? "section-title--center" : ""} section-head ${tone === "dark" ? "section-head--dark" : ""}`}
    >
      {eyebrow && <div className={`eyebrow ${center ? "eyebrow--center" : ""}`}>{eyebrow}</div>}
      <Heading id={id}>{title}</Heading>
      {text && <p className="section-title__text">{text}</p>}
    </div>
  );
}
