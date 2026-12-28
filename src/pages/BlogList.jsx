import { useState, useEffect } from "react";
import { useNavigate, Link } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8080/api/v1";

export default function BlogList() {
  const navigate = useNavigate();
  const [posts, setPosts] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [deleting, setDeleting] = useState(null);

  const token = localStorage.getItem("token");

  useEffect(() => {
    fetchPosts();
  }, []);

  const fetchPosts = async () => {
    setLoading(true);
    try {
      const res = await fetch(`${API_BASE}/blogs`, {
        headers: { Authorization: `Bearer ${token}` },
      });
      const data = await res.json();
      setPosts(data.posts || []);
    } catch {
      setError("Failed to load posts.");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Delete this post?")) return;
    setDeleting(id);
    try {
      const res = await fetch(`${API_BASE}/blogs/${id}`, {
        method: "DELETE",
        headers: { Authorization: `Bearer ${token}` },
      });
      if (!res.ok) throw new Error();
      setPosts((p) => p.filter((post) => post.id !== id));
    } catch {
      alert("Failed to delete post.");
    } finally {
      setDeleting(null);
    }
  };

  const row = { display: "grid", gridTemplateColumns: "48px 1fr 160px 100px 120px", alignItems: "center", gap: 16, padding: "14px 20px", borderBottom: "1px solid #f0f0f0" };

  return (
    <div className="gardenova-app page-shell" id="top">
      <Navbar />
      <div style={{ height: 80 }} />

      <main style={{ maxWidth: 1100, margin: "0 auto", padding: "32px 24px 60px" }}>

        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 600, color: "#1a1a1a", margin: 0 }}>Blog posts</h1>
            <p style={{ fontSize: 13, color: "#888", marginTop: 4 }}>{posts.length} total posts</p>
          </div>
          <button
            onClick={() => navigate("/blog-editor")}
            style={{ background: "#01AF55", color: "#fff", border: "none", borderRadius: 8, padding: "10px 20px", fontSize: 14, fontWeight: 500, cursor: "pointer" }}
          >
            + Create post
          </button>
        </div>

        <div style={{ background: "#fff", border: "1px solid #e8e8e8", borderRadius: 12, overflow: "hidden" }}>
          {/* Header */}
          <div style={{ ...row, background: "#fafafa", borderBottom: "1px solid #e8e8e8" }}>
            <span style={{ fontSize: 11, fontWeight: 600, color: "#999", textTransform: "uppercase" }}>#</span>
            <span style={{ fontSize: 11, fontWeight: 600, color: "#999", textTransform: "uppercase" }}>Title</span>
            <span style={{ fontSize: 11, fontWeight: 600, color: "#999", textTransform: "uppercase" }}>Created</span>
            <span style={{ fontSize: 11, fontWeight: 600, color: "#999", textTransform: "uppercase" }}>Status</span>
            <span style={{ fontSize: 11, fontWeight: 600, color: "#999", textTransform: "uppercase" }}>Actions</span>
          </div>

          {loading ? (
            <div style={{ padding: "40px", textAlign: "center", color: "#aaa", fontSize: 14 }}>Loading...</div>
          ) : error ? (
            <div style={{ padding: "40px", textAlign: "center", color: "#e53e3e", fontSize: 14 }}>{error}</div>
          ) : posts.length === 0 ? (
            <div style={{ padding: "40px", textAlign: "center", color: "#aaa", fontSize: 14 }}>No posts yet. Create your first one.</div>
          ) : (
            posts.map((post, i) => (
              <div key={post.id} style={{ ...row, background: i % 2 === 0 ? "#fff" : "#fdfdf" }}>
                <span style={{ fontSize: 13, color: "#bbb", fontWeight: 500 }}>{i + 1}</span>

                <div style={{ overflow: "hidden" }}>
                  <p style={{ margin: 0, fontSize: 14, fontWeight: 500, color: "#1a1a1a", whiteSpace: "nowrap", overflow: "hidden", textOverflow: "ellipsis" }}>
                    {post.title}
                  </p>
                  <p style={{ margin: 0, fontSize: 12, color: "#aaa" }}>{post.category || "Uncategorized"}</p>
                </div>

                <span style={{ fontSize: 13, color: "#666" }}>
                  {new Date(post.created_at).toLocaleDateString("en-US", { day: "numeric", month: "short", year: "numeric" })}
                </span>

                <span style={{
                  fontSize: 12, fontWeight: 500, padding: "3px 10px", borderRadius: 20, display: "inline-block",
                  background: post.status === "published" ? "rgba(1,175,85,.1)" : "#f0f0f0",
                  color: post.status === "published" ? "#01AF55" : "#888",
                }}>
                  {post.status}
                </span>

                <div style={{ display: "flex", gap: 8 }}>
                  <button
                    onClick={() => navigate(`/blog-editor/${post.slug}`)}
                    style={{ background: "transparent", border: "1px solid #e0e0e0", borderRadius: 6, padding: "5px 12px", fontSize: 13, cursor: "pointer", color: "#444" }}
                  >
                    Edit
                  </button>
                  <button
                    onClick={() => handleDelete(post.id)}
                    disabled={deleting === post.id}
                    style={{ background: "transparent", border: "1px solid #fecaca", borderRadius: 6, padding: "5px 12px", fontSize: 13, cursor: "pointer", color: "#e53e3e" }}
                  >
                    {deleting === post.id ? "..." : "Delete"}
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </main>

      <Footer />
    </div>
  );
}