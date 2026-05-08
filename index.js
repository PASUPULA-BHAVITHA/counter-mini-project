const prompt = require("prompt-sync")();

let row;
let i,j;
let n = prompt("enter number of rows: ");
for(i=0;i<n;i++)
{
    row="";
    for(j=0;j<i;j++)
    {
        row = row + "* ";
    }
    console.log(row);
}