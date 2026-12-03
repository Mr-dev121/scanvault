import { Link } from "react-router-dom";

export default function Register() {
  return (
    <section className="auth-page">
      <form className="auth-card" onSubmit={e => e.preventDefault()}>
        <h1>Create Account</h1>
        <p>Join ScanVault today.</p>
        <input placeholder="Full Name" required />
        <input type="email" placeholder="Email Address" required />
        <input type="password" placeholder="Create Password" required />
        <button className="primary-btn">Create Account</button>
        <p>Already registered? <Link to="/login">Login</Link></p>
      </form>
    </section>
  );
}