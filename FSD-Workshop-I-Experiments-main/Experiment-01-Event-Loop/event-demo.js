// Experiment 1: Node.js Event-Driven Programming and Event Loop
const EventEmitter = require('events');

// ---- Part A: Custom EventEmitter with "greet" and "exit" ----
const customEmitter = new EventEmitter();

customEmitter.on('greet', (name) => {
  console.log(`Hello, ${name}!`);
});

customEmitter.on('exit', (code) => {
  console.log(`Exit event received with code ${code}.`);
});

customEmitter.emit('greet', 'Student');
customEmitter.emit('exit', 0);

// ---- Part B: DOM-like button with two click listeners ----
const button = new EventEmitter();

button.on('click', () => console.log('Listener 1: button clicked'));
button.on('click', () => console.log('Listener 2: update interface'));

button.emit('click');

// ---- Part C: Event loop ----
console.log('1. Synchronous start');

process.nextTick(() => console.log('2. process.nextTick callback'));
setTimeout(() => console.log('3. setTimeout callback'), 0);
setImmediate(() => console.log('4. setImmediate callback'));

console.log('5. Synchronous end');
