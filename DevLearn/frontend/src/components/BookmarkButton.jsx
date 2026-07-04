import { useState, useEffect } from "react";
import { getBookmarks, addBookmark, removeBookmark } from "../services/apiService.js";

export default function BookmarkButton({ lessonId }) {
    const [bookmarked, setBookmarked] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getBookmarks()
            .then(data => {
                const isBookmarked = data.some(b => b.lessonId === lessonId);
                setBookmarked(isBookmarked);
            })
            .catch(() => { })
            .finally(() => setLoading(false));
    }, [lessonId]);

    async function handleBookmark() {
        try {
            if (bookmarked) {
                await removeBookmark(lessonId);
                setBookmarked(false);
            } else {
                await addBookmark(lessonId);
                setBookmarked(true);
            }
        } catch (err) {
            console.error("Bookmark error:", err);
        }
    }

    return (
        <button
            onClick={handleBookmark}
            disabled={loading}
            style={{
                background: bookmarked ? "var(--primary-dim)" : "none",
                border: `1px solid ${bookmarked ? "var(--primary)" : "var(--border)"}`,
                borderRadius: "6px",
                padding: "6px 12px",
                cursor: "pointer",
                color: bookmarked ? "var(--primary)" : "var(--muted-fg)",
                fontWeight: 600,
                fontSize: "0.875rem",
                display: "flex",
                alignItems: "center",
                gap: "6px",
                transition: "all 0.2s",
            }}
        >
            {bookmarked ? "★ Bookmarked" : "☆ Bookmark"}
        </button>
    );
}