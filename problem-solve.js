let students = [
  { id: 1, name: "Rahim", marks: 75, department: "CSE", passed: true },
  { id: 2, name: "Karim", marks: 45, department: "BBA", passed: false },
  { id: 3, name: "Sakib", marks: 88, department: "CSE", passed: true },
  { id: 4, name: "Nadia", marks: 92, department: "EEE", passed: true },
  { id: 5, name: "Mitu", marks: 60, department: "CSE", passed: true }
];

// শুধু যারা passed: true তাদের নিয়ে:

// marks অনুযায়ী বেশি থেকে কম সাজাবে।
// প্রত্যেক student থেকে শুধু name + marks বের করবে।
// সব passed student-এর মোট marks বের করবে।
// সবশেষে result console করবে।

let student = students.filter((s) => s.passed === true)?.sort((a, b)=> b.marks - a.marks)
// console.log(student);

let stuName = student.map((s)=>{
    return{
        name: s.name,
        marks: s.marks
    }
})
// console.log(stuName);

let totalMarks = student.reduce((acc, current)=>{
    return acc += current.marks
},0)
console.log(totalMarks);