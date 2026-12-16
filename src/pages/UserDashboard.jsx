
import { useEffect, useState } from "react";
import { useAuth } from "../context/AuthContext";
import { apiRequest } from "../services/api";

export default function UserDashboard() {
  const { user, logout } = useAuth();

  const [reviews, setReviews] = useState([]);
  const [loading, setLoading] = useState(true);
  const [submitting, setSubmitting] = useState(false);
  const [submittingReviewId, setSubmittingReviewId] = useState(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const [form, setForm] = useState({
    targetName: "",
    title: "",
    content: "",
    rating: 5,
    category: "PRODUCT",
  });

  async function fetchMyReviews() {
    setLoading(true);
    setError("");

    try {
      const response = await apiRequest(
        "/api/reviews/my?page=0&size=20"
      );

      setReviews(response.data.content || []);
    } catch (err) {
      setError(err.message);
    } finally {
      setLoading(false);
    }
  }

  useEffect(() => {
    fetchMyReviews();
  }, []);

  function handleChange(event) {
    setForm({
      ...form,
      [event.target.name]: event.target.value,
    });
  }

  async function handleSubmit(event) {
    event.preventDefault();
    setError("");
    setSuccess("");
    setSubmitting(true);

    try {
      const response = await apiRequest("/api/reviews", {
        method: "POST",
        body: JSON.stringify({
          ...form,
          rating: Number(form.rating),
        }),
      });

      setSuccess(response.message || "Review created successfully!");

      setForm({
        targetName: "",
        title: "",
        content: "",
        rating: 5,
        category: "PRODUCT",
      });

      await fetchMyReviews();
    } catch (err) {
      setError(err.message);
    } finally {
      setSubmitting(false);
    }
  }
  async function handleSubmitForModeration(reviewId) {
  setError("");
  setSuccess("");
  setSubmittingReviewId(reviewId);

  try {
    const response = await apiRequest(
      `/api/reviews/${reviewId}/submit`,
      {
        method: "POST",
      }
    );

    setSuccess(response.message || "Review submitted for moderation!");

    await fetchMyReviews();
  } catch (err) {
    setError(err.message);
  } finally {
    setSubmittingReviewId(null);
  }
}

  function handleLogout() {
    logout();
    window.location.href = "/login";
  }

  return (
    <div className="dashboard-container">
      <header className="dashboard-header">
        <div>
          <h1>Review Moderation Platform</h1>
          <p>Welcome, {user?.name || "User"}!</p>
        </div>

        <button onClick={handleLogout}>Logout</button>
      </header>

      <main className="dashboard-content">
        <section className="dashboard-card">
          <h2>Submit a Review</h2>

          {error && <p className="error-message">{error}</p>}
          {success && <p className="success-message">{success}</p>}

          <form onSubmit={handleSubmit}>
            <label>Product / Item Name</label>
            <input
              name="targetName"
              value={form.targetName}
              onChange={handleChange}
              placeholder="Enter product name"
              required
            />

            <label>Review Title</label>
            <input
              name="title"
              value={form.title}
              onChange={handleChange}
              placeholder="Enter review title"
              required
            />

            <label>Review Description</label>
            <textarea
              name="content"
              value={form.content}
              onChange={handleChange}
              placeholder="Write your review"
              rows="4"
              required
            />

            <label>Rating</label>
            <select
              name="rating"
              value={form.rating}
              onChange={handleChange}
            >
              {[5, 4, 3, 2, 1].map((rating) => (
                <option key={rating} value={rating}>
                  {rating} / 5
                </option>
              ))}
            </select>

            <label>Category</label>
            <select
              name="category"
              value={form.category}
              onChange={handleChange}
            >
              <option value="PRODUCT">Product</option>
              <option value="SERVICE">Service</option>
            </select>

            <button type="submit" disabled={submitting}>
              {submitting ? "Submitting..." : "Submit Review"}
            </button>
          </form>
        </section>

        <section className="dashboard-card">
          <h2>My Reviews</h2>

          {loading ? (
            <p>Loading your reviews...</p>
          ) : reviews.length === 0 ? (
            <p>You haven't submitted any reviews yet.</p>
          ) : (
            <div className="review-list">
              {reviews.map((review) => (
                <article className="review-item" key={review.id}>
                  <h3>{review.title}</h3>
                  <p>{review.targetName}</p>
                  <p>{review.content}</p>
                  <p>Rating: {review.rating} / 5</p>
                  <strong>
                    Status: {review.status || "Pending"}
                  </strong>
                  {review.decision?.reason && (
  <div className="decision-reason">
    <strong>Moderator's Decision:</strong>
    <p>{review.decision.reason}</p>
  </div>
)}
                  {review.status === "DRAFT" && (
  <button
    onClick={() => handleSubmitForModeration(review.id)}
    disabled={submittingReviewId === review.id}
  >
    {submittingReviewId === review.id
      ? "Submitting..."
      : "Submit for Moderation"}
  </button>
)}
                </article>
              ))}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
