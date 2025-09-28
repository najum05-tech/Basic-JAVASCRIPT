function calculate() {
let num1 = Number(document.getElementById("num1").value);
let num2 = Number(document.getElementById("num2").value);
let choice = document.getElementById("choice").value.trim();

if (choice == "+") {
    document.getElementById("result").innerHTML = "Addition: " + (num1 + num2);
 }

 else if (choice == "-")
 {
    document.getElementById("result").innerHTML = "Subtraction: " + (num1 - num2);
 }

 else if (choice == "*")
 {
    document.getElementById("result").innerHTML = "Multiplication: " + (num1 * num2);
 }
 else if (choice == "/")
 {
    document.getElementById("result").innerHTML = "Division: " + (num1 / num2);
 }
 else
 {
    document.getElementById("result").innerHTML = "Invalid operation choice.";
 }
}