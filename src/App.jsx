import { useState, useRef, useEffect } from "react";
import "./App.css";

function App() {
  const [notes, setNotes] = useState([]);
  const [input, setInput] = useState("");
  const [editIndex, setEditIndex] = useState(null);

  const inputRef = useRef();

  // Load notes from localStorage
  useEffect(() => {
    if (inputRef.current) {
      inputRef.current.focus();
    }

    const savedNotes = localStorage.getItem("notes");

    if (savedNotes) {
      setNotes(JSON.parse(savedNotes));
    }
  }, []);

  // Save notes to localStorage
  useEffect(() => {
    localStorage.setItem("notes", JSON.stringify(notes));
  }, [notes]);

  // Add or Update Note
  const addNote = () => {
    if (input.trim() === "") return;

    if (editIndex !== null) {
      const updatedNotes = [...notes];
      updatedNotes[editIndex] = input;

      setNotes(updatedNotes);
      setEditIndex(null);
    } else {
      setNotes([...notes, input]);
    }

    setInput("");
    inputRef.current.focus();
  };

  // Edit Note
  const editNote = (index) => {
    setInput(notes[index]);
    setEditIndex(index);
    inputRef.current.focus();
  };

  // Delete Note
  const deleteNote = (indexToDelete) => {
    const updatedNotes = notes.filter(
      (_, index) => index !== indexToDelete
    );

    setNotes(updatedNotes);
  };

  return (
    <div className="container">
      <h1>📝 Notes App</h1>

      <div className="input-section">
        <input
          type="text"
          placeholder="Enter a note..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          ref={inputRef}
        />

        <button className="add-btn" onClick={addNote}>
          {editIndex !== null ? "Update" : "Add Note"}
        </button>
      </div>

      <ul>
        {notes.map((note, index) => (
          <li key={index}>
            <span className="note-text">{note}</span>

            <div className="btn-group">
              <button
                className="edit-btn"
                onClick={() => editNote(index)}
              >
                Edit
              </button>

              <button
                className="delete-btn"
                onClick={() => deleteNote(index)}
              >
                Delete
              </button>
            </div>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default App;