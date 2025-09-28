let num1;
num1 = prompt("Enter 1st number: ");
num1 = Number(num1);

let num2 = prompt("Enter 2nd number: ");
num2 = Number(num2);

let choice;
choice = prompt("Enter your choice:\n +:Addition\n -:Subtraction\n *:Multiplication\n /:Division");
choice = choice.trim();

switch (choice)
{
    case "+":
        document.getElementById("result").innerHTML= "Addition= " + (num1 + num2);
        break;
    case "-":
       document.getElementById("result").innerHTML = "Subtraction= " + (num1 - num2);
        break;
    case "*":
        document.getElementById("result").innerHTML ="Multiplication= "+ (num1 * num2 );
        break;
    case "/":
         document.getElementById("result").innerHTML ="Division= " + (num1 / num2);
        break;
    default:
         document.getElementById("result").innerHTML= "Invalid choice";
        break;  
}