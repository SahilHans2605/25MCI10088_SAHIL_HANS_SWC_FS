function fetchStudents() {
  const students = [
    { name: "Aman", marks: 85 },
    { name: "Priya", marks: 45 },
    { name: "Rohit", marks: 72 },
    { name: "Neha", marks: 91 },
    { name: "Karan", marks: 38 }
  ];

  return new Promise((resolve) => {
    setTimeout(() => resolve(students), 2000);
  });
}

async function analyzeStudents() {
  try {
    const students = await fetchStudents(); 

    const names = students.map(s => s.name);

    const passedStudents = students.filter(s => s.marks >= 50);

    const totalMarks = students.reduce((acc, s) => acc + s.marks, 0);

    const averageMarks = totalMarks / students.length;

    console.log("Names:", names);
    console.log("\nPassed Students:");
    console.log(passedStudents);
    console.log("\nTotal Marks:", totalMarks);
    console.log("Average Marks:", averageMarks);
  } catch (err) {
    console.error(err);
  }
}

analyzeStudents();
