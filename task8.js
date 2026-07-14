const chalk=require("chalk");

let numbers=[10,5,20,7,12];

console.log(chalk.green("Largest =",Math.max(...numbers)));

console.log(chalk.red("Smallest =",Math.min(...numbers)));

console.log(chalk.blue("Even Numbers"));

numbers.forEach(n=>{
    if(n%2==0)
        console.log(n);
});