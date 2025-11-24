import React, { useState } from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
  useLocation,
} from "react-router-dom";
import HomeScreen from "./components/HomeScreen";
import CreateTopicScreen from "./components/CreateTopicScreen";
import TopicDetailScreen from "./components/TopicDetailScreen";
import HistoryScreen from "./components/HistoryScreen";
import "./styles/App.css";

function App() {
  const [topics, setTopics] = useState([
    {
      id: "1",
      title: "Weekend Trip Destination",
      description: "Where should we go for our weekend getaway?",
      options: [
        {
          id: "opt1",
          text: "Niagara Falls",
          votes: 3,
          voters: ["Alice", "Bob", "Charlie"],
        },
        { id: "opt2", text: "Toronto", votes: 2, voters: ["David", "Eve"] },
        { id: "opt3", text: "Montreal", votes: 1, voters: ["Frank"] },
      ],
      participants: ["Alice", "Bob", "Charlie", "David", "Eve", "Frank"],
      status: "open",
      createdAt: "2025-01-15",
      finalizedOption: null,
      comments: [
        {
          author: "Alice",
          text: "Niagara Falls has great views!",
          time: "2 hours ago",
        },
        {
          author: "Bob",
          text: "I agree, plus it's closer.",
          time: "1 hour ago",
        },
      ],
    },
    {
      id: "2",
      title: "Project Framework Selection",
      description: "Which framework should we use for the new project?",
      options: [
        {
          id: "opt1",
          text: "React",
          votes: 4,
          voters: ["Alice", "Bob", "Charlie", "David"],
        },
        { id: "opt2", text: "Vue", votes: 1, voters: ["Eve"] },
      ],
      participants: ["Alice", "Bob", "Charlie", "David", "Eve"],
      status: "finalized",
      createdAt: "2025-01-10",
      finalizedOption: "opt1",
      comments: [
        {
          author: "Alice",
          text: "React has better ecosystem",
          time: "5 days ago",
        },
      ],
    },
  ]);

  const [currentUser] = useState("Alice");

  const addTopic = (newTopic) => {
    const topic = {
      ...newTopic,
      id: Date.now().toString(),
      status: "open",
      createdAt: new Date().toISOString().split("T")[0],
      finalizedOption: null,
      comments: [],
    };
    setTopics([topic, ...topics]);
    return topic.id;
  };

  const updateTopic = (topicId, updates) => {
    setTopics(topics.map((t) => (t.id === topicId ? { ...t, ...updates } : t)));
  };

  const addVote = (topicId, optionId) => {
    setTopics(
      topics.map((topic) => {
        if (topic.id === topicId) {
          const option = topic.options.find((opt) => opt.id === optionId);
          if (option && !option.voters.includes(currentUser)) {
            option.votes += 1;
            option.voters.push(currentUser);
          }
          return { ...topic, options: [...topic.options] };
        }
        return topic;
      })
    );
  };

  const addComment = (topicId, comment) => {
    setTopics(
      topics.map((topic) => {
        if (topic.id === topicId) {
          return {
            ...topic,
            comments: [
              ...topic.comments,
              { author: currentUser, text: comment, time: "Just now" },
            ],
          };
        }
        return topic;
      })
    );
  };

  const finalizeDecision = (topicId, optionId) => {
    setTopics(
      topics.map((topic) => {
        if (topic.id === topicId) {
          return {
            ...topic,
            status: "finalized",
            finalizedOption: optionId,
          };
        }
        return topic;
      })
    );
  };

  return (
    <Router>
      <AppContent
        topics={topics}
        currentUser={currentUser}
        addTopic={addTopic}
        updateTopic={updateTopic}
        addVote={addVote}
        addComment={addComment}
        finalizeDecision={finalizeDecision}
      />
    </Router>
  );
}

function AppContent({
  topics,
  currentUser,
  addTopic,
  updateTopic,
  addVote,
  addComment,
  finalizeDecision,
}) {
  const navigate = useNavigate();
  const location = useLocation();

  const getHeaderTitle = () => {
    if (location.pathname === "/create") return "Create Decision";
    if (location.pathname === "/history") return "History";
    if (location.pathname.startsWith("/topic/")) return "Decision Details";
    return "My Decisions";
  };

  const showBackButton = () => {
    return location.pathname !== "/";
  };

  const showHomeButton = () => {
    return location.pathname !== "/";
  };

  return (
    <div className="app">
      <div className="header">
        <h1>{getHeaderTitle()}</h1>
        <div>
          {showHomeButton() && (
            <button onClick={() => navigate("/")}>Home</button>
          )}
          {showBackButton() && (
            <button onClick={() => navigate(-1)}>Back</button>
          )}
          {location.pathname === "/" && (
            <>
              <button
                onClick={() => navigate("/history")}
                style={{ marginRight: "8px" }}
              >
                History
              </button>
              <button onClick={() => navigate("/create")}>+ New</button>
            </>
          )}
        </div>
      </div>
      <div className="content">
        <Routes>
          <Route
            path="/"
            element={<HomeScreen topics={topics} currentUser={currentUser} />}
          />
          <Route
            path="/create"
            element={
              <CreateTopicScreen addTopic={addTopic} navigate={navigate} />
            }
          />
          <Route
            path="/topic/:id"
            element={
              <TopicDetailScreen
                topics={topics}
                currentUser={currentUser}
                addVote={addVote}
                addComment={addComment}
                finalizeDecision={finalizeDecision}
                updateTopic={updateTopic}
              />
            }
          />
          <Route
            path="/history"
            element={
              <HistoryScreen topics={topics} currentUser={currentUser} />
            }
          />
        </Routes>
      </div>
    </div>
  );
}

export default App;
