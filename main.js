
      //  ex1

  // var UserName = window.prompt( "enter the user name" )
  // var UserAge = window.prompt( " emter yor age " )

  // var birthYear = new Date().getFullYear() - +UserAge
    
  //  console.log(  " 'my name' = "  +  UserName ,   " 'my age' = " +  UserAge   ,    " 'my birthYear' "   +  birthYear  )



      // ex2

// var Amount =  Number( window.prompt( " enter your amount in EGP : " ) ) 

//  var ConvertUSD = Amount / 47.22
//  var ConvertEUR  = Amount / 54.35
//  var ConvertGBA = Amount / 61.95

//  console.log(  Amount.toFixed(2) + " EGP" , ConvertUSD.toFixed(2) + " USD" , ConvertEUR.toFixed(2) + " EUR" , ConvertGBA.toFixed(2) + " GBP"   )



     // ex3 

// var NumberChick = window.prompt( "enter the number " )

//   if ( NumberChick % 2 === 0 ) {

//     console.log ( " the number is even " )
    
//   }else {
//     console.log( "the number is odd" )
//   }



   // ex4 

// var Hour = 20

// if( Hour >= 0  && Hour <= 11   ){

//   console.log ( "Good morning!" )

// } else if( Hour >= 12  && Hour <= 17  ){

//   console.log("Goodafternoon!")

// } else if(  Hour >= 18  && Hour <= 23 ){
//   console.log("Good evening!")

// }else {
//   console.log(" error in the  HourNumber  ")
// }



       //ex5

  // var score1 = +window.prompt( " enter your score1 " )
  // var score2 = +window.prompt( " enter your score2 " )
  // var score3 = +window.prompt( " enter your score3 " )

  // var average = (score1 + score2 + score3) / 3

  // if( average >= 50  ) {

  //   console.log(  "average: " + average  +  " 'student pass' "  )
  // }else{
    
  //   console.log(   "average: " + average  +  " 'student fail' "  )
  // }



     // ex 6 

  // var number1 = +window.prompt( "enter the number1" )    
  // var number2 = +window.prompt( "enter the number2" )    

  // var sum =  number1 + number2
  // var divided = number1 / number2
  // var multiplucation = number1 * number2

  // console.log(  "sum:" + sum )
  // console.log(  "divided: " + divided )
  // console.log(  "multiplication: " + multiplucation )

    
   // ex7

//  var number = Number(window.prompt("enter the number"));

// console.log("Multiplication table of " + number);

// for (var i = 1; i <= 10; i++) {
//   console.log(number + " x " + i + " = " + (number * i));
// }

     
           // ex 8

//  for( var i = 2   ; i <=  10   ;   i+=2  ){

//    console.log(i)
//  }

      
         // ex 9


//   var result = 1 
//   for( var i=5  ; i >= 1 ; i-- ){

//    result *= i 

//   } 
  
//   console.log( result )


    
     // ex 10  


//      var n = 1;

// while (n * n <= 50) {
//   n++;
// }

// console.log(n);

   

     // ex 11

//      var num1 = Number(prompt("Enter first number:"));
// var num2 = Number(prompt("Enter second number:"));

// num1 = num1 + num2;
// num2 = num1 - num2;
// num1 = num1 - num2;

// console.log("After Swapping: num1=" + num1 + ", num2=" + num2);



    // ex 12

//     var age = Number(prompt("Enter your age:"));
// var hasTicket = prompt("Do you have a ticket? (yes/no)").toLowerCase() === "yes";

// var canEnter = age >= 18 || hasTicket;

// if (canEnter) {
//   console.log("Access granted: " + canEnter);
// } else {
//   console.log("Access denied: " + canEnter);
// }


    // ex 13 

// var a = Number(prompt("Enter first number:"));
// var b = Number(prompt("Enter second number:"));
// var c = Number(prompt("Enter third number:"));

// var largest;

// if (a >= b) {
//   if (a >= c) {
//     largest = a;
//   } else {
//     largest = c;
//   }
// } else {
//   if (b >= c) {
//     largest = b;
//   } else {
//     largest = c;
//   }
// }

// console.log("Largest number is: " + largest);



   // ex 14

//    var hours = Number(prompt("Enter hours worked:"));
// var rate = Number(prompt("Enter hourly rate:"));

// var regular;
// var overtime;

// if (hours > 40) {
//   regular = 40 * rate;
//   overtime = (hours - 40) * rate * 1.5;
// } else {
//   regular = hours * rate;
//   overtime = 0;
// }

// var total = regular + overtime;

// console.log("Regular: $" + regular + ", Overtime: $" + overtime + ", Total: $" + total);


  //  ex 15 

//   var weight = Number(prompt("Enter weight (kg):"));
// var height = Number(prompt("Enter height (m):"));

// var bmi = weight / (height * height);
// var category;

// if (bmi < 18.5) {
//   category = "Underweight";
// } else if (bmi < 25) {
//   category = "Normal weight";
// } else if (bmi < 30) {
//   category = "Overweight";
// } else {
//   category = "Obese";
// }

// console.log("BMI: " + bmi.toFixed(2) + " - " + category);



       // ex 16

//        var amount = Number(prompt("Enter purchase amount:"));

// var tax = amount * 0.10;
// var discount = 0;

// if (amount > 100) {
//   discount = amount * 0.05;
// }

// var final = amount + tax - discount;

// console.log("Subtotal: $" + amount + ", Tax: $" + tax + ", Discount: $" + discount + ", Final: $" + final);



      // ex 17

//       var balance = 500; 

// var operation = Number(prompt("Choose operation: 1 = Balance, 2 = Withdraw, 3 = Deposit"));

// switch (operation) {
//   case 1:
//     console.log("Your balance is: $" + balance);
//     break;

//   case 2:
//     var withdrawAmount = Number(prompt("Enter amount to withdraw:"));
//     if (withdrawAmount > balance) {
//       console.log("Insufficient funds. Your balance is: $" + balance);
//     } else {
//       balance = balance - withdrawAmount;
//       console.log("Withdrew $" + withdrawAmount + ". New balance: $" + balance);
//     }
//     break;

//   case 3:
//     var depositAmount = Number(prompt("Enter amount to deposit:"));
//     balance = balance + depositAmount;
//     console.log("Deposited $" + depositAmount + ". New balance: $" + balance);
//     break;

//   default:
//     console.log("Invalid operation");
// }



        // ex 18
   

//         for (var i = 1; i <= 100; i++) {
//   if (i % 3 === 0 && i % 5 === 0) {
//     console.log("FizzBuzz");
//   } else if (i % 3 === 0) {
//     console.log("Fizz");
//   } else if (i % 5 === 0) {
//     console.log("Buzz");
//   } else {
//     console.log(i);
//   }
// }



         // ex 19 

//          var rows = Number(prompt("Enter number of rows:"));

// for (var i = 1; i <= rows; i++) {
//   var line = "";

//   for (var j = 1; j <= i; j++) {
//     line += "*";
//   }

//   console.log(line);
// }

     
     
             // ex 20

//              var num = prompt("Enter a number:");
// var sum = 0;

// for (var i = 0; i < num.length; i++) {
//   sum += Number(num[i]);
// }

// console.log("Sum of digits: " + sum);