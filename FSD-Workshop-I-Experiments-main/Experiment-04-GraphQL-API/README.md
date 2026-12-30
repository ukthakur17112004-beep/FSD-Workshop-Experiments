# Experiment 4: Building a Basic GraphQL API

## Aim
To create a GraphQL endpoint with Express, define a schema and resolvers, and run queries on student data.

## Steps to run
```
npm install
node server.js
```
Open http://localhost:4000/graphql and run:
```
query { students { id name age branch } }
query { student(id: "1") { name branch } }
```
Run one query at a time. Stop the server with Ctrl+C.

## Result
A GraphQL API was created at /graphql using Express. The queries returned all students and a single student by ID, with only the requested fields.