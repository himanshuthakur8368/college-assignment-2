let num1=prompt("enter the single digit first number");
let num2=prompt("enter the single digit second number");
document.write("the given numbers for swapping are=",num1, num2 );

let temp;
temp=num1;
num1=num2;
num2=temp;
document.write("<br>")
document.write("The given numbers after swapping are=",num1,num2);