// All calls to the backend are kept here
const BASE = import.meta.env.VITE_API_BASE_URL || 'http://localhost:5000';
const URL = `${BASE}/api/students`;

async function request(url, options) {
  const res = await fetch(url, options);
  const data = await res.json();
  if (!res.ok) throw new Error(data.message);
  return data;
}

export const getStudents = () => request(URL);

export const addStudent = (student) =>
  request(URL, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(student),
  });

export const deleteStudent = (id) => request(`${URL}/${id}`, { method: 'DELETE' });
