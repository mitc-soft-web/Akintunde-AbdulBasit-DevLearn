import { useState, useEffect } from "react";
import { getLessonRating, ratelesson } from "../services/apiService.js";

export default function LessonRating({ lessonId }) {
    const [myRating, setMyRating] = useState(0);
    const [avgRating, setAvgRating] = useState(0);
    const [totalRatings, setTotalRatings] = useState(0);
    const [hovering, setHovering] = useState(0);
    const [saving, setSaving] = useState(false);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        getLessonRating(lessonId)
            .then(data => {
                setMyRating(data.myRating || 0);
                setAvgRating(data.avgRating || 0);
                setTotalRatings(data.totalRatings || 0);
            })
            .catch(() => { })
            .finally(() => setLoading(false));
    }, [lessonId]);

    async function handleRate(stars) {
        setSaving(true);
        try {
            await ratelesson(lessonId, stars);
            setMyRating(stars);
            // Refresh avg
            const updated = await getLessonRating(lessonId);
            setAvgRating(updated.avgRating);
            setTotalRatings(updated.totalRatings);
        } catch (err) {
            console.error("Rating error:", err);
        } finally {
            setSaving(false);
        }
    }

    const displayStar = hovering || myRating;

    return (
        <div style={{
            marginTop: "2rem",
            borderTop: "1px solid var(--border)",
            paddingTop: "1.5rem",
        }}>
            <h2 style={{ fontSize: "1.15rem", fontWeight: 600, marginBottom: "0.75rem" }}>
                ⭐ Rate This Lesson
            </h2>

            {loading ? (
                <p style={{ color: "var(--muted-fg)", fontSize: "0.875rem" }}>Loading...</p>
            ) : (
                <>
                    {/* Star selector */}
                    <div style={{ display: "flex", alignItems: "center", gap: "0.35rem", marginBottom: "0.75rem" }}>
                        {[1, 2, 3, 4, 5].map(star => (
                            <button
                                key={star}
                                onClick={() => handleRate(star)}
                                onMouseEnter={() => setHovering(star)}
                                onMouseLeave={() => setHovering(0)}
                                disabled={saving}
                                style={{
                                    background: "none",
                                    border: "none",
                                    cursor: "pointer",
                                    fontSize: "1.75rem",
                                    color: star <= displayStar ? "#f59e0b" : "var(--border)",
                                    transform: star <= displayStar ? "scale(1.15)" : "scale(1)",
                                    transition: "all 0.15s",
                                    padding: "0",
                                    lineHeight: 1,
                                }}
                            >
                                ★
                            </button>
                        ))}
                        {myRating > 0 && (
                            <span style={{
                                marginLeft: "0.5rem",
                                fontSize: "0.8rem",
                                color: "var(--primary)",
                                fontWeight: 600
                            }}>
                                {saving ? "Saving..." : "Your rating saved ✅"}
                            </span>
                        )}
                    </div>

                    {/* Average rating display */}
                    {totalRatings > 0 && (
                        <div style={{
                            display: "inline-flex",
                            alignItems: "center",
                            gap: "0.4rem",
                            background: "var(--primary-dim)",
                            border: "1px solid var(--primary-ring)",
                            borderRadius: "999px",
                            padding: "4px 12px",
                            fontSize: "0.8rem",
                            color: "var(--primary)",
                            fontWeight: 600,
                        }}>
                            ⭐ {avgRating} average · {totalRatings} {totalRatings === 1 ? "rating" : "ratings"}
                        </div>
                    )}
                </>
            )}
        </div>
    );
}