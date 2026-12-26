import { useContext, useState } from "react";
import { ThemeContext } from "../ThemeContext.js";

function StudentList({ students, onDelete, onEdit }) {
  const theme = useContext(ThemeContext); // "light" or "dark"
  const [editingId, setEditingId] = useState(null); // which student is being edited
  const [draft, setDraft] = useState(""); // the new name being typed

  function startEdit(student) {
    setEditingId(student.id);
    setDraft(student.name);
  }

  function saveEdit(e) {
    e.preventDefault(); // stop the page from reloading
    if (!draft.trim()) return; // do not save an empty name
    onEdit(editingId, draft.trim());
    setEditingId(null);
  }

  if (students.length === 0) return <p>No students found.</p>;

  return (
    <ul className={`list ${theme}`}>
      {students.map((student) => (
        // A unique id is a safer key than the index
        <li key={student.id}>
          {editingId === student.id ? (
            <form onSubmit={saveEdit}>
              <input
                aria-label="New name"
                value={draft}
                onChange={(e) => setDraft(e.target.value)}
              />
              <button>Save</button>
              <button type="button" onClick={() => setEditingId(null)}>
                Cancel
              </button>
            </form>
          ) : (
            <>
              <span>{student.name}</span>
              <button onClick={() => startEdit(student)}>Edit</button>
              <button onClick={() => onDelete(student.id)}>Delete</button>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}

export default StudentList;