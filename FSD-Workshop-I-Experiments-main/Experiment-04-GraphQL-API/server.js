// Experiment 4: Basic GraphQL API with Express
import express from 'express';
import { buildSchema } from 'graphql';
import { graphqlHTTP } from 'express-graphql';

const app = express();
const PORT = 4000;

// Sample data
const students = [
  { id: '1', name: 'Aarav', age: 20, branch: 'CSE' },
  { id: '2', name: 'Diya', age: 21, branch: 'IT' },
];

// Schema: the types and the queries allowed
const schema = buildSchema(`
  type Student {
    id: ID!
    name: String!
    age: Int!
    branch: String!
  }

  type Query {
    students: [Student!]!
    student(id: ID!): Student
  }
`);

// Resolvers: the functions that return the data
const root = {
  students: () => students,
  student: ({ id }) => students.find((s) => s.id === id),
};

app.use('/graphql', graphqlHTTP({ schema, rootValue: root, graphiql: true }));

app.listen(PORT, () => {
  console.log(`GraphQL server running at http://localhost:${PORT}/graphql`);
});
