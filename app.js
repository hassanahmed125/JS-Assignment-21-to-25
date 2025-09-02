//Qno 1: Write a program takes two users inputs for first name and last name using prompt and merge them in a new variable Titled fullName. Greet the user using his full name??.
//Answer==

// // First name aur last name input lena
// let firstName = prompt("Hassan");
// let lastName = prompt("Ahmed Khan");

// // Dono ko jod kar fullName banana
// let fullName = firstName + " " + lastName;

// // Greeting message dikhana
// alert("Hello, " + fullName + "! Welcome!");

//==========================xxx==========================xxxx

//Qno 2: Write a program to take a user input about his favorite Mobile phone model. Find and display the length of user input in your browser?
//Answer==

// // User se input lena
//   let mobileModel = prompt("What is your favorite mobile phone model?");

//   // Input ka length nikalna
//   let inputLength = mobileModel.length;

//   // Result display karna browser ke andar
//   document.writeln("Your favorite mobile phone model is: " + mobileModel + "<br>");
//   document.writeln("Length of input: " + inputLength + " characters");

//Your favorite mobile phone model is: Samsung Galaxy S6 Edge Plus
//Length of input: 27 characters
//=========================xxx=======================================xxx

//Qno 3: Write a program to find a index of letter "n" in the word "Pakistani" and display the result in your browser?
//Answer==

// Word define karna
//   let word = "Pakistani";

//   // 'n' ka index dhoondhna
//   let indexOfN = word.indexOf("n");

//   // Result display karna browser mein
//   document.writeln("String: " + word + "<br>");
//   document.writeln("Index of 'n': " + indexOfN);

//String: Pakistani
//Index of 'n': 7

//=====================xxx============================================xxxx

//Qno 4: Write a program to find the last index of letter 'l' in the word "Hello World" and display the result in your browser?
//Answer==

// Word define karna
// let word = "Hello World";

// // 'l' ka last index dhoondhna
// let lastIndex = word.lastIndexOf("l");

// // Result display karna browser mein
// document.writeln("String: " + word + "<br>");
// document.writeln("Last index of 'l': " + lastIndex);

//String: Hello World
//Last index of 'l': 9

//===============================xxx============================xx=================xxx

//Qno 5: Write a program to find the character at 3rd index in the word "Pakistani" and display the result in your browser?
//Answer== 

// Word define karna
//   let word = "Pakistani";

// // Index 3 par character nikalna
//   let charAtIndex3 = word.charAt(3);

// // Result display karna browser mein
//   document.writeln("String: " + word + "<br>");
//   document.writeln("Character at index 3: " + charAtIndex3);

//String: Pakistani
//Character at index 3: i

//==========================xxxxx========================================xxxx//

//Qno 6:= Write a program takes two users inputs for first name and last name using prompt and merge them in a new variable Titled fullName. Greet the user using his full name. 
// Repeat Q1 using string concat() method??

//Answer:=

// // User se first name aur last name input lena
//   let firstName = prompt("Enter your first name:");
//   let lastName = prompt("Enter your last name:");

//   // String concat() method se fullName banana
//   let fullName = firstName.concat(" ", lastName);

//   // Greeting message display karna
//   document.writeln("Hello, " + fullName + "! Welcome!");

//Hello, Hassan Ahmed Khan! Welcome! 

//================================xxx==================================xxxxxx

//Qno: 7 = Write a program, to replace a "Hyder" to "Islam" in the word "Hyderabad" and display the result in your browser?
// Answer:

// Original word
// let city = "Hyderabad";

// // Isme ham "Hyder" ko "Islam" se replace karenge
// let replacedCity = city.replace("Hyder", "Islam");

// // Or is Result ko browser mein show karayenge
// document.writeln("City: " + city + "<br>");
// document.writeln("After replacement: " + replacedCity);

//City: Hyderabad
//After replacement: Islamabad
//=========================xxxxx==========================================xxxxx

//Qno:8=> Write a program to replace all the occurrences of "and" in the string with "&" and display the result in your browser?

 // Original string
// let text = "Ali and Sami are friends and they play cricket and football together.";

// // Replace all 'and' with '&'
// var result = text.replace(/and/g, "&");

// // Show original and updated string using document.writeln()
// document.writeln("Original: " + text + "<br>");
// document.writeln("Updated: " + result);

//Original: Ali and Sami are friends and they play cricket and football together.
//Updated: Ali & Sami are friends & they play cricket & football together.

//==========================xxx=======================================xxxx=======xxxx

//Qno 9: Write a program that converts a string "472" to a number 472, and display the values and types in your browser?
//Answer=

// Original string
// var str = "472";

// Convert string to number
// var num = Number(str);

// // Display values and types
// document.writeln("Value : " + str + "<br>");
// document.writeln("Type : " + typeof str + "<br><br>");

// document.writeln("Value : " + num + "<br>");
// document.writeln("Type : " + typeof num);

//Value : 472
//Type : string

//Value : 472
//Type : number

//======================xxxx==============================xxxx==============

//Qno 10: 
//Answer": 

 // User se input lena
// var userInput = prompt("browser par apna text likhen:");

// // Input ko uppercase mein convert karna
// var upperText = userInput.toUpperCase();

// // Result browser mein display karna
// document.writeln("Original Input: " + userInput + "<br>");
// document.writeln("Uppercase: " + upperText);

//Original Input: I am learning Full stack development
//Uppercase: I AM LEARNING FULL STACK DEVELOPMENT

//==================xxxxx==================================================xxxxx

//Qno:11=> Write a program that takes user input. Coverts and show the input in the title case?
//Answer:
// User se input lena
    // var userInput = prompt("Koi jumla likhiye (e.g., \"hello world\"):");

    // // Title case conversion function
    // function toTitleCase(str) {
    //   return str
    //     .toLowerCase()
    //     .split(' ')
    //     .map(function(word) {
    //       return word.charAt(0).toUpperCase() + word.slice(1);
    //     })
    //     .join(' ');
    // }

    // // Convert kiya hua text
    // var titleText = toTitleCase(userInput);

    // // Browser mein display karna
    // document.writeln("Original Input: " + userInput + "<br>");
    // document.writeln("Title Case: " + titleText);

//Original Input: hellow, los angelos!!
//Title Case: Hellow, Los Angelos!!

//================xxxx=============================================xxxx==========xxxx

//Qno: 12= Write a program that Coverts the variable number into string 
// var num = 35.36; 
// Remove the dot to display "3536", display in your browser?


// // Given number
// var num = 35.36;

// // Convert number to string
// var str = num.toString(); // converting number to string
// // Remove the dot (.)
// var result = str.replace('.', '');

// // Display original and final result
// document.writeln("Original Number: " + num + "<br>");
// document.writeln("Converted to String (with dot removed): " + result + "<br>");
// document.writeln("Type of final result: " + typeof result);

//Original Number: 35.36
//Converted to String (with dot removed): 3536
//Type of final result: string

//====================xxx===============================xxx===================xxx