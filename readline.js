const input = require('readline-sync');

// Greet the user and prompt for their name
let userName = input.question("Welcome to the Values, Data Types, and Operations Quiz! What's your name? ");
console.log(`Hello, ${userName}! Let's get started with the quiz.`);

// Questions array
const questions = [
    {
        question: "1. What is the result of '5' + 2? ",
        answer: "52" // Implicit type conversion (string concatenation)
    },
    {
        question: "2. What will be the type of the variable after executing: let x = 10; console.log(typeof x);? ",
        answer: "number" // The type of x is a number
    },
    {
        question: "3. What is the result of '10' - 5? ",
        answer: "5" // Implicit type conversion (string to number)
    },
    {
        question: "4. What is the boolean value of an empty string? ",
        answer: "false" // An empty string is falsy
    },
    {
        question: "5. Please enter a number to be doubled: ", 
        isNumber: true // This question requires a number
    }
];

// Store user answers
let userAnswers = [];

// Loop through the questions
for (let i = 0; i < questions.length; i++) {
    if (questions[i].isNumber) {
        // For the number question, prompt and convert the response
        let numberResponse = input.questionInt(questions[i].question);
        userAnswers.push(numberResponse);
        console.log(`You entered: ${numberResponse}`);
        console.log(`Doubled: ${numberResponse * 2}`);
    } else {
        // For other questions, just prompt for a string response
        let response = input.question(questions[i].question);
        userAnswers.push(response);
        console.log(`You answered: ${response}`);
    }
}

// Print all user answers
console.log("\nThank you for participating in the quiz!");
console.log(`Here are your answers, ${userName}:`);
userAnswers.forEach((answer, index) => {
    console.log(`Answer to question ${index + 1}: ${answer}`);
});
