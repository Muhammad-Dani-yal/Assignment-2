// Answer 1

// const studentName = "Daniyal";
// const rollNumber = 242424;
// const english = 85;
// const math = 90;
// const science = 78;
// const computer = 95;
// const urdu = 80;
// const totalMarks = 500;
// let obtainedMarks = english + math + science + computer + urdu;
// let percentage = (obtainedMarks / totalMarks) * 100;
// let grade;
// if (percentage >= 80) {
//     grade = "A+";
// } else if (percentage >= 70) {
//     grade = "A";
// } else if (percentage >= 60) {
//     grade = "B";
// } else if (percentage >= 50) {
//     grade = "C";
// } else {
//     grade = "Fail";
// }
// document.write(`
//     <h2>Student Mark Sheet</h2>
//     <p>Student Name: ${studentName}</p>
//     <p>Roll Number: ${rollNumber}</p>
//     <h3>Subject Marks</h3>
//     <p>English: ${english}</p>
//     <p>Math: ${math}</p>
//     <p>Science: ${science}</p>
//     <p>Computer: ${computer}</p>
//     <p>Urdu: ${urdu}</p>
//     <h3>Result</h3>
//     <p>Total Marks: ${totalMarks}</p>
//     <p>Obtained Marks: ${obtainedMarks}</p>
//     <p>Percentage: ${percentage.toFixed(2)}%</p>
//     <p>Grade: ${grade}</p>
// `);

// Answer 2

// Answer 3

// function reverseArray(arr) {
//     let start = 0;
//     let end = arr.length - 1;
//     while (start < end) {
//         let temp = arr[start];
//         arr[start] = arr[end];
//         arr[end] = temp;

//         start++;
//         end--;
//     }
//     return arr;
// }
// let numbers = [10, 20, 30, 40, 50];
// console.log("Original Array:", numbers);
// reverseArray(numbers);
// console.log("Reversed Array:", numbers);

// Answer 4

// function mergeList(arr1, arr2) {
//     let mergedArray = [];
//     for (let i = 0; i < arr1.length; i++) {
//         mergedArray[mergedArray.length] = arr1[i];
//     }
//     for (let i = 0; i < arr2.length; i++) {
//         mergedArray[mergedArray.length] = arr2[i];
//     }
//     return mergedArray;
// }
// let array1 = [10, 20, 30];
// let array2 = [40, 50, 60];
// let result = mergeList(array1, array2);
// console.log("Merged List:", result);

// Answer 5

// function reverseWords(sentence) {
//     let words = sentence.split(" ");
//     let firstWord = words[0];
//     let secondWord = words[1];
//     let result = secondWord + " " + firstWord;
//     return result;
// }
// let input = "hello world";
// let output = reverseWords(input);
// console.log(output);

// Answer 6

// var: Can be used early, but value is undefined. And the scope of VAR is global it can be used anywhere if its declared globally. Global var can be used before declaration. Can reassign value redeclare with same name.
// let: Cannot be used early. And the scope of LET is local. Global let cannot be used before declaration. Global LET works globally but not like VAR. can reassign but cant redecleare
// const: Cannot use without declaring it. you have to declare it before using it. It can work both ways locally and globally but you cant reassign it. Neither reassign nor redeclear

// Answer 7

// function login(email, password) {
//   if (isLoggedIn) {
//     console.log("Login successful");
//   } else {
//     console.log("Login failed");
//   }
//   var isLoggedIn = email === "admin@gmail.com" && password === "12345";
// }
// login("admin@gmail.com", "12345");

// Answer 8

// function createEmailTemplate(type, name, orderId) {
//     if (type === "welcome") {
//         return `
// Hello ${name},
// Welcome to our website!
// We are happy to have you with us.
// Thank you!
// `;
//     }
//     if (type === "order") {
//         return `
// Hello ${name},
// Your order has been confirmed.
// Your order ID is: ${orderId}
// Thank you for shopping with us!
// `;
//     }
//     return "Invalid email type";
// }
// console.log(createEmailTemplate("welcome", "Daniyal"));
// console.log(createEmailTemplate("order", "Sara", 242424));

// Answer 9

// Loop ke andar += se bari string banana performance issue kar sakta hai

// function createOrderEmail(customerName, orderId, totalPrice) {
//     return `
// Hello ${customerName},
// Your order has been confirmed.
// Order ID: ${orderId}
// Total Price: ${totalPrice}
// Thank you for shopping with us!
// `;
// }
// let orders = [
//     { name: "Farooq", orderId: 101, price: 2500 },
//     { name: "Ibrahim", orderId: 102, price: 3000 },
//     { name: "Ahmed", orderId: 103, price: 1500 }
// ];
// let allEmails = "";
// for (let i = 0; i < orders.length; i++) {
//     allEmails += createOrderEmail(
//         orders[i].name,
//         orders[i].orderId,
//         orders[i].price
//     );
// }
// console.log(allEmails);