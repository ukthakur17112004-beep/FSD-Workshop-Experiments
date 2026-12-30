// Experiment 8: run these one at a time inside mongosh
use studentDB

// Start clean (removes the sample record from Experiment 7)
db.students.deleteMany({})

// Create
db.students.insertMany([
  { rollNo: "CSE101", name: "Aarav", age: 20, branch: "CSE" },
  { rollNo: "CSE102", name: "Diya", age: 21, branch: "CSE" },
  { rollNo: "CSE103", name: "Kabir", age: 22, branch: "IT" },
  { rollNo: "CSE104", name: "Meera", age: 19, branch: "CSE" },
  { rollNo: "CSE105", name: "Rohan", age: 23, branch: "IT" }
])

// Read
db.students.find()
db.students.find({ age: { $gt: 20 } })

// Update
db.students.updateOne({ rollNo: "CSE102" }, { $set: { age: 22 } })
db.students.findOne({ rollNo: "CSE102" })

// Delete
db.students.findOne({ rollNo: "CSE104" })
db.students.deleteOne({ rollNo: "CSE104" })
db.students.find()
