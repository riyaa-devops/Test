const chalk=require("chalk");

let marks=[80,45,95,60];

let total=0;

for(let m of marks)
{
    total+=m;

    if(m>=50)
        console.log(chalk.green("Pass :",m));
    else
        console.log(chalk.red("Fail :",m));
}

let avg=total/marks.length;

console.log("Total =",total);

console.log("Average =",avg);

console.log(chalk.blue("Topper =",Math.max(...marks)));