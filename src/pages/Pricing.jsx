import { Link } from "react-router-dom";

const plans = [
  { name: "Free", price: "$0", features: ["Basic scanning", "Basic storage", "Standard support"] },
  { name: "Pro", price: "$9", features: ["Advanced scanning", "More storage", "Priority support"] },
  { name: "Business", price: "$29", features: ["Team management", "Business storage", "Advanced controls"] }
];

export default function Pricing() {
  return (
    <section className="inner-page">
      <span className="tag">SIMPLE PRICING</span>
      <h1>Choose Your Perfect Plan.</h1>
      <div className="feature-grid">
        {plans.map(plan => (
          <div className="feature-card" key={plan.name}>
            <h2>{plan.name}</h2>
            <h1>{plan.price}<small>/month</small></h1>
            {plan.features.map(f => <p key={f}>✓ {f}</p>)}
            <Link to="/register" className="primary-btn">Get Started</Link>
          </div>
        ))}
      </div>
    </section>
  );
}