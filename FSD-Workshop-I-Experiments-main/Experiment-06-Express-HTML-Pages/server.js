// Experiment 6: Express server serving separate HTML files using fs
import express from 'express';
import { readFile } from 'fs/promises';
import path from 'path';
import { fileURLToPath } from 'url';

const app = express();
const PORT = 3000;

// ES modules have no __dirname, so build it
const __dirname = path.dirname(fileURLToPath(import.meta.url));

async function sendPage(fileName, res) {
  try {
    const html = await readFile(path.join(__dirname, 'public', fileName), 'utf8');
    res.type('html').send(html);
  } catch (error) {
    console.error(error.message);
    res.status(500).send('Server error');
  }
}

app.get('/', (req, res) => sendPage('index.html', res));
app.get('/about', (req, res) => sendPage('about.html', res));
app.get('/contact', (req, res) => sendPage('contact.html', res));

// Runs only if no route above matched
app.use((req, res) => res.status(404).send('Page not found'));

app.listen(PORT, () => {
  console.log(`Open http://localhost:${PORT}`);
});
