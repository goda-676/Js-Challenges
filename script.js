// Q1: Personalized Greeting
// {
//   let name = "goda";
//   let age = 21;
//   let birthYear = new Date().getFullYear() - age;
//   console.log("Hello " + name + "! You are " + age + " years old and you were born around " + birthYear);
// }

// Q2: Currency Converter
// {
//   const USD = 47.22;
//   const EUR = 54.35;
//   const GBP = 61.95;
//   let egp = 750;
//   console.log(egp + " EGP = $" + (egp / USD).toFixed(2) + " USD, €" + (egp / EUR).toFixed(2) + " EUR, £" + (egp / GBP).toFixed(2) + " GBP");
// }

// Q3: Even or Odd Checker
// {
//   let num = 37;
//   if (num % 2 === 0) {
//     console.log(num + " is an even number");
//   } else {
//     console.log(num + " is an odd number");
//   }
// }

// Q4: Time of Day Greeting
// {
//   let hour = 14;
//   if (hour >= 0 && hour <= 11) {
//     console.log("Good morning!");
//   } else if (hour >= 12 && hour <= 17) {
//     console.log("Good afternoon!");
//   } else if (hour >= 18 && hour <= 23) {
//     console.log("Good evening!");
//   } else {
//     console.log("Invalid hour (use a number between 0 and 23)");
//   }
// }

// Q5: Average Score Calculator
// {
//   let score1 = 72;
//   let score2 = 65;
//   let score3 = 88;
//   let average = (score1 + score2 + score3) / 3;
//   let status = "Fail";
//   if (average >= 50) {
//     status = "Pass";
//   }
//   console.log("Average: " + average.toFixed(2) + ", Status: " + status);
// }

// Q6: Simple Calculator
// {
//   let num1 = 12;
//   let num2 = 4;
//   let operator = "*";
//   let result;
//   switch (operator) {
//     case "+":
//       result = num1 + num2;
//       break;
//     case "-":
//       result = num1 - num2;
//       break;
//     case "*":
//       result = num1 * num2;
//       break;
//     case "/":
//       result = num2 !== 0 ? num1 / num2 : "Cannot divide by zero";
//       break;
//     default:
//       result = "Invalid operator";
//   }
//   console.log(num1 + " " + operator + " " + num2 + " = " + result);
// }

// Q7: Multiplication Table
// {
//   let num = 6;
//   for (let i = 1; i <= 10; i++) {
//     console.log(num + " x " + i + " = " + num * i);
//   }
// }

// Q8: Even Numbers Printer
// {
//   for (let i = 2; i <= 10; i += 2) {
//     console.log(i);
//   }
// }

// Q9: Factorial Calculator
// {
//   let factorial = 1;
//   for (let i = 5; i >= 1; i--) {
//     factorial *= i;
//   }
//   console.log(factorial);
// }

// Q10: Smallest Integer Finder
// {
//   let n = 1;
//   while (n * n <= 50) {
//     n++;
//   }
//   console.log(n);
// }

// Q11: Value Swapper
// {
//   let num1 = 8;
//   let num2 = 19;
//   // swap without a third variable
//   num1 = num1 + num2;
//   num2 = num1 - num2;
//   num1 = num1 - num2;
//   console.log("After Swapping: num1=" + num1 + ", num2=" + num2);
// }

// Q12: Movie Access Checker
// {
//   let age = 16;
//   let hasTicket = "no" === "yes";
//   let access = age >= 18 || hasTicket;
//   console.log("Access granted: " + access);
// }

// Q13: Largest Number Finder
// {
//   let a = 34;
//   let b = 91;
//   let c = 57;
//   let largest;
//   if (a >= b) {
//     if (a >= c) {
//       largest = a;
//     } else {
//       largest = c;
//     }
//   } else {
//     if (b >= c) {
//       largest = b;
//     } else {
//       largest = c;
//     }
//   }
//   console.log("Largest number is: " + largest);
// }

// Q14: Salary Calculator
// {
//   let hours = 46;
//   let rate = 18;
//   let regular, overtime;
//   if (hours > 40) {
//     regular = 40 * rate;
//     overtime = (hours - 40) * rate * 1.5;
//   } else {
//     regular = hours * rate;
//     overtime = 0;
//   }
//   console.log("Regular: $" + regular + ", Overtime: $" + overtime + ", Total: $" + (regular + overtime));
// }

// Q15: BMI Calculator
// {
//   let weight = 82;
//   let height = 1.78;
//   let bmi = weight / (height * height);
//   let category;
//   if (bmi < 18.5) {
//     category = "Underweight";
//   } else if (bmi < 25) {
//     category = "Normal weight";
//   } else if (bmi < 30) {
//     category = "Overweight";
//   } else {
//     category = "Obese";
//   }
//   console.log("BMI: " + bmi.toFixed(2) + " - " + category);
// }

// Q16: Shopping Cart Total
// {
//   let amount = 150;
//   let tax = amount * 0.1;
//   let discount = 0;
//   if (amount > 100) {
//     discount = amount * 0.05;
//   }
//   let final = amount + tax - discount;
//   console.log("Subtotal: $" + amount + ", Tax: $" + tax + ", Discount: $" + discount + ", Final: $" + final);
// }

// Q17: ATM Simulator
// {
//   let currentBalance = 800;
//   let operation = "2";
//   let amount = 250;
//   switch (operation) {
//     case "1":
//       console.log("Your balance is: $" + currentBalance);
//       break;
//     case "2":
//       if (amount > currentBalance) {
//         console.log("Insufficient balance. Your balance is: $" + currentBalance);
//       } else {
//         currentBalance -= amount;
//         console.log("Withdrew $" + amount + ". New balance: $" + currentBalance);
//       }
//       break;
//     case "3":
//       currentBalance += amount;
//       console.log("Deposited $" + amount + ". New balance: $" + currentBalance);
//       break;
//     default:
//       console.log("Invalid operation");
//   }
// }

// Q18: FizzBuzz
// {
//   for (let i = 1; i <= 100; i++) {
//     if (i % 3 === 0 && i % 5 === 0) {
//       console.log("FizzBuzz");
//     } else if (i % 3 === 0) {
//       console.log("Fizz");
//     } else if (i % 5 === 0) {
//       console.log("Buzz");
//     } else {
//       console.log(i);
//     }
//   }
// }

// Q19: Star Pattern Printer
// {
//   let rows = 6;
//   for (let i = 1; i <= rows; i++) {
//     let line = "";
//     for (let j = 1; j <= i; j++) {
//       line += "*";
//     }
//     console.log(line);
//   }
// }

// Q20: Sum of Digits
// {
//   let num = "9025";
//   let sum = 0;
//   for (let i = 0; i < num.length; i++) {
//     sum += Number(num[i]);
//   }
//   console.log("Sum of digits: " + sum);
// }