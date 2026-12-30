# Experiment 9: REST API Using Express and MongoDB

## Aim
To create a REST API for student records with Express, Mongoose and MongoDB, and test it in Postman.

## Steps to run
```
npm install
cp .env.example .env
```
Add your connection string to `.env`, then run `node server.js`.

| Method | Endpoint | Purpose |
|---|---|---|
| POST | /students | Add a student |
| GET | /students | List students |
| PUT | /students/:id | Update a student |
| DELETE | /students/:id | Delete a student |

## Result
A REST API was built with Express and MongoDB, and students were added, listed, updated and deleted successfully using Postman.
