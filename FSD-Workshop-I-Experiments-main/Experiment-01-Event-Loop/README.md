# Experiment 1: Node.js Event-Driven Programming and Event Loop

## Aim
To create custom events with the `events` module, simulate DOM-like event handling, and observe the order of `process.nextTick()`, `setTimeout()` and `setImmediate()`.

## Steps to run
```
node event-demo.js
```

## Result
Hello, Student!
Exit event received with code 0.
Listener 1: button clicked
Listener 2: update interface
1. Synchronous start
5. Synchronous end
2. process.nextTick callback
4. setImmediate callback
3. setTimeout callback
