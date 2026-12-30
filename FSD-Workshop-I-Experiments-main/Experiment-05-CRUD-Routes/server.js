// Experiment 5: GET, POST, PUT and DELETE routes using the http module
const http = require('http');

const PORT = 3000;

// In-memory data: lost when the server stops
let students = [{ id: 1, name: 'Aarav', age: 20 }];

function send(res, status, data) {
  res.writeHead(status, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(data));
}

// Collect the request body and parse it as JSON
function readBody(req, callback) {
  let body = '';
  req.on('data', (chunk) => (body += chunk));
  req.on('end', () => {
    try {
      const data = JSON.parse(body);
      if (typeof data.name !== 'string' || !data.name.trim() || typeof data.age !== 'number') {
        return callback(new Error('name (text) and age (number) are required'));
      }
      callback(null, data);
    } catch {
      callback(new Error('Invalid JSON'));
    }
  });
}

const server = http.createServer((req, res) => {
  const { method, url } = req;
  const match = url.match(/^\/students\/(\d+)$/);

  if (method === 'GET' && url === '/students') {
    return send(res, 200, students);
  }

  if (method === 'POST' && url === '/students') {
    return readBody(req, (error, data) => {
      if (error) return send(res, 400, { message: error.message });
      const student = { id: Date.now(), name: data.name, age: data.age };
      students.push(student);
      send(res, 201, student);
    });
  }

  if (method === 'PUT' && match) {
    const student = students.find((s) => s.id === Number(match[1]));
    if (!student) return send(res, 404, { message: 'Student not found' });
    return readBody(req, (error, data) => {
      if (error) return send(res, 400, { message: error.message });
      student.name = data.name;
      student.age = data.age;
      send(res, 200, student);
    });
  }

  if (method === 'DELETE' && match) {
    const index = students.findIndex((s) => s.id === Number(match[1]));
    if (index === -1) return send(res, 404, { message: 'Student not found' });
    students.splice(index, 1);
    return send(res, 200, { message: 'Student deleted' });
  }

  send(res, 404, { message: 'Route not found' });
});

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});
