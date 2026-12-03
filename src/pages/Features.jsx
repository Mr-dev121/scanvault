const features = [
  ["Smart Document Scanning", "Digitize your paper documents."],
  ["QR Code Scanning", "Read QR codes quickly and easily."],
  ["Secure File Storage", "Organize your digital documents."],
  ["Cloud Access", "Access your files across supported devices."],
  ["Document Management", "Manage and organize your files."],
  ["Privacy Protection", "Keep your documents protected."]
];

export default function Features() {
  return (
    <section className="inner-page">
      <span className="tag">OUR FEATURES</span>
      <h1>Powerful Features. Simple Experience.</h1>
      <div className="feature-grid">
        {features.map(([title, desc]) => (
          <div className="feature-card" key={title}>
            <h3>{title}</h3>
            <p>{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}