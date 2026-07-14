const fs=require("fs");

fs.writeFileSync("students.txt","Riya\nRahul");

console.log(fs.readFileSync("students.txt","utf8"));

fs.appendFileSync("students.txt","\nAnu");

console.log("Updated Data");

console.log(fs.readFileSync("students.txt","utf8"));