import React, { useState, useEffect } from "react";

const Notes = () => {
  const [text, setText] = useState("");

  // Load saved notes when the component mounts
  useEffect(() => {
    const savedNotes = localStorage.getItem("notes");
    if (savedNotes) {
      setText(savedNotes);
    }
  }, []);

  // Save notes to localStorage whenever text changes
  const handleSave = () => {
    localStorage.setItem("notes", text);
    alert("Notes saved!");
  };

  return (
    <div style={{ padding: "20px" }}>
      <h2>📝 Notes</h2>
      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        rows="10"
        cols="50"
        placeholder="Write your notes here..."
      />
      <br />
      <button onClick={handleSave}>Save Notes</button>
    </div>
  );
};

export default Notes;
