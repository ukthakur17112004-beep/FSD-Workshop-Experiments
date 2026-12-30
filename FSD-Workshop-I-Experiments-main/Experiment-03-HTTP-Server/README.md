# Experiment 3: Creating a Basic HTTP Server Using Node.js

## Aim
To create an HTTP server with `http.createServer()` that sends "Hello World" with a status code and response headers.

## Steps to run
```
node server.js
```
Then open http://localhost:3000, or run `curl -i http://localhost:3000`. Stop the server with Ctrl+C.

## Result

The HTTP server ran on port 3000 and returned "Hello World" with status 200 OK, along with the Content-Type and X-Workshop headers.