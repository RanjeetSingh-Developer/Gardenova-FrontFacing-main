import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";
import logo from "../assets/logo.png";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8080/api/v1";

export default function Login() {
    const navigate = useNavigate();
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState("");

    const handleSubmit = async (e) => {
        e.preventDefault();
        setError("");
        setLoading(true);
        try {
            const res = await fetch(`${API_BASE}/auth/login`, {
                method: "POST",
                headers: { "Content-Type": "application/json" },
                body: JSON.stringify({ email, password }),
            });
            const data = await res.json();
            if (!res.ok) throw new Error(data.message || "Login failed");
            localStorage.setItem("token", data.data.token);
            navigate("/blog-list"); // was /blog-editor
        } catch (err) {
            setError(err.message);
        } finally {
            setLoading(false);
        }
    };

    return (
        <div className="gardenova-app page-shell" id="top">
            <Navbar />
            <div style={{ height: 80 }} />

            <main style={{
                minHeight: "70vh",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                padding: "40px 20px",
            }}>
                <div style={{
                    background: "#fff",
                    border: "1px solid #e8e8e8",
                    borderRadius: 16,
                    padding: "40px 36px",
                    width: "100%",
                    maxWidth: 420,
                }}>
                    <div style={{ textAlign: "center", marginBottom: 28 }}>
                        <img src={logo} alt="Gardenova" style={{ height: 48, marginBottom: 12 }} />
                        <h1 style={{ fontSize: 20, fontWeight: 600, color: "#1a1a1a", margin: 0 }}>Welcome back</h1>
                        <p style={{ fontSize: 13, color: "#888", marginTop: 6 }}>Sign in to manage your blog</p>
                    </div>

                    <form onSubmit={handleSubmit} style={{ display: "flex", flexDirection: "column", gap: 14 }}>
                        <div>
                            <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#666", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 6 }}>
                                Email
                            </label>
                            <input
                                type="email"
                                value={email}
                                onChange={(e) => setEmail(e.target.value)}
                                placeholder="you@example.com"
                                required
                                style={{
                                    width: "100%", boxSizing: "border-box",
                                    background: "#f7f8f7", border: "1px solid #e4e4e4",
                                    borderRadius: 8, padding: "10px 12px",
                                    fontSize: 14, color: "#1a1a1a", fontFamily: "inherit", outline: "none",
                                }}
                            />
                        </div>

                        <div>
                            <label style={{ display: "block", fontSize: 12, fontWeight: 600, color: "#666", textTransform: "uppercase", letterSpacing: "0.06em", marginBottom: 6 }}>
                                Password
                            </label>
                            <input
                                type="password"
                                value={password}
                                onChange={(e) => setPassword(e.target.value)}
                                placeholder="••••••••"
                                required
                                style={{
                                    width: "100%", boxSizing: "border-box",
                                    background: "#f7f8f7", border: "1px solid #e4e4e4",
                                    borderRadius: 8, padding: "10px 12px",
                                    fontSize: 14, color: "#1a1a1a", fontFamily: "inherit", outline: "none",
                                }}
                            />
                        </div>

                        {error && (
                            <p style={{ fontSize: 13, color: "#e53e3e", margin: 0, padding: "8px 12px", background: "#fff5f5", borderRadius: 6, border: "1px solid #fed7d7" }}>
                                {error}
                            </p>
                        )}

                        <button
                            type="submit"
                            disabled={loading}
                            style={{
                                marginTop: 6,
                                background: loading ? "#a0d9b8" : "#01AF55",
                                color: "#fff", border: "none", borderRadius: 8,
                                padding: "12px", fontSize: 14, fontWeight: 500,
                                cursor: loading ? "not-allowed" : "pointer", width: "100%",
                            }}
                        >
                            {loading ? "Signing in..." : "Sign in"}
                        </button>
                    </form>

                    <p style={{ textAlign: "center", fontSize: 13, color: "#aaa", marginTop: 20 }}>
                        <Link to="/" style={{ color: "#01AF55", textDecoration: "none" }}>← Back to home</Link>
                    </p>
                </div>
            </main>

            <Footer />
        </div>
    );
}