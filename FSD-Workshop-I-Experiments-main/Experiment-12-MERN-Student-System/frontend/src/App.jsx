import { useEffect, useState } from 'react';
import { getStudents, addStudent, deleteStudent } from './services/students.js';

const empty = { rollNo: '', name: '', age: '', branch: '' };

export default function App() {
  const [students, setStudents] = useState([]);
  const [form, setForm] = useState(empty);
  const [message, setMessage] = useState('');

  async function load() {
    try {
      setStudents(await getStudents());
    } catch (error) {
      setMessage(error.message);
    }
  }

  useEffect(() => {
    load();
  }, []);

  function handleChange(e) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e) {
    e.preventDefault();
    try {
      await addStudent({ ...form, age: Number(form.age) });
      setForm(empty);
      setMessage('Student added');
      await load();
    } catch (error) {
      setMessage(error.message);
    }
  }

  async function handleDelete(id) {
    try {
      await deleteStudent(id);
      setMessage('Student deleted');
      await load();
    } catch (error) {
      setMessage(error.message);
    }
  }

  return (
    <main>
      <h1>Student Management System</h1>

      <form onSubmit={handleSubmit}>
        <input name="rollNo" placeholder="Roll No" value={form.rollNo} onChange={handleChange} required />
        <input name="name" placeholder="Name" value={form.name} onChange={handleChange} required />
        <input name="age" type="number" min="1" max="100" placeholder="Age" value={form.age} onChange={handleChange} required />
        <input name="branch" placeholder="Branch" value={form.branch} onChange={handleChange} required />
        <button type="submit">Add Student</button>
      </form>

      <p>{message}</p>

      <h2>Students</h2>
      <ul>
        {students.map((s) => (
          <li key={s._id}>
            <span>{s.rollNo} - {s.name} - {s.age} - {s.branch}</span>
            <button onClick={() => handleDelete(s._id)}>Delete</button>
          </li>
        ))}
      </ul>
    </main>
  );
}
