const students = [
    { name: "Ali", score: 85 },
    { name: "Ahmed", score: 92 },
    { name: "Sara", score: 88 }
];

let highestStudent = students[0];

for (const student of students) {
    if (student.score > highestStudent.score) {
        highestStudent = student;
    }
}

console.log(
    `Highest Score: ${highestStudent.name} with ${highestStudent.score}`
);