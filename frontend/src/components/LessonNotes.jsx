import { useState, useEffect } from "react";
import { getNote, saveNote } from "../services/apiService.js";

export default function LessonNotes({ lessonId }) {
    const [note, setNote] = useState("");
    const [saved, setSaved] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getNote(lessonId)
            .then(data => {
                if (data?.content) setNote(data.content);
            })
            .catch(() => {
                // Fall back to localStorage if backend fails
                const local = localStorage.getItem(`lesson-notes-${lessonId}`);
                if (local) setNote(local);
            })
            .finally(() => setLoading(false));
    }, [lessonId]);

    async function handleSave() {
        if (!note.trim()) return;
        try {
            await saveNote(lessonId, note);
            // Also save to localStorage as backup
            localStorage.setItem(`lesson-notes-${lessonId}`, note);
            setSaved(true);
            setTimeout(() => setSaved(false), 2000);
        } catch (err) {
            // Fallback — save to localStorage only
            localStorage.setItem(`lesson-notes-${lessonId}`, note);
            setSaved(true);
            setTimeout(() => setSaved(false), 2000);
        }
    }

    return (
        <div style={{ marginTop: "2rem", borderTop: "1px solid var(--border)", paddingTop: "1.5rem" }}>
            <h2 style={{ fontSize: "1.15rem", fontWeight: 600, marginBottom: "1rem" }}>📝 My Notes</h2>
            {loading ? (
                <p style={{ color: "var(--muted-fg)", fontSize: "0.875rem" }}>Loading notes...</p>
            ) : (
                <>
                    <textarea
                        value={note}
                        onChange={e => setNote(e.target.value)}
                        placeholder="Write your notes for this lesson..."
                        rows={5}
                        style={{
                            width: "100%", padding: "10px", borderRadius: "8px",
                            border: "1px solid var(--border)", background: "var(--bg)",
                            color: "var(--fg)", fontSize: "0.9rem", resize: "vertical",
                            boxSizing: "border-box"
                        }}
                    />
                    <button
                        onClick={handleSave}
                        className="btn btn-outline btn-sm"
                        style={{ marginTop: "8px" }}
                        disabled={!note.trim()}
                    >
                        {saved ? "✅ Saved!" : "Save Notes"}
                    </button>
                </>
            )}
        </div>
    );
}