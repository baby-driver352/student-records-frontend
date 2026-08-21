import { useState, useEffect } from 'react';
import './App.css';

const API_URL = 'http://127.0.0.1:8000';

function App() {
  const [students, setStudents] = useState([]);
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [field, setField] = useState('');
  const [editingId, setEditingId] = useState(null); // null = adding, otherwise = editing that student's id

  useEffect(() => {
    fetchStudents();
  }, []);

  const fetchStudents = async () => {
    const res = await fetch(`${API_URL}/students`);
    const data = await res.json();
    setStudents(data);
  };

  const resetForm = () => {
    setName('');
    setAge('');
    setField('');
    setEditingId(null);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const body = JSON.stringify({ name, age: parseInt(age), field });

    if (editingId) {
      // UPDATE existing student
      await fetch(`${API_URL}/students/${editingId}`, {
        method: 'PUT',
        headers: { 'Content-Type': 'application/json' },
        body,
      });
    } else {
      // CREATE new student
      await fetch(`${API_URL}/students`, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body,
      });
    }

    resetForm();
    fetchStudents();
  };

  const startEdit = (student) => {
    setEditingId(student.id);
    setName(student.name);
    setAge(student.age);
    setField(student.field);
  };

  const deleteStudent = async (id) => {
    await fetch(`${API_URL}/students/${id}`, { method: 'DELETE' });
    fetchStudents();
  };

  return (
    <div className="app">
      <h1>Student Records Manager</h1>

      <form onSubmit={handleSubmit} className="student-form">
        <input
          type="text"
          placeholder="Name"
          value={name}
          onChange={(e) => setName(e.target.value)}
          required
        />
        <input
          type="number"
          placeholder="Age"
          value={age}
          onChange={(e) => setAge(e.target.value)}
          required
        />
        <input
          type="text"
          placeholder="Field"
          value={field}
          onChange={(e) => setField(e.target.value)}
          required
        />
        <button type="submit">{editingId ? 'Update Student' : 'Add Student'}</button>
        {editingId && (
          <button type="button" onClick={resetForm}>Cancel</button>
        )}
      </form>

      <table className="student-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Age</th>
            <th>Field</th>
            <th>Actions</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{s.age}</td>
              <td>{s.field}</td>
              <td>
                <button onClick={() => startEdit(s)}>Modify</button>
                <button onClick={() => deleteStudent(s.id)}>Delete</button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

export default App;