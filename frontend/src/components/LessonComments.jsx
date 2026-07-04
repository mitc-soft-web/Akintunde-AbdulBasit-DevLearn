import { useState, useEffect } from "react";
import { getComments, addComment, deleteComment } from "../services/apiService.js";
import { getCurrentUser } from "../services/apiService.js";

export default function LessonComments({ lessonId }) {
    const [comments, setComments] = useState([]);
    const [text, setText] = useState("");
    const [loading, setLoading] = useState(true);
    const [posting, setPosting] = useState(false);
    const currentUser = getCurrentUser();

    useEffect(() => {
        getComments(lessonId)
            .then(data => setComments(data || []))
            .catch(() => { })
            .finally(() => setLoading(false));
    }, [lessonId]);

    async function handleSubmit() {
        if (!text.trim()) return;
        setPosting(true);
        try {
            await addComment(lessonId, text);
            // Reload comments from backend after posting
            const updated = await getComments(lessonId);
            setComments(updated || []);
            setText("");
        } catch (err) {
            console.error("Comment error:", err);
        } finally {
            setPosting(false);
        }
    }

    async function handleDelete(commentId) {
        try {
            await deleteComment(commentId);
            setComments(prev => prev.filter(c => c.id !== commentId));
        } catch (err) {
            console.error("Delete error:", err);
        }
    }

    return (
        <div style={{ marginTop: "2rem", borderTop: "1px solid var(--border)", paddingTop: "1.5rem" }}>
            <h2 style={{ fontSize: "1.15rem", fontWeight: 600, marginBottom: "1rem" }}>💬 Comments</h2>

            {loading ? (
                <p style={{ color: "var(--muted-fg)", fontSize: "0.875rem" }}>Loading comments...</p>
            ) : comments.length === 0 ? (
                <p style={{ color: "var(--muted-fg)", fontSize: "0.875rem", marginBottom: "1rem" }}>
                    No comments yet. Be the first!
                </p>
            ) : (
                <div style={{ display: "flex", flexDirection: "column", gap: "0.75rem", marginBottom: "1.25rem" }}>
                    {comments.map(c => (
                        <div key={c.id} className="card content-block"
                            style={{ padding: "1rem", display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem" }}>
                            <div style={{ flex: 1 }}>
                                <div style={{ display: "flex", alignItems: "center", gap: "0.5rem", marginBottom: "0.4rem" }}>
                                    <div style={{
                                        width: "28px", height: "28px", borderRadius: "50%",
                                        background: "linear-gradient(135deg, #2563eb, #0ea5e9)",
                                        display: "flex", alignItems: "center", justifyContent: "center",
                                        color: "white", fontWeight: 800, fontSize: "0.75rem", flexShrink: 0
                                    }}>
                                        {c.author?.[0]?.toUpperCase() || "?"}
                                    </div>
                                    <span style={{ fontWeight: 600, fontSize: "0.85rem" }}>{c.author}</span>
                                    <span style={{ color: "var(--muted-fg)", fontSize: "0.75rem" }}>
                                        {new Date(c.createdAt).toLocaleDateString()}
                                    </span>
                                </div>
                                <p style={{ fontSize: "0.9rem", lineHeight: 1.6 }}>{c.content}</p>
                            </div>
                            {currentUser?.fullName === c.author && (
                                <button onClick={() => handleDelete(c.id)}
                                    style={{
                                        background: "none", border: "none", cursor: "pointer",
                                        color: "var(--danger)", fontSize: "0.8rem", padding: "2px 6px",
                                        borderRadius: "4px", flexShrink: 0
                                    }}>
                                    🗑️
                                </button>
                            )}
                        </div>
                    ))}
                </div>
            )}

            <textarea
                value={text}
                onChange={e => setText(e.target.value)}
                placeholder="Leave a comment..."
                rows={3}
                style={{
                    width: "100%", padding: "10px", borderRadius: "8px",
                    border: "1px solid var(--border)", background: "var(--bg)",
                    color: "var(--fg)", fontSize: "0.9rem", resize: "vertical",
                    boxSizing: "border-box"
                }}
            />
            <button
                onClick={handleSubmit}
                disabled={posting || !text.trim()}
                className="btn btn-primary btn-sm"
                style={{ marginTop: "8px" }}
            >
                {posting ? "Posting..." : "Post Comment"}
            </button>
        </div>
    );
}