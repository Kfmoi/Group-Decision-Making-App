import React, { useState } from "react";

function CreateTopicScreen({ addTopic, navigate }) {
  const [title, setTitle] = useState("");
  const [description, setDescription] = useState("");
  const [options, setOptions] = useState(["", ""]);
  const [participants, setParticipants] = useState([]);
  const [participantInput, setParticipantInput] = useState("");

  const handleAddOption = () => {
    setOptions([...options, ""]);
  };

  const handleOptionChange = (index, value) => {
    const newOptions = [...options];
    newOptions[index] = value;
    setOptions(newOptions);
  };

  const handleRemoveOption = (index) => {
    if (options.length > 2) {
      setOptions(options.filter((_, i) => i !== index));
    }
  };

  const handleAddParticipant = () => {
    if (
      participantInput.trim() &&
      !participants.includes(participantInput.trim())
    ) {
      setParticipants([...participants, participantInput.trim()]);
      setParticipantInput("");
    }
  };

  const handleRemoveParticipant = (participant) => {
    setParticipants(participants.filter((p) => p !== participant));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (!title.trim()) {
      alert("Please enter a decision topic");
      return;
    }
    if (options.filter((opt) => opt.trim()).length < 2) {
      alert("Please add at least 2 response options");
      return;
    }

    const topicOptions = options
      .filter((opt) => opt.trim())
      .map((opt, index) => ({
        id: `opt${index + 1}`,
        text: opt.trim(),
        votes: 0,
        voters: [],
      }));

    const newTopic = {
      title: title.trim(),
      description: description.trim(),
      options: topicOptions,
      participants: participants.length > 0 ? participants : ["You"],
    };

    const topicId = addTopic(newTopic);
    navigate(`/topic/${topicId}`);
  };

  return (
    <form onSubmit={handleSubmit}>
      <div className="input-group">
        <label>Decision Topic *</label>
        <input
          type="text"
          value={title}
          onChange={(e) => setTitle(e.target.value)}
          placeholder="e.g., Where should we go for our weekend trip?"
          required
        />
        <div style={{ fontSize: "12px", color: "#7f8c8d", marginTop: "4px" }}>
          What decision does your group need to make?
        </div>
      </div>

      <div className="input-group">
        <label>Description (Optional)</label>
        <textarea
          value={description}
          onChange={(e) => setDescription(e.target.value)}
          placeholder="Add more details or context about this decision..."
        />
        <div style={{ fontSize: "12px", color: "#7f8c8d", marginTop: "4px" }}>
          Help your group understand what this decision is about
        </div>
      </div>

      <div className="input-group">
        <label>Response Options *</label>
        <div
          style={{ fontSize: "12px", color: "#7f8c8d", marginBottom: "8px" }}
        >
          Add at least 2 options that group members can choose from
        </div>
        {options.map((option, index) => (
          <div
            key={index}
            style={{ display: "flex", gap: "8px", marginBottom: "8px" }}
          >
            <input
              type="text"
              value={option}
              onChange={(e) => handleOptionChange(index, e.target.value)}
              placeholder={`Option ${index + 1}`}
              style={{ flex: 1 }}
            />
            {options.length > 2 && (
              <button
                type="button"
                onClick={() => handleRemoveOption(index)}
                style={{
                  padding: "8px 16px",
                  background: "#e74c3c",
                  color: "white",
                  borderRadius: "8px",
                  fontSize: "14px",
                }}
              >
                ×
              </button>
            )}
          </div>
        ))}
        <button
          type="button"
          onClick={handleAddOption}
          style={{
            padding: "8px 16px",
            background: "#95a5a6",
            color: "white",
            borderRadius: "8px",
            fontSize: "14px",
            width: "auto",
          }}
        >
          + Add Option
        </button>
      </div>

      <div className="input-group">
        <label>Share with Participants (Optional)</label>
        <div
          style={{ fontSize: "12px", color: "#7f8c8d", marginBottom: "8px" }}
        >
          Add people who should be involved in this decision
        </div>
        <div className="share-input-group">
          <input
            type="text"
            value={participantInput}
            onChange={(e) => setParticipantInput(e.target.value)}
            placeholder="Enter name or email"
            onKeyPress={(e) =>
              e.key === "Enter" && (e.preventDefault(), handleAddParticipant())
            }
          />
          <button type="button" onClick={handleAddParticipant}>
            Add
          </button>
        </div>
        {participants.length > 0 && (
          <div className="participant-list">
            {participants.map((participant, index) => (
              <div key={index} className="participant-tag">
                {participant}
                <button
                  type="button"
                  onClick={() => handleRemoveParticipant(participant)}
                >
                  ×
                </button>
              </div>
            ))}
          </div>
        )}
      </div>

      <button type="submit" className="btn-primary">
        Create Decision Topic
      </button>
    </form>
  );
}

export default CreateTopicScreen;
