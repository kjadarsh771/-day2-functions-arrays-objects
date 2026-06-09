function getTopStudents(students) {
  return students.filter(student => student.score > 60);
}

module.exports = getTopStudents;

const students = [
  { name: "Alice", score: 85 },
  { name: "Bob", score: 45 },
  { name: "Charlie", score: 72 },
  { name: "David", score: 55 },
  { name: "Eve", score: 90 },
];

const topStudents = getTopStudents(students);
console.log("Students above 60:", topStudents);
