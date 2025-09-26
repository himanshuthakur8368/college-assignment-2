let num1=Number(prompt("enter the number for checking largest or not"));
let num2=Number(prompt("now enter the second number for cheking the largest number"));
let num3=Number(prompt("now enter the third number for cheking the largest number"));

if(num1>num2 && num1>num3){
    document.write("first number is greater=",num1);
}
else if(num2>num1 && num2>num3)
{
    document.write("second number is greater=",num2);
}
else{

    document.write("last number is greater=",num3);
}
