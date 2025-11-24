import React, { useState } from "react";
import { useParams } from "react-router-dom";

function TopicDetailScreen({
  topics,
  currentUser,
  addVote,
  addComment,
  finalizeDecision,
  updateTopic,
}) {
  const { id } = useParams();
  const topic = topics.find((t) => t.id === id);
  const [activeTab, setActiveTab] = useState("vote");
  const [commentText, setCommentText] = useState("");
  const [selectedOption, setSelectedOption] = useState(null);
  const [showFinalizeModal, setShowFinalizeModal] = useState(false);

  if (!topic) {
    return (
      <div className="empty-state">
        <div className="empty-state-icon">❌</div>
        <div className="empty-state-text">Decision topic not found</div>
        <div
          className="empty-state-text"
          style={{ fontSize: "14px", marginTop: "8px" }}
        >
          This decision may have been deleted or the link is invalid
        </div>
      </div>
    );
  }

  const handleVote = (optionId) => {
    if (topic.status === "open") {
      setSelectedOption(optionId);
      addVote(topic.id, optionId);
    }
  };

  const handleCommentSubmit = (e) => {
    e.preventDefault();
    if (commentText.trim()) {
      addComment(topic.id, commentText.trim());
      setCommentText("");
    }
  };

  const handleFinalizeClick = () => {
    setShowFinalizeModal(true);
  };

  const handleFinalizeConfirm = () => {
    if (selectedOption) {
      finalizeDecision(topic.id, selectedOption);
    } else {
      // Find option with most votes
      const topOption = topic.options.reduce((prev, current) =>
        prev.votes > current.votes ? prev : current
      );
      finalizeDecision(topic.id, topOption.id);
    }
    setShowFinalizeModal(false);
  };

  const handleFinalizeCancel = () => {
    setShowFinalizeModal(false);
  };

  const getTotalVotes = () => {
    return topic.options.reduce((sum, opt) => sum + opt.votes, 0);
  };

  const getStatusBadge = () => {
    if (topic.status === "open")
      return <span className="status-badge status-open">Open</span>;
    if (topic.status === "finalized")
      return <span className="status-badge status-finalized">Finalized</span>;
    return <span className="status-badge status-closed">Closed</span>;
  };

  const finalizedOption = topic.options.find(
    (opt) => opt.id === topic.finalizedOption
  );

  return (
    <div>
      <div className="card" style={{ marginBottom: "16px" }}>
        <div
          style={{
            display: "flex",
            justifyContent: "space-between",
            alignItems: "start",
            marginBottom: "8px",
          }}
        >
          <div className="card-title" style={{ flex: 1 }}>
            {topic.title}
          </div>
          {getStatusBadge()}
        </div>
        <div className="card-subtitle">{topic.description}</div>
        <div className="card-meta">
          <span>Created: {topic.createdAt}</span>
          <span>{topic.participants.length} participants</span>
        </div>
      </div>

      {topic.status === "finalized" && finalizedOption && (
        <div
          className="card"
          style={{
            background: "#d6eaf8",
            borderColor: "#3498db",
            marginBottom: "16px",
          }}
        >
          <div
            style={{
              fontSize: "14px",
              color: "#2c3e50",
              marginBottom: "4px",
              fontWeight: "600",
            }}
          >
            Final Decision
          </div>
          <div
            style={{ fontSize: "18px", color: "#2c3e50", fontWeight: "600" }}
          >
            {finalizedOption.text}
          </div>
          <div style={{ fontSize: "12px", color: "#7f8c8d", marginTop: "4px" }}>
            {finalizedOption.votes} votes
          </div>
        </div>
      )}

      <div className="tabs">
        <button
          className={`tab ${activeTab === "vote" ? "active" : ""}`}
          onClick={() => setActiveTab("vote")}
        >
          Vote
        </button>
        <button
          className={`tab ${activeTab === "discuss" ? "active" : ""}`}
          onClick={() => setActiveTab("discuss")}
        >
          Discuss
        </button>
        <button
          className={`tab ${activeTab === "details" ? "active" : ""}`}
          onClick={() => setActiveTab("details")}
        >
          Details
        </button>
      </div>

      {activeTab === "vote" && (
        <div>
          <div
            style={{ marginBottom: "16px", fontSize: "14px", color: "#7f8c8d" }}
          >
            {getTotalVotes() === 0
              ? "No votes yet. Be the first to vote!"
              : `${getTotalVotes()} ${
                  getTotalVotes() === 1 ? "vote" : "votes"
                } from ${topic.participants.length} ${
                  topic.participants.length === 1
                    ? "participant"
                    : "participants"
                }`}
          </div>
          {topic.options.map((option) => {
            const percentage =
              getTotalVotes() > 0 ? (option.votes / getTotalVotes()) * 100 : 0;
            const hasVoted = option.voters.includes(currentUser);
            const isSelected = selectedOption === option.id;

            return (
              <div
                key={option.id}
                className="option-item"
                style={{
                  borderColor: isSelected ? "#3498db" : "#e0e0e0",
                  background: isSelected ? "#ebf5fb" : "white",
                }}
              >
                <input
                  type="radio"
                  id={option.id}
                  name="vote"
                  checked={isSelected}
                  onChange={() => handleVote(option.id)}
                  disabled={topic.status !== "open"}
                />
                <label htmlFor={option.id} style={{ flex: 1 }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      alignItems: "center",
                    }}
                  >
                    <span>{option.text}</span>
                    <span className="vote-count">{option.votes} votes</span>
                  </div>
                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                  {hasVoted && (
                    <div
                      style={{
                        fontSize: "12px",
                        color: "#27ae60",
                        marginTop: "4px",
                      }}
                    >
                      ✓ You voted
                    </div>
                  )}
                </label>
              </div>
            );
          })}

          {topic.status === "open" && (
            <div style={{ marginTop: "24px" }}>
              <button className="btn-primary" onClick={handleFinalizeClick}>
                Finalize Decision
              </button>
              <div
                style={{
                  fontSize: "12px",
                  color: "#7f8c8d",
                  marginTop: "8px",
                  textAlign: "center",
                }}
              >
                Once finalized, voting will be closed and the decision will be
                locked
              </div>
            </div>
          )}
        </div>
      )}

      {activeTab === "discuss" && (
        <div>
          <div style={{ marginBottom: "16px" }}>
            <form onSubmit={handleCommentSubmit}>
              <input
                type="text"
                className="comment-input"
                value={commentText}
                onChange={(e) => setCommentText(e.target.value)}
                placeholder="Share your thoughts or ask a question..."
              />
              <button
                type="submit"
                className="btn-primary"
                style={{ marginTop: "0" }}
              >
                Post Comment
              </button>
            </form>
          </div>

          <div style={{ marginTop: "24px" }}>
            <h3
              style={{
                fontSize: "16px",
                fontWeight: "600",
                marginBottom: "12px",
                color: "#2c3e50",
              }}
            >
              Discussion ({topic.comments.length})
            </h3>
            {topic.comments.length > 0 ? (
              topic.comments.map((comment, index) => (
                <div key={index} className="comment-item">
                  <div className="comment-author">{comment.author}</div>
                  <div className="comment-text">{comment.text}</div>
                  <div className="comment-time">{comment.time}</div>
                </div>
              ))
            ) : (
              <div className="empty-state" style={{ padding: "20px" }}>
                <div style={{ fontSize: "14px", color: "#95a5a6" }}>
                  No comments yet. Start the discussion!
                </div>
              </div>
            )}
          </div>
        </div>
      )}

      {activeTab === "details" && (
        <div>
          <div className="card">
            <div
              style={{
                fontSize: "16px",
                fontWeight: "600",
                marginBottom: "12px",
                color: "#2c3e50",
              }}
            >
              Participants ({topic.participants.length})
            </div>
            <div
              style={{
                fontSize: "12px",
                color: "#7f8c8d",
                marginBottom: "12px",
              }}
            >
              People involved in this decision
            </div>
            <div className="participant-list">
              {topic.participants.map((participant, index) => (
                <div
                  key={index}
                  className="participant-tag"
                  style={{ background: "#95a5a6" }}
                >
                  {participant}
                </div>
              ))}
            </div>
          </div>

          <div className="card" style={{ marginTop: "12px" }}>
            <div
              style={{
                fontSize: "16px",
                fontWeight: "600",
                marginBottom: "12px",
                color: "#2c3e50",
              }}
            >
              Voting Summary
            </div>
            <div
              style={{
                fontSize: "12px",
                color: "#7f8c8d",
                marginBottom: "12px",
              }}
            >
              See how everyone voted on each option
            </div>
            {topic.options.map((option) => {
              const percentage =
                getTotalVotes() > 0
                  ? (option.votes / getTotalVotes()) * 100
                  : 0;
              return (
                <div key={option.id} style={{ marginBottom: "12px" }}>
                  <div
                    style={{
                      display: "flex",
                      justifyContent: "space-between",
                      marginBottom: "4px",
                    }}
                  >
                    <span style={{ fontSize: "14px" }}>{option.text}</span>
                    <span style={{ fontSize: "14px", fontWeight: "600" }}>
                      {option.votes} ({percentage.toFixed(1)}%)
                    </span>
                  </div>
                  <div className="progress-bar">
                    <div
                      className="progress-fill"
                      style={{ width: `${percentage}%` }}
                    ></div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {showFinalizeModal && (
        <FinalizeModal
          topic={topic}
          selectedOption={selectedOption}
          onConfirm={handleFinalizeConfirm}
          onCancel={handleFinalizeCancel}
        />
      )}
    </div>
  );
}

function FinalizeModal({ topic, selectedOption, onConfirm, onCancel }) {
  const optionToFinalize = selectedOption
    ? topic.options.find((opt) => opt.id === selectedOption)
    : topic.options.reduce((prev, current) =>
        prev.votes > current.votes ? prev : current
      );

  return (
    <div className="modal-overlay" onClick={onCancel}>
      <div className="modal-content" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <h2 style={{ fontSize: "20px", fontWeight: "600", color: "#2c3e50" }}>
            Finalize Decision
          </h2>
        </div>
        <div className="modal-body">
          <p
            style={{ fontSize: "16px", color: "#34495e", marginBottom: "16px" }}
          >
            Are you sure you want to finalize this decision?
          </p>
          <div
            style={{
              background: "#f8f9fa",
              padding: "12px",
              borderRadius: "8px",
              marginBottom: "16px",
            }}
          >
            <div
              style={{
                fontSize: "14px",
                color: "#7f8c8d",
                marginBottom: "4px",
              }}
            >
              Final decision will be:
            </div>
            <div
              style={{
                fontSize: "18px",
                fontWeight: "600",
                color: "#2c3e50",
              }}
            >
              {optionToFinalize.text}
            </div>
            <div
              style={{
                fontSize: "12px",
                color: "#7f8c8d",
                marginTop: "4px",
              }}
            >
              {optionToFinalize.votes}{" "}
              {optionToFinalize.votes === 1 ? "vote" : "votes"}
            </div>
          </div>
          <p
            style={{
              fontSize: "14px",
              color: "#7f8c8d",
              lineHeight: "1.5",
            }}
          >
            Once finalized, voting will be closed and participants won't be able
            to change their votes.
          </p>
        </div>
        <div className="modal-footer">
          <button className="btn-secondary" onClick={onCancel}>
            Cancel
          </button>
          <button className="btn-primary" onClick={onConfirm}>
            Finalize
          </button>
        </div>
      </div>
    </div>
  );
}

export default TopicDetailScreen;
