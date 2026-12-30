# Experiment 5: GET, POST, PUT and DELETE Routes in Node.js

## Aim
To create CRUD routes with the built-in `http` module and test them in Postman.

## Steps to run
```
node server.js
```
| Method | URL | Body (raw, JSON) |
|---|---|---|
| GET | http://localhost:3000/students | none |
| POST | http://localhost:3000/students | {"name":"Diya","age":21} |
| PUT | http://localhost:3000/students/{id} | {"name":"Diya Sharma","age":22} |
| DELETE | http://localhost:3000/students/{id} | none |

Replace {id} with the id returned by POST. Stop the server with Ctrl+C.

## Result
GET, POST, PUT and DELETE routes were created with the http module and tested in Postman, and each returned the expected status code and response.
