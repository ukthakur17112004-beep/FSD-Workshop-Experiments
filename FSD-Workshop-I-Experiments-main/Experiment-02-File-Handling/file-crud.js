// Experiment 2: File CRUD operations using the fs module
const fs = require('fs/promises');

const fileName = 'notes.txt';

async function main() {
  try {
    // Create
    await fs.writeFile(fileName, 'FSD Workshop-I\n');
    console.log('File created.');

    // Read
    let content = await fs.readFile(fileName, 'utf8');
    console.log('Original content:');
    console.log(content.trim());

    // Update
    await fs.appendFile(fileName, 'Learning Node.js file system module.\n');
    content = await fs.readFile(fileName, 'utf8');
    console.log('Updated content:');
    console.log(content.trim());

    // Delete
    await fs.unlink(fileName);
    console.log('File deleted.');
  } catch (error) {
    console.error('File operation failed:', error.message);
  }
}

main();
