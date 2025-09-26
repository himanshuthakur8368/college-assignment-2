let num=Number(prompt("enter the number for reverse it"));

while(num>0){
    let rem=num%10;
    document.write(rem);
    num=Math.floor(num/10);
}