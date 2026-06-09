function calculateGrade(score) {
  if (score >= 90) return "A";
  if (score >= 70) return "B";
  if (score >= 50) return "C";
  return "F";
}

const students = [
  { name: "Alice", score: 92 },
  { name: "Bob", score: 75 },
  { name: "Charlie", score: 58 },
  { name: "David", score: 40 },
  { name: "Eve", score: 85 },
];

students.forEach(student => {
  const grade = calculateGrade(student.score);
  console.log(`${student.name}: ${student.score} -> Grade ${grade}`);
});
