



import { useState, useRef, useEffect } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Navbar from "../components/Navbar";
import Footer from "../components/Footer";

const API_BASE = import.meta.env.VITE_API_URL || "http://localhost:8080/api/v1";

const CATEGORIES = [
  "AI Gardening",
  "Plant Care",
  "Beginners",
  "Garden Planning",
  "Seasonal",
  "Indoor Plants",
  "Outdoor Gardens",
];

const Sep = () => (
  <div style={{ width: 1, height: 20, background: "#e0e0e0", margin: "0 2px", alignSelf: "center" }} />
);

const TBtn = ({ onClick, title, children, active }) => (
  <button
    type="button"
    onClick={onClick}
    title={title}
    style={{
      height: 30,
      padding: "0 8px",
      display: "inline-flex",
      alignItems: "center",
      justifyContent: "center",
      border: "none",
      background: active ? "rgba(1,175,85,.12)" : "transparent",
      borderRadius: 5,
      cursor: "pointer",
      fontSize: 13,
      fontWeight: 500,
      color: active ? "#01AF55" : "#444",
      whiteSpace: "nowrap",
      gap: 3,
    }}
    onMouseEnter={(e) => { if (!active) e.currentTarget.style.background = "#f0f0f0"; }}
    onMouseLeave={(e) => { if (!active) e.currentTarget.style.background = "transparent"; }}
  >
    {children}
  </button>
);

export default function BlogEditor() {
  const navigate = useNavigate();
  const { slug: paramSlug } = useParams();
  const isEdit = Boolean(paramSlug);
  const editorRef = useRef(null);
  const bannerInputRef = useRef(null);
  const thumbInputRef = useRef(null);
  const token = localStorage.getItem("token");

  const [title, setTitle] = useState("");
  const [category, setCategory] = useState("");
  const [excerpt, setExcerpt] = useState("");
  const [author, setAuthor] = useState("");
  const [tagInput, setTagInput] = useState("");
  const [tags, setTags] = useState([]);
  const [bannerPreview, setBannerPreview] = useState(null);
  const [bannerFile, setBannerFile] = useState(null);
  const [thumbPreview, setThumbPreview] = useState(null);
  const [thumbFile, setThumbFile] = useState(null);
  const [wordCount, setWordCount] = useState(0);
  const [postId, setPostId] = useState(null);
  const [customSlug, setCustomSlug] = useState("");
  const [metaDescription, setMetaDescription] = useState("");

  // Prefill form when editing
  useEffect(() => {
    if (!isEdit) return;
    fetch(`${API_BASE}/blogs/${paramSlug}`, {
      headers: { Authorization: `Bearer ${token}` },
    })
      .then((r) => r.json())
      .then((data) => {
        const p = data.post;
        if (!p) return;
        setPostId(p.id);
        setTitle(p.title || "");
        setCategory(p.category || "");
        setExcerpt(p.excerpt || "");
        setAuthor(p.author || "");
        setTags(p.tags || []);
        setCustomSlug(p.slug || "");
        setMetaDescription(p.meta_description || "");
        if (p.banner_url) setBannerPreview(p.banner_url);
        if (p.thumbnail_url) setThumbPreview(p.thumbnail_url);
        setTimeout(() => {
          if (editorRef.current) {
            editorRef.current.innerHTML = p.content || "";
            handleEditorInput();
          }
        }, 100);
      })
      .catch(() => { });
  }, [paramSlug]);

  const isReady = title.trim() && wordCount > 10;

  const fmt = (cmd) => { document.execCommand(cmd, false, null); editorRef.current?.focus(); };

  // ── Insert heading H1–H6 ──────────────────────────────────────────
  const insertHeading = (tag) => {
    editorRef.current?.focus();
    // formatBlock works reliably for headings
    document.execCommand("formatBlock", false, tag);
  };

  const insertQuote = () => {
    const sel = window.getSelection();
    const text = sel.toString() || "Quote text here...";
    document.execCommand("insertHTML", false, `<blockquote>${text}</blockquote><p><br/></p>`);
    editorRef.current?.focus();
  };

  const insertLink = () => {
    const url = prompt("Enter URL:");
    if (!url) return;
    const text = window.getSelection().toString() || url;
    document.execCommand("insertHTML", false, `<a href="${url}" target="_blank" rel="noopener noreferrer">${text}</a>`);
    editorRef.current?.focus();
  };

  const insertTable = () => {
    const rows = parseInt(prompt("Number of rows:", "3") || "3");
    const cols = parseInt(prompt("Number of columns:", "3") || "3");
    if (isNaN(rows) || isNaN(cols) || rows < 1 || cols < 1) return;
    const headerCells = Array.from({ length: cols }, (_, i) =>
      `<th style="border:1px solid #ddd;padding:8px 12px;background:#f5f5f5;color:#1a1a1a;font-weight:600;">Header ${i + 1}</th>`
    ).join("");
    const bodyRow = Array.from({ length: cols }, () =>
      `<td style="border:1px solid #ddd;padding:8px 12px;background:#ffffff;color:#1a1a1a;">Cell</td>`
    ).join("");
    const bodyRows = Array.from({ length: rows - 1 }, () => `<tr style="background:#ffffff;">${bodyRow}</tr>`).join("");
    const table = `<table style="border-collapse:collapse;width:100%;margin:1em 0;background:#ffffff;"><thead><tr style="background:#f5f5f5;">${headerCells}</tr></thead><tbody>${bodyRows}</tbody></table><p><br/></p>`;
    document.execCommand("insertHTML", false, table);
    editorRef.current?.focus();
  };

  const handleEditorInput = () => {
    const text = editorRef.current?.innerText?.trim() || "";
    setWordCount(text ? text.split(/\s+/).filter(Boolean).length : 0);
  };

  const addTag = () => {
    const val = tagInput.trim().toLowerCase();
    if (!val || tags.includes(val)) return;
    setTags((p) => [...p, val]);
    setTagInput("");
  };

  const removeTag = (tag) => setTags((p) => p.filter((t) => t !== tag));

  const handleBanner = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setBannerFile(file);
    const reader = new FileReader();
    reader.onload = (ev) => setBannerPreview(ev.target.result);
    reader.readAsDataURL(file);
  };

  const handleThumb = (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setThumbFile(file);
    const reader = new FileReader();
    reader.onload = (ev) => setThumbPreview(ev.target.result);
    reader.readAsDataURL(file);
  };

  const getPayload = () => ({
    title, category, excerpt, author, tags,
    customSlug, metaDescription,
    content: editorRef.current?.innerHTML || "",
    bannerFile, thumbFile,
  });

  const buildFormData = (status) => {
    const payload = getPayload();
    const formData = new FormData();
    formData.append("title", payload.title);
    formData.append("content", payload.content);
    formData.append("excerpt", payload.excerpt || "");
    formData.append("category", payload.category || "");
    formData.append("author", payload.author || "");
    formData.append("tags", JSON.stringify(payload.tags));
    if (payload.metaDescription) formData.append("meta_description", payload.metaDescription);
    formData.append("status", status);
    if (payload.customSlug) formData.append("slug", payload.customSlug.trim().toLowerCase().replace(/\s+/g, "-"));
    if (payload.bannerFile) formData.append("banner", payload.bannerFile);
    if (payload.thumbFile) formData.append("thumbnail", payload.thumbFile);
    return formData;
  };

  const handlePublish = async () => {
    if (!title.trim()) return alert("Please add a title before publishing.");
    if (wordCount < 10) return alert("Please add some content before publishing.");
    try {
      const url = isEdit ? `${API_BASE}/blogs/${postId}` : `${API_BASE}/blogs`;
      const method = isEdit ? "PUT" : "POST";
      const res = await fetch(url, { method, headers: { Authorization: `Bearer ${token}` }, body: buildFormData("published") });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed");
      navigate("/blog-list");
    } catch (err) {
      alert(err.message);
    }
  };

  const handleSaveDraft = async () => {
    if (!title.trim()) return alert("Please add a title to save draft.");
    try {
      const url = isEdit ? `${API_BASE}/blogs/${postId}` : `${API_BASE}/blogs/draft`;
      const method = isEdit ? "PUT" : "POST";
      const res = await fetch(url, { method, headers: { Authorization: `Bearer ${token}` }, body: buildFormData("draft") });
      const data = await res.json();
      if (!res.ok) throw new Error(data.message || "Failed");
      navigate("/blog-list");
    } catch (err) {
      alert(err.message);
    }
  };

  // ── Paste handler: preserve rich HTML as-is, only convert plain TSV to table ──
  const handlePaste = (e) => {
    const clipboardData = e.clipboardData;
    const html = clipboardData.getData("text/html");

    if (html) {
      // Rich HTML paste — preserve everything (headings, bold, italic, lists, tables)
      e.preventDefault();

      const parser = new DOMParser();
      const doc = parser.parseFromString(html, "text/html");

      // Clean up MS Word / Google Docs junk but keep structure
      doc.querySelectorAll("script, style, meta, link").forEach((el) => el.remove());

      // Strip class/id/data-* attrs that leak foreign styles, keep inline style on tables
      doc.querySelectorAll("*").forEach((el) => {
        el.removeAttribute("class");
        el.removeAttribute("id");
        // Keep style only on table/th/td so borders survive
        if (!["TABLE", "TH", "TD", "TR", "THEAD", "TBODY"].includes(el.tagName)) {
          el.removeAttribute("style");
        }
      });

      // Normalise any tables that came through
      doc.querySelectorAll("table").forEach((table) => {
        table.style.borderCollapse = "collapse";
        table.style.width = "100%";
        table.style.margin = "1em 0";
        table.querySelectorAll("th, td").forEach((cell) => {
          cell.style.border = "1px solid #ddd";
          cell.style.padding = "8px 12px";
          cell.style.verticalAlign = "top";
        });
        table.querySelectorAll("th").forEach((th) => {
          th.style.background = "#f5f5f5";
          th.style.fontWeight = "600";
        });
      });

      const selection = window.getSelection();
      if (selection && selection.rangeCount > 0) {
        const range = selection.getRangeAt(0);
        range.deleteContents();
        const fragment = range.createContextualFragment(
          doc.body.innerHTML + (doc.body.innerHTML.endsWith("</p>") ? "" : "<p><br/></p>")
        );
        range.insertNode(fragment);
        range.collapse(false);
        selection.removeAllRanges();
        selection.addRange(range);
      }

      handleEditorInput();
      return;
    }

    // Plain text / TSV (Excel, Sheets) — convert tab-separated rows to table
    const plain = clipboardData.getData("text/plain");
    if (plain) {
      const rows = plain.trim().split("\n").map((r) => r.split("\t"));
      const isTable = rows.length > 1 && rows.some((r) => r.length > 1);

      if (isTable) {
        e.preventDefault();
        const [headerRow, ...bodyRows] = rows;
        const headerCells = headerRow
          .map((cell) =>
            `<th style="border:1px solid #ddd;padding:10px 14px;background:#f5f5f5;color:#1a1a1a;font-weight:600;text-align:left;vertical-align:top;word-break:break-word;">${cell.trim()}</th>`
          ).join("");
        const bodyHtml = bodyRows
          .map((row) =>
            `<tr>${row.map((cell) =>
              `<td style="border:1px solid #ddd;padding:10px 14px;background:#ffffff;color:#1a1a1a;vertical-align:top;word-break:break-word;">${cell.trim()}</td>`
            ).join("")}</tr>`
          ).join("");
        const tableHtml = `<table style="border-collapse:collapse;width:100%;margin:1em 0;table-layout:auto;"><thead><tr>${headerCells}</tr></thead><tbody>${bodyHtml}</tbody></table><p><br/></p>`;

        const selection = window.getSelection();
        if (selection && selection.rangeCount > 0) {
          const range = selection.getRangeAt(0);
          range.deleteContents();
          const fragment = range.createContextualFragment(tableHtml);
          range.insertNode(fragment);
          range.collapse(false);
          selection.removeAllRanges();
          selection.addRange(range);
        }
        handleEditorInput();
        return;
      }

      // Plain text — let browser handle default paste (no preventDefault)
    }
  };

  // ─── shared style tokens ───────────────────────────────────────────
  const card = {
    background: "#fff",
    border: "1px solid #e8e8e8",
    borderRadius: 12,
    overflow: "hidden",
  };

  const fieldLabel = {
    display: "block",
    fontSize: 11,
    fontWeight: 600,
    color: "#999",
    textTransform: "uppercase",
    letterSpacing: "0.07em",
    marginBottom: 6,
  };

  const inputBase = {
    width: "100%",
    boxSizing: "border-box",
    background: "#f7f8f7",
    border: "1px solid #e4e4e4",
    borderRadius: 8,
    padding: "9px 12px",
    fontSize: 14,
    color: "#1a1a1a",
    fontFamily: "inherit",
    outline: "none",
  };

  const btnPrimary = {
    display: "flex", alignItems: "center", justifyContent: "center", gap: 7,
    background: "#01AF55", color: "#fff", border: "none", borderRadius: 8,
    padding: "12px 20px", fontSize: 14, fontWeight: 500, cursor: "pointer", width: "100%",
  };

  const btnSecondary = {
    display: "flex", alignItems: "center", justifyContent: "center", gap: 7,
    background: "#fff", color: "#555", border: "1px solid #e0e0e0", borderRadius: 8,
    padding: "10px 20px", fontSize: 14, cursor: "pointer", width: "100%",
  };

  return (
    <div className="gardenova-app page-shell" id="top" style={{ background: "#f4f6f4" }}>
      <Navbar />
      <div style={{ height: 80 }} />
      <main aria-label="Blog editor" style={{ padding: "32px 40px 60px", maxWidth: 1280, margin: "0 auto" }}>

        {/* ── Page header ── */}
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", marginBottom: 24 }}>
          <div>
            <h1 style={{ fontSize: 22, fontWeight: 600, color: "#1a1a1a", margin: 0 }}>{isEdit ? "Edit post" : "Write a new post"}</h1>
            <p style={{ fontSize: 13, color: "#888", margin: "4px 0 0" }}>
              {isEdit ? "Update content and save changes" : "Fill in the details and publish when ready"}
            </p>
          </div>
          <span style={{
            fontSize: 12, fontWeight: 600, padding: "5px 14px", borderRadius: 20,
            background: isReady ? "rgba(1,175,85,.1)" : "#f0f0f0",
            color: isReady ? "#01AF55" : "#999",
            border: `1px solid ${isReady ? "rgba(1,175,85,.25)" : "#e0e0e0"}`,
          }}>
            {isReady ? "✓ Ready to publish" : "● Draft"}
          </span>
        </div>

        {/* ── Two-column grid ── */}
        <div style={{ display: "grid", gridTemplateColumns: "1fr 300px", gap: 20, alignItems: "start" }}>

          {/* ════ LEFT ════ */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

            {/* Title card */}
            <div style={card}>
              <div style={{ padding: "20px 24px" }}>
                <label style={fieldLabel}>Post title</label>
                <input
                  type="text"
                  value={title}
                  onChange={(e) => setTitle(e.target.value)}
                  placeholder="Write a compelling title..."
                  style={{ ...inputBase, fontSize: 20, fontWeight: 600, padding: "12px 14px", border: "1.5px solid #e4e4e4" }}
                />
              </div>
            </div>

            {/* Banner card */}
            <div style={card}>
              <div style={{ padding: "20px 24px" }}>
                <label style={fieldLabel}>Banner image</label>
                <div
                  onClick={() => bannerInputRef.current?.click()}
                  style={{
                    width: "100%",
                    height: 200,
                    border: `2px dashed ${bannerPreview ? "#01AF55" : "#d0d0d0"}`,
                    borderRadius: 10,
                    display: "flex",
                    flexDirection: "column",
                    alignItems: "center",
                    justifyContent: "center",
                    gap: 10,
                    cursor: "pointer",
                    overflow: "hidden",
                    position: "relative",
                    background: bannerPreview ? "#000" : "#fafafa",
                    transition: "border-color .2s",
                  }}
                  onMouseEnter={(e) => { if (!bannerPreview) e.currentTarget.style.borderColor = "#01AF55"; }}
                  onMouseLeave={(e) => { if (!bannerPreview) e.currentTarget.style.borderColor = "#d0d0d0"; }}
                >
                  {bannerPreview ? (
                    <>
                      <img
                        src={bannerPreview}
                        alt="Banner preview"
                        style={{ width: "100%", height: "100%", objectFit: "cover", opacity: 0.85 }}
                      />
                      <div style={{
                        position: "absolute", inset: 0, display: "flex", alignItems: "center",
                        justifyContent: "center", gap: 6, background: "rgba(0,0,0,.35)",
                        color: "#fff", fontSize: 13, fontWeight: 500,
                      }}>
                        🖼 Click to change image
                      </div>
                    </>
                  ) : (
                    <>
                      <div style={{
                        width: 48, height: 48, borderRadius: "50%",
                        background: "rgba(1,175,85,.1)", display: "flex",
                        alignItems: "center", justifyContent: "center", fontSize: 22,
                      }}>📷</div>
                      <div style={{ textAlign: "center" }}>
                        <p style={{ margin: 0, fontSize: 14, fontWeight: 500, color: "#444" }}>
                          Click to upload banner photo
                        </p>
                        <p style={{ margin: "4px 0 0", fontSize: 12, color: "#aaa" }}>
                          Recommended 1920 × 600 · JPG or PNG
                        </p>
                      </div>
                    </>
                  )}
                </div>
                <input ref={bannerInputRef} type="file" accept="image/*" style={{ display: "none" }} onChange={handleBanner} />
              </div>
            </div>

            {/* ── Editor card ── */}
            <div style={{ ...card, display: "flex", flexDirection: "column" }}>
              <div style={{ padding: "16px 20px 12px" }}>
                <label style={fieldLabel}>Content</label>
              </div>

              {/* ── Toolbar (sticky inside card) ── */}
              <div style={{
                display: "flex",
                flexWrap: "wrap",
                gap: 2,
                alignItems: "center",
                padding: "8px 16px",
                borderTop: "1px solid #f0f0f0",
                borderBottom: "1px solid #f0f0f0",
                background: "#fafafa",
                position: "sticky",
                top: 0,
                zIndex: 10,
              }}>
                {/* Inline formatting */}
                <TBtn onClick={() => fmt("bold")} title="Bold"><b style={{ fontFamily: "Georgia, serif" }}>B</b></TBtn>
                <TBtn onClick={() => fmt("italic")} title="Italic"><i style={{ fontFamily: "Georgia, serif" }}>I</i></TBtn>
                <TBtn onClick={() => fmt("underline")} title="Underline"><u>U</u></TBtn>
                <TBtn onClick={() => fmt("strikeThrough")} title="Strikethrough"><s>S</s></TBtn>

                <Sep />

                {/* Headings H1–H6 */}
                {["h1", "h2", "h3", "h4", "h5", "h6"].map((h) => (
                  <TBtn key={h} onClick={() => insertHeading(h)} title={`Heading ${h.slice(1)}`}>
                    {h.toUpperCase()}
                  </TBtn>
                ))}

                <Sep />

                {/* Block formatting */}
                <TBtn onClick={() => fmt("insertUnorderedList")} title="Bullet list">• List</TBtn>
                <TBtn onClick={() => fmt("insertOrderedList")} title="Numbered list">1. List</TBtn>
                <TBtn onClick={insertQuote} title="Blockquote">" Quote</TBtn>

                <Sep />

                <TBtn onClick={insertLink} title="Insert link">🔗 Link</TBtn>

                <Sep />

                <TBtn onClick={insertTable} title="Insert table">⊞ Table</TBtn>

                <Sep />

                <TBtn onClick={() => fmt("undo")} title="Undo">↩ Undo</TBtn>
                <TBtn onClick={() => fmt("redo")} title="Redo">↪ Redo</TBtn>
              </div>

              {/* ── Editable area — fixed height, scrollable ── */}
              <div
                ref={editorRef}
                id="blog-editor-content"
                contentEditable
                suppressContentEditableWarning
                onInput={handleEditorInput}
                onPaste={handlePaste}
                style={{
                  height: 480,          /* fixed height */
                  overflowY: "auto",    /* scroll inside */
                  padding: "20px 24px",
                  fontSize: 15,
                  lineHeight: 1.8,
                  color: "#1a1a1a",
                  outline: "none",
                  boxSizing: "border-box",
                }}
              />

              <style>{`
  /* ══════════════════════════════════════════════
     1. EDITOR BASE
     ══════════════════════════════════════════════ */
  #blog-editor-content {
    font-weight: 400 !important;
    font-size: 15px !important;
    font-family: 'Poppins', sans-serif !important;
  }

  #blog-editor-content p,
  #blog-editor-content div,
  #blog-editor-content span,
  #blog-editor-content li,
  #blog-editor-content a {
    font-weight: 400 !important;
  }

  #blog-editor-content b,
  #blog-editor-content strong {
    font-weight: 700 !important;
  }

  /* ══════════════════════════════════════════════
     2. RESET GLOBAL PRICING TABLE LEAK
     ══════════════════════════════════════════════ */
  #blog-editor-content table tr td,
  #blog-editor-content table tr th,
  #blog-editor-content table tr td:nth-child(1),
  #blog-editor-content table tr td:nth-child(2),
  #blog-editor-content table tr td:nth-child(3),
  #blog-editor-content table tr td:nth-child(4),
  #blog-editor-content table tr td:nth-child(5),
  #blog-editor-content table tr th:nth-child(1),
  #blog-editor-content table tr th:nth-child(2),
  #blog-editor-content table tr th:nth-child(3),
  #blog-editor-content table tr th:nth-child(4),
  #blog-editor-content table tr th:nth-child(5) {
    display: table-cell !important;
    background: unset !important;
    font-size: 14px !important;
    font-weight: 400 !important;
    line-height: 1.5 !important;
    color: #1a1a1a !important;
  }

  /* ══════════════════════════════════════════════
     3. TABLE STYLES
     ══════════════════════════════════════════════ */
  #blog-editor-content table {
    width: 100% !important;
    border-collapse: collapse !important;
    border-spacing: 0 !important;
    margin: 16px 0 !important;
    background: #fff !important;
    table-layout: auto !important;
  }

  #blog-editor-content th,
  #blog-editor-content td {
    display: table-cell !important;
    border: 1px solid #d9d9d9 !important;
    padding: 12px 14px !important;
    color: #1a1a1a !important;
    font-size: 14px !important;
    font-weight: 400 !important;
    line-height: 1.5 !important;
    vertical-align: top !important;
    text-align: left !important;
    word-break: break-word !important;
    box-sizing: border-box !important;
  }

  #blog-editor-content th {
    background: #f7f7f7 !important;
    font-weight: 600 !important;
  }

  #blog-editor-content tbody tr:nth-child(even) td {
    background: #fafafa !important;
  }

  #blog-editor-content td *,
  #blog-editor-content th * {
    color: inherit !important;
    background: transparent !important;
  }

  /* ══════════════════════════════════════════════
     4. HEADINGS H1–H6
     ══════════════════════════════════════════════ */
  #blog-editor-content h1 { font-size: 28px !important; font-weight: 700 !important; margin: 1em 0 .4em; line-height: 1.25; }
  #blog-editor-content h2 { font-size: 22px !important; font-weight: 600 !important; margin: 1em 0 .4em; line-height: 1.3; }
  #blog-editor-content h3 { font-size: 18px !important; font-weight: 600 !important; margin: .8em 0 .4em; line-height: 1.35; }
  #blog-editor-content h4 { font-size: 16px !important; font-weight: 600 !important; margin: .7em 0 .3em; }
  #blog-editor-content h5 { font-size: 14px !important; font-weight: 600 !important; margin: .6em 0 .3em; text-transform: uppercase; letter-spacing: .04em; }
  #blog-editor-content h6 { font-size: 13px !important; font-weight: 600 !important; margin: .6em 0 .3em; color: #666; }

  /* ══════════════════════════════════════════════
     5. OTHER EDITOR ELEMENTS
     ══════════════════════════════════════════════ */
  #blog-editor-content:empty:before {
    content: "Start writing your post here...";
    color: #bbb;
    pointer-events: none;
  }

  #blog-editor-content blockquote {
    border-left: 3px solid #01AF55;
    padding-left: 14px;
    color: #666;
    margin: 1em 0;
    font-style: italic;
    font-weight: 400 !important;
  }

  #blog-editor-content a { color: #01AF55; font-weight: 400 !important; }
  #blog-editor-content ul, #blog-editor-content ol { padding-left: 22px; margin: .5em 0; }

  /* ══════════════════════════════════════════════
     6. SCROLLBAR
     ══════════════════════════════════════════════ */
  #blog-editor-content::-webkit-scrollbar { width: 6px; }
  #blog-editor-content::-webkit-scrollbar-track { background: transparent; }
  #blog-editor-content::-webkit-scrollbar-thumb { background: #d0d0d0; border-radius: 3px; }
  #blog-editor-content::-webkit-scrollbar-thumb:hover { background: #aaa; }
`}</style>

              <div style={{
                padding: "10px 24px 14px",
                borderTop: "1px solid #f0f0f0",
                display: "flex",
                justifyContent: "flex-end",
              }}>
                <span style={{ fontSize: 12, color: "#bbb" }}>
                  {wordCount} word{wordCount === 1 ? "" : "s"}
                </span>
              </div>
            </div>
          </div>

          {/* ════ RIGHT ════ */}
          <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>

            {/* Publish actions */}
            <div style={{ ...card, padding: 20 }}>
              <button type="button" onClick={handlePublish} style={btnPrimary}>
                🚀 Publish post
              </button>
              <div style={{ height: 8 }} />
              <button type="button" onClick={handleSaveDraft} style={btnSecondary}>
                💾 Save as draft
              </button>
              <div style={{ height: 8 }} />
              <button type="button" onClick={() => navigate("/blog-list")} style={{ ...btnSecondary, color: "#aaa", fontSize: 13 }}>
                ← Back to blog
              </button>
            </div>

            {/* Post settings */}
            <div style={{ ...card, padding: 20 }}>
              <p style={{ fontSize: 13, fontWeight: 600, color: "#333", margin: "0 0 16px" }}>Post settings</p>

              {/* Category */}
              <div style={{ marginBottom: 14 }}>
                <label style={fieldLabel}>Category</label>
                <select
                  value={category}
                  onChange={(e) => setCategory(e.target.value)}
                  style={{ ...inputBase, appearance: "none", cursor: "pointer" }}
                >
                  <option value="">Select category...</option>
                  {CATEGORIES.map((c) => <option key={c} value={c}>{c}</option>)}
                </select>
              </div>

              {/* Author */}
              <div style={{ marginBottom: 14 }}>
                <label style={fieldLabel}>Author</label>
                <input
                  type="text"
                  value={author}
                  onChange={(e) => setAuthor(e.target.value)}
                  placeholder="Author name..."
                  style={inputBase}
                />
              </div>

              {/* Slug */}
              <div style={{ marginBottom: 14 }}>
                <label style={fieldLabel}>Slug</label>
                <input
                  type="text"
                  value={customSlug}
                  onChange={(e) => setCustomSlug(e.target.value.toLowerCase().replace(/\s+/g, "-").replace(/[^a-z0-9-]/g, ""))}
                  placeholder="my-post-url-slug"
                  style={inputBase}
                />
                <p style={{ fontSize: 11, color: "#aaa", margin: "4px 0 0" }}>
                  URL: /blog/{customSlug || "your-slug"}
                </p>
              </div>

              {/* Meta description */}
              <div style={{ marginBottom: 14 }}>
                <label style={fieldLabel}>Meta description</label>
                <textarea
                  rows={3}
                  value={metaDescription}
                  onChange={(e) => setMetaDescription(e.target.value)}
                  placeholder="SEO description shown in search results..."
                  style={{ ...inputBase, resize: "none" }}
                  maxLength={160}
                />
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 5 }}>
                  <div style={{ flex: 1, height: 3, background: "#f0f0f0", borderRadius: 2, overflow: "hidden", marginRight: 8 }}>
                    <div style={{
                      height: "100%", borderRadius: 2, transition: "width .3s",
                      width: `${Math.min((metaDescription.length / 160) * 100, 100)}%`,
                      background: metaDescription.length > 150 ? "#f0a500" : "#01AF55",
                    }} />
                  </div>
                  <span style={{ fontSize: 11, color: "#bbb", whiteSpace: "nowrap" }}>{metaDescription.length}/160</span>
                </div>
              </div>

              {/* Excerpt */}
              <div style={{ marginBottom: 14 }}>
                <label style={fieldLabel}>Excerpt</label>
                <textarea
                  rows={3}
                  value={excerpt}
                  onChange={(e) => setExcerpt(e.target.value)}
                  placeholder="Short description for blog listing..."
                  style={{ ...inputBase, resize: "none" }}
                  maxLength={160}
                />
                <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginTop: 5 }}>
                  <div style={{ flex: 1, height: 3, background: "#f0f0f0", borderRadius: 2, overflow: "hidden", marginRight: 8 }}>
                    <div style={{
                      height: "100%", borderRadius: 2, transition: "width .3s",
                      width: `${Math.min((excerpt.length / 160) * 100, 100)}%`,
                      background: excerpt.length > 150 ? "#f0a500" : "#01AF55",
                    }} />
                  </div>
                  <span style={{ fontSize: 11, color: "#bbb", whiteSpace: "nowrap" }}>{excerpt.length}/160</span>
                </div>
              </div>

              {/* Tags */}
              <div>
                <label style={fieldLabel}>Tags</label>
                <div style={{ display: "flex", gap: 8 }}>
                  <input
                    type="text"
                    value={tagInput}
                    onChange={(e) => setTagInput(e.target.value)}
                    onKeyDown={(e) => e.key === "Enter" && (e.preventDefault(), addTag())}
                    placeholder="e.g. indoor"
                    style={{ ...inputBase, flex: 1 }}
                  />
                  <button
                    type="button"
                    onClick={addTag}
                    style={{
                      background: "#01AF55", border: "none", color: "#fff",
                      borderRadius: 8, padding: "0 12px", cursor: "pointer",
                      fontSize: 13, fontWeight: 500, whiteSpace: "nowrap",
                    }}
                  >
                    + Add
                  </button>
                </div>
                {tags.length > 0 && (
                  <div style={{ display: "flex", flexWrap: "wrap", gap: 6, marginTop: 10 }}>
                    {tags.map((tag) => (
                      <span key={tag} style={{
                        display: "inline-flex", alignItems: "center", gap: 4,
                        background: "rgba(1,175,85,.08)", border: "1px solid rgba(1,175,85,.25)",
                        color: "#01AF55", borderRadius: 20, padding: "3px 10px",
                        fontSize: 12, fontWeight: 500,
                      }}>
                        {tag}
                        <button
                          type="button"
                          onClick={() => removeTag(tag)}
                          style={{ background: "none", border: "none", cursor: "pointer", color: "#01AF55", fontSize: 15, lineHeight: 1, padding: 0 }}
                          aria-label={`Remove ${tag}`}
                        >×</button>
                      </span>
                    ))}
                  </div>
                )}
              </div>
            </div>

            {/* Thumbnail */}
            <div style={{ ...card, padding: 20 }}>
              <p style={{ fontSize: 13, fontWeight: 600, color: "#333", margin: "0 0 4px" }}>Thumbnail</p>
              <p style={{ fontSize: 12, color: "#aaa", margin: "0 0 12px" }}>Separate image for listing cards</p>
              {thumbPreview ? (
                <div style={{ position: "relative" }}>
                  <img src={thumbPreview} alt="Thumbnail" style={{ width: "100%", height: 120, objectFit: "cover", borderRadius: 8 }} />
                  <button
                    type="button"
                    onClick={() => thumbInputRef.current?.click()}
                    style={{ ...btnSecondary, marginTop: 8, fontSize: 13 }}
                  >
                    🔄 Change thumbnail
                  </button>
                </div>
              ) : (
                <button type="button" onClick={() => thumbInputRef.current?.click()} style={btnSecondary}>
                  📎 Upload thumbnail
                </button>
              )}
              <input ref={thumbInputRef} type="file" accept="image/*" style={{ display: "none" }} onChange={handleThumb} />
            </div>

          </div>
        </div>
      </main>

      <Footer />
    </div>
  );
}