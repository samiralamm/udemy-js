function studentDetails() {
  const student = {
    name: "Samir",
    age: 22,
    cgpa: 7.4,
    branch: "CSE",
  };
  return student;
}

const student = studentDetails();

function printStudentDetails() {
  // for key
  for (const value in student) {
    const printStudent = student[value];
    console.log(value);
    // values
    console.log(printStudent);
  }

  // student.forIn((value)=>{
  //     console.log(student);
  // })
}
printStudentDetails();
console.log("-");

const entries = Object.entries(student);
console.log(entries);
