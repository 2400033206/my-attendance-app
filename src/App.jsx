import React, { useReducer, useState } from "react";

/**
 * Sample initial students. In a real app this might come from an API.
 */
const initialStudents = [
  { id: 1, name: "Alice Johnson", attendance: "UNMARKED" },
  { id: 2, name: "Ben Patel", attendance: "UNMARKED" },
  { id: 3, name: "Cameron Lee", attendance: "UNMARKED" },
  { id: 4, name: "Divya Rao", attendance: "UNMARKED" },
];

/**
 * Reducer actions:
 * - MARK_PRESENT: { type: 'MARK_PRESENT', payload: studentId }
 * - MARK_ABSENT:  { type: 'MARK_ABSENT', payload: studentId }
 * - RESET:        { type: 'RESET' }
 */
function reducer(state, action) {
  switch (action.type) {
    case "MARK_PRESENT":
      return state.map((s) =>
        s.id === action.payload ? { ...s, attendance: "PRESENT" } : s
      );
    case "MARK_ABSENT":
      return state.map((s) =>
        s.id === action.payload ? { ...s, attendance: "ABSENT" } : s
      );
    case "RESET":
      // Reset attendance to UNMARKED (or whatever default you prefer)
      return state.map((s) => ({ ...s, attendance: "UNMARKED" }));
    case "ADD_STUDENT":
      // optional: add new student
      return [...state, { id: action.payload.id, name: action.payload.name, attendance: "UNMARKED" }];
    default:
      return state;
  }
}

export default function App() {
  const [students, dispatch] = useReducer(reducer, initialStudents);
  const [newName, setNewName] = useState("");

  const presentCount = students.filter((s) => s.attendance === "PRESENT").length;
  const absentCount = students.filter((s) => s.attendance === "ABSENT").length;

  function handleAddStudent(e) {
    e.preventDefault();
    const trimmed = newName.trim();
    if (!trimmed) return;
    const nextId = students.length ? Math.max(...students.map((s) => s.id)) + 1 : 1;
    dispatch({ type: "ADD_STUDENT", payload: { id: nextId, name: trimmed } });
    setNewName("");
  }

  return (
    <div className="container">
      <h1>Student Attendance Tracker</h1>

      <form onSubmit={handleAddStudent} className="add-form">
        <input
          value={newName}
          onChange={(e) => setNewName(e.target.value)}
          placeholder="Add new student name"
        />
        <button type="submit">Add Student</button>
      </form>

      <div className="controls">
        <button onClick={() => dispatch({ type: "RESET" })} className="reset">
          RESET ATTENDANCE
        </button>
        <div className="summary">
          <strong>Present:</strong> {presentCount} &nbsp; | &nbsp;
          <strong>Absent:</strong> {absentCount} &nbsp; | &nbsp;
          <strong>Total:</strong> {students.length}
        </div>
      </div>

      <table className="attendance-table">
        <thead>
          <tr>
            <th>#</th>
            <th>Student Name</th>
            <th>Status</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s, idx) => (
            <tr key={s.id} className={s.attendance === "ABSENT" ? "absent-row" : s.attendance === "PRESENT" ? "present-row" : ""}>
              <td>{idx + 1}</td>
              <td>{s.name}</td>
              <td className={`status ${s.attendance.toLowerCase()}`}>{s.attendance}</td>
              <td>
                <button
                  onClick={() => dispatch({ type: "MARK_PRESENT", payload: s.id })}
                >
                  Mark Present
                </button>
                <button
                  onClick={() => dispatch({ type: "MARK_ABSENT", payload: s.id })}
                >
                  Mark Absent
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <div className="final-list">
        <h2>Final Attendance List</h2>
        <table className="attendance-final">
          <thead>
            <tr>
              <th>Student</th>
              <th>Attendance</th>
            </tr>
          </thead>
          <tbody>
            {students.map((s) => (
              <tr key={`final-${s.id}`}>
                <td>{s.name}</td>
                <td>{s.attendance}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
