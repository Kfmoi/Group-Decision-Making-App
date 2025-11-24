import React from "react";
import { useNavigate } from "react-router-dom";

function HomeScreen({ topics, currentUser }) {
  const navigate = useNavigate();

  const openTopics = topics.filter((t) => t.status === "open");
  const finalizedTopics = topics.filter((t) => t.status === "finalized");

  const getStatusBadge = (status) => {
    if (status === "open")
      return <span className="status-badge status-open">Open</span>;
    if (status === "finalized")
      return <span className="status-badge status-finalized">Finalized</span>;
    return <span className="status-badge status-closed">Closed</span>;
  };

  const getTotalVotes = (topic) => {
    return topic.options.reduce((sum, opt) => sum + opt.votes, 0);
  };

  return (
    <div>
      {openTopics.length > 0 && (
        <div>
          <h2
            style={{
              fontSize: "18px",
              fontWeight: "600",
              marginBottom: "12px",
              color: "#2c3e50",
            }}
          >
            Active Decisions
          </h2>
          {openTopics.map((topic) => (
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
                  {getTotalVotes(topic)} votes • {topic.participants.length}{" "}
                  participants
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {finalizedTopics.length > 0 && (
        <div style={{ marginTop: "24px" }}>
          <h2
            style={{
              fontSize: "18px",
              fontWeight: "600",
              marginBottom: "12px",
              color: "#2c3e50",
            }}
          >
            Finalized Decisions
          </h2>
          {finalizedTopics.map((topic) => (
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
                  {topic.options.find((opt) => opt.id === topic.finalizedOption)
                    ?.text || "N/A"}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}

      {topics.length === 0 && (
        <div className="empty-state">
          <div className="empty-state-icon">📋</div>
          <div className="empty-state-text">No decisions yet</div>
          <div
            className="empty-state-text"
            style={{ fontSize: "14px", marginTop: "8px" }}
          >
            Tap the "+ New" button above to create your first decision topic
          </div>
        </div>
      )}
    </div>
  );
}

export default HomeScreen;
