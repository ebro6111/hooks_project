import { useEffect, useRef, useState } from "react";
import { COURSES } from "./courses.js";
import StudentList from "./components/StudentList.jsx";
import { ThemeContext } from "./ThemeContext.js";

// Read saved students; start with an empty list if nothing is saved or it is broken
function loadStudents() {
  try {
    return JSON.parse(localStorage.getItem("students")) || [];
  } catch {
    return [];
  }
}

function App() {
  // useState: values that change what we see on the screen
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [course, setCourse] = useState("");
  const [search, setSearch] = useState("");
  const [theme, setTheme] = useState("light");
  const [students, setStudents] = useState(loadStudents);

  // useRef: lets us reach the input element directly
  const inputRef = useRef(null);

  // useEffect: save the list every time it changes
  useEffect(() => {
    localStorage.setItem("students", JSON.stringify(students));
  }, [students]);

  // Calculated from state, so it needs no useState of its own
  const visibleStudents = students.filter((s) =>
    s.name.toLowerCase().includes(search.trim().toLowerCase())
  );

  function addStudent(e) {
    e.preventDefault();
    if (!name.trim() || !email.trim() || !course) return;
    // Make a new array; never push into state
    setStudents([
      ...students,
      { id: Date.now(), name: name.trim(), email: email.trim(), course },
    ]);
    setName("");
    setEmail("");
    setCourse("");
    inputRef.current.focus();
  }

  function deleteStudent(id) {
    setStudents(students.filter((s) => s.id !== id));
  }

  function editStudent(id, changes) {
    setStudents(students.map((s) => (s.id === id ? { ...s, ...changes } : s)));
  }

  function clearAll() {
    // Ask first, because this cannot be undone
    if (window.confirm("Delete all students?")) setStudents([]);
  }

  return (
    <ThemeContext.Provider value={theme}>
      <main className={`app ${theme}`}>
        <h1>Student Manager ({students.length})</h1>
        <button className="btn-theme" onClick={() => setTheme(theme === "light" ? "dark" : "light")}>
          Change theme
        </button>

        <form className="form-card" onSubmit={addStudent}>
          <h2>Register Student</h2>
          <input
            ref={inputRef}
            value={name}
            onChange={(e) => setName(e.target.value)}
            placeholder="Student name"
            required
          />
          <input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            placeholder="Email"
            required
          />
          <select
            aria-label="Course"
            value={course}
            onChange={(e) => setCourse(e.target.value)}
            required
          >
            <option value="">Select a course</option>
            {COURSES.map((c) => (
              <option key={c}>{c}</option>
            ))}
          </select>
          <button className="btn-register">Register</button>
        </form>

        <input
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          placeholder="Search students"
        />
        <button className="btn-delete" onClick={clearAll} disabled={students.length === 0}>
          Clear all
        </button>

        <StudentList
          students={visibleStudents}
          onDelete={deleteStudent}
          onEdit={editStudent}
        />
      </main>
    </ThemeContext.Provider>
  );
}

export default App;