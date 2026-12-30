# Experiment 6: Express Server Serving Separate HTML Pages

## Aim
To serve separate HTML files for /, /about and /contact using Express and the `fs` module.

## Steps to run
```
npm install
node server.js
```
Visit http://localhost:3000, /about, /contact and an unknown route such as /services. Stop the server with Ctrl+C.

## Result
An Express server served separate HTML files for the home, about and contact routes, and returned a 404 message for an unknown route.
