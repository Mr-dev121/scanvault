const steps = [
  ["01", "Create Account", "Register your ScanVault account."],
  ["02", "Scan Documents", "Digitize your documents."],
  ["03", "Organize Files", "Keep files arranged in your vault."],
  ["04", "Access Anytime", "Find your stored documents when needed."]
];

export default function HowItWorks() {
  return (
    <section className="inner-page">
      <span className="tag">HOW IT WORKS</span>
      <h1>Four Simple Steps to a Smarter Vault.</h1>
      <div className="feature-grid">
        {steps.map(([number, title, desc]) => (
          <div className="feature-card" key={number}>
            <h2>{number}</h2>
            <h3>{title}</h3>
            <p>{desc}</p>
          </div>
        ))}
      </div>
    </section>
  );
}