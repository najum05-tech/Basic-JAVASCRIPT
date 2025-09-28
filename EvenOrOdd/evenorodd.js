function checkEvenOdd(){
let num1 = document.getElementById("num").value;

if (num1 % 2 == 0)
{
   document.getElementById("result").innerHTML = num1 + " is even";
}

else
{
    document.getElementById("result").innerHTML = num1 + " is odd";
}
}
// let num1;
// num1 = prompt("Enter a number: ");
// num1 = Number(num1);

// if (num1 % 2 == 0)
// {
//     document.writeln(num1 + " is even");
// }
// else
// {
//     document.writeln(num1 + " is odd");
// }
