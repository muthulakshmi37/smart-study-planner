import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { request } from "../api.js";
import { useAuth } from "../context/AuthContext.jsx";

export default function Login() {
  const [form, setForm] = useState({ email: "", password: "" });
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { login } = useAuth();
  const navigate = useNavigate();

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!form.email || !form.password) return setError("Email and password are required");
    setError("");
    setLoading(true);
    try {
      const data = await request("/auth/login", { method: "POST", body: form });
      login(data);
      navigate("/");
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="auth-wrap">
      <form className="card form" onSubmit={handleSubmit} noValidate>
        <h2>Login</h2>
        {error && <p className="error">{error}</p>}
        <label>Email</label>
        <input name="email" type="email" value={form.email} onChange={handleChange} />
        <label>Password</label>
        <input name="password" type="password" value={form.password} onChange={handleChange} />
        <button className="btn" disabled={loading}>{loading ? "Please wait..." : "Login"}</button>
        <p className="switch">New here? <Link to="/register">Create an account</Link></p>
      </form>
    </div>
  );
}
