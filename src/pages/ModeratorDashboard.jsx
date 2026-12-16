
import { useEffect, useState } from "react";
import { apiRequest } from "../services/api";
import { useAuth } from "../context/AuthContext";
import "./ModeratorDashboard.css";

function ModeratorDashboard() {
  const { user, logout } = useAuth();

  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [reasons, setReasons] = useState({});
  const [processingId, setProcessingId] = useState(null);

  async function fetchReviews() {
    try {
      setLoading(true);
      setError("");

      const response = await apiRequest("/api/moderation/queue");
      const data = response.data;

      const reviewList = Array.isArray(data)
        ? data
        : data?.content || [];

      setReviews(reviewList);
    } catch (err) {
      setError(err.message || "Unable to load moderation queue.");
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchReviews();
  }, []);

  function handleReasonChange(reviewId, value) {
    setReasons((previous) => ({
      ...previous,
      [reviewId]: value,
    }));
  }

  async function handleDecision(reviewId, decision) {
    const reason = reasons[reviewId]?.trim();

    if (!reason) {
      setError("Please enter a reason before making a decision.");
      setSuccess("");
      return;
    }

    try {
      setProcessingId(reviewId);
      setError("");
      setSuccess("");

      await apiRequest(
        `/api/moderation/reviews/${reviewId}/${decision}`,
        {
          method: "POST",
          body: JSON.stringify({ reason }),
        }
      );

      setSuccess(
        `Review ${decision === "approve" ? "approved" : "rejected"} successfully.`
      );

      await fetchReviews();
    } catch (err) {
      setError(err.message || "Unable to process review.");
    } finally {
      setProcessingId(null);
    }
  }

  return (
    <div className="moderator-dashboard">
      <header className="moderator-header">
        <div>
          <h1>Moderator Dashboard</h1>
          <p>Welcome, {user?.name || "Moderator"}</p>
        </div>
        <button onClick={logout}>Logout</button>
      </header>

      <main className="moderator-content">
        <div className="queue-heading">
          <div>
            <h2>Review Moderation Queue</h2>
            <p>Review submitted feedback and make moderation decisions.</p>
          </div>

          <button onClick={fetchReviews} disabled={loading}>
            Refresh
          </button>
        </div>

        {success && <p className="success-message">{success}</p>}
        {error && <p className="error-message">{error}</p>}
        {loading && <p>Loading reviews...</p>}

        {!loading && reviews.length === 0 && (
          <p>No pending reviews available.</p>
        )}

        {!loading && reviews.length > 0 && (
          <div className="review-list">
            {reviews.map((review) => {
              const reviewId = review.id || review._id;

              return (
                <article className="review-card" key={reviewId}>
                  <h3>{review.title}</h3>
                  <p>{review.content}</p>
                  <p><strong>Target:</strong> {review.targetName}</p>
                  <p><strong>Rating:</strong> {review.rating}/5</p>
                  <p><strong>Status:</strong> {review.status}</p>

                  <label htmlFor={`reason-${reviewId}`}>
                    Moderation reason
                  </label>

                  <textarea
                    id={`reason-${reviewId}`}
                    placeholder="Enter your reason..."
                    value={reasons[reviewId] || ""}
                    onChange={(event) =>
                      handleReasonChange(reviewId, event.target.value)
                    }
                    rows="3"
                  />

                  <div className="decision-buttons">
                    <button
                      className="approve-button"
                      onClick={() => handleDecision(reviewId, "approve")}
                      disabled={processingId === reviewId}
                    >
                      {processingId === reviewId ? "Processing..." : "Approve"}
                    </button>

                    <button
                      className="reject-button"
                      onClick={() => handleDecision(reviewId, "reject")}
                      disabled={processingId === reviewId}
                    >
                      {processingId === reviewId ? "Processing..." : "Reject"}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
}

export default ModeratorDashboard;
