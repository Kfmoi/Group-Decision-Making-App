import React, { useState } from "react";
import { useNavigate } from "react-router-dom";

function HistoryScreen({ topics, currentUser }) {
  const navigate = useNavigate();
  const [filter, setFilter] = useState("all"); // all, finalized, open

  const filteredTopics = topics.filter((topic) => {
    if (filter === "all") return true;
    if (filter === "finalized") return topic.status === "finalized";
    if (filter === "open") return topic.status === "open";
    return true;
  });

  const stats = {
    total: topics.length,
    finalized: topics.filter((t) => t.status === "finalized").length,
    open: topics.filter((t) => t.status === "open").length,
    totalVotes: topics.reduce(
      (sum, t) => sum + t.options.reduce((s, opt) => s + opt.votes, 0),
      0
    ),
  };

  const getStatusBadge = (status) => {
    if (status === "open")
      return <span className="status-badge status-open">Open</span>;
    if (status === "finalized")
      return <span className="status-badge status-finalized">Finalized</span>;
    return <span className="status-badge status-closed">Closed</span>;
  };

  return (
    <div>
      <div className="stats-grid">
        <div className="stat-card">
          <div className="stat-value">{stats.total}</div>
          <div className="stat-label">Total Decisions</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.finalized}</div>
          <div className="stat-label">Finalized</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.open}</div>
          <div className="stat-label">Active</div>
        </div>
        <div className="stat-card">
          <div className="stat-value">{stats.totalVotes}</div>
          <div className="stat-label">Total Votes</div>
        </div>
      </div>

      <div className="tabs" style={{ marginTop: "16px" }}>
        <button
          className={`tab ${filter === "all" ? "active" : ""}`}
          onClick={() => setFilter("all")}
        >
          All
        </button>
        <button
          className={`tab ${filter === "open" ? "active" : ""}`}
          onClick={() => setFilter("open")}
        >
          Active
        </button>
        <button
          className={`tab ${filter === "finalized" ? "active" : ""}`}
          onClick={() => setFilter("finalized")}
        >
          Finalized
        </button>
      </div>

      {filteredTopics.length > 0 ? (
        filteredTopics.map((topic) => {
          const finalizedOption = topic.options.find(
            (opt) => opt.id === topic.finalizedOption
          );
          const totalVotes = topic.options.reduce(
            (sum, opt) => sum + opt.votes,
            0
          );

          return (
            <div
              key={topic.id}
              className="card"
              onClick={() => navigate(`/topic/${topic.id}`)}
            >
              <div className="card-title">{topic.title}</div>
              <div className="card-subtitle">{topic.description}</div>
              <div
                style={{
                  display: "flex",
                  justifyContent: "space-between",
                  alignItems: "center",
                  marginTop: "8px",
                }}
              >
                {getStatusBadge(topic.status)}
                <div style={{ fontSize: "14px", color: "#7f8c8d" }}>
                  {totalVotes} votes
                </div>
              </div>
              {topic.status === "finalized" && finalizedOption && (
                <div
                  style={{
                    marginTop: "12px",
                    padding: "8px",
                    background: "#ecf0f1",
                    borderRadius: "6px",
                    fontSize: "14px",
                  }}
                >
                  <strong>Result:</strong> {finalizedOption.text} (
                  {finalizedOption.votes} votes)
                </div>
              )}
              <div className="card-meta">
                <span>{topic.createdAt}</span>
                <span>{topic.participants.length} participants</span>
              </div>
            </div>
          );
        })
      ) : (
        <div className="empty-state">
          <div className="empty-state-icon">📊</div>
          <div className="empty-state-text">
            {filter === "all"
              ? "No decisions yet"
              : filter === "open"
              ? "No active decisions"
              : "No finalized decisions"}
          </div>
          <div
            className="empty-state-text"
            style={{ fontSize: "14px", marginTop: "8px" }}
          >
            {filter === "all"
              ? "Create a decision topic to get started"
              : "Try selecting a different filter"}
          </div>
        </div>
      )}
    </div>
  );
}

export default HistoryScreen;
