import { useContext, useState } from "react";
import { ThemeContext } from "../ThemeContext.js";
import { COURSES } from "../courses.js";

function StudentList({ students, onDelete, onEdit }) {
  const theme = useContext(ThemeContext); // "light" or "dark"
  const [editingId, setEditingId] = useState(null); // which student is being edited
  const [draft, setDraft] = useState({ name: "", email: "", course: "" }); // edited values

  function startEdit(student) {
    setEditingId(student.id);
    // "|| ''" covers students saved before email and course existed
    setDraft({
      name: student.name,
      email: student.email || "",
      course: student.course || "",
    });
  }

  function saveEdit(e) {
    e.preventDefault(); // stop the page from reloading
    const name = draft.name.trim();
    const email = draft.email.trim();
    if (!name || !email || !draft.course) return; // all fields are needed
    onEdit(editingId, { name, email, course: draft.course });
    setEditingId(null);
  }

  if (students.length === 0) return <p>No students found.</p>;

  return (
    <ul className={`cards ${theme}`}>
      {students.map((student) => (
        // A unique id is a safer key than the index
        <li className="card" key={student.id}>
          {editingId === student.id ? (
            <form onSubmit={saveEdit}>
              <input
                aria-label="Name"
                value={draft.name}
                onChange={(e) => setDraft({ ...draft, name: e.target.value })}
                required
              />
              <input
                aria-label="Email"
                type="email"
                value={draft.email}
                onChange={(e) => setDraft({ ...draft, email: e.target.value })}
                required
              />
              <select
                aria-label="Course"
                value={draft.course}
                onChange={(e) => setDraft({ ...draft, course: e.target.value })}
                required
              >
                <option value="">Select a course</option>
                {COURSES.map((c) => (
                  <option key={c}>{c}</option>
                ))}
              </select>
              <button className="btn-register">Save</button>
              <button className="btn-cancel" type="button" onClick={() => setEditingId(null)}>
                Cancel
              </button>
            </form>
          ) : (
            <>
              <h3>{student.name}</h3>
              <p>{student.email || "No email"}</p>
              <p>Course: {student.course || "Not selected"}</p>
              <button className="btn-edit" onClick={() => startEdit(student)}>Edit</button>
              <button className="btn-delete" onClick={() => onDelete(student.id)}>Delete</button>
            </>
          )}
        </li>
      ))}
    </ul>
  );
}

export default StudentList;