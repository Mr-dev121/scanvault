import { Link } from "react-router-dom";

export default function Login() {
  return (
    <section className="auth-page">
      <form className="auth-card" onSubmit={e => e.preventDefault()}>
        <h1>Welcome Back</h1>
        <p>Login to your ScanVault account.</p>
        <input type="email" placeholder="Email Address" required />
        <input type="password" placeholder="Password" required />
        <button className="primary-btn">Login</button>
        <p>Don't have an account? <Link to="/register">Register</Link></p>
      </form>
    </section>
  );
}