// let uName = '  mohammad ashfaq baig  ';
// uName = uName.trim();
// uName = uName.toLowerCase();

// let userName = '@';
// for (const char of uName) {
//     if (char === ' ') {
//         continue
//     }

//     userName += char;
// }

// let length = userName.length-1;
// userName += (length);

// console.log("=== USERNAME GENERATOR ===");

// console.log(`Name: ${uName}
//     User Name: ${userName}
//     Username Length: ${userName.length}`);


// const password = "Ashfaq@123";
// let upperLetter = 0, lowerLetter = 0, digit = 0, specialCharacter = 0;

// let strength;

// for (const char of password){
//     if (char >= 'A' && char <= 'Z'){
//         upperLetter++;
//     } else if (char >= 'a' && char <= 'z') {
//         lowerLetter++;
//     } else if (char >= '0' && char <= '9') {
//         digit++;
//     } else if (char.trim() !== "") {
//         specialCharacter++;
//     }
// }

// if (password.length >= 8 && upperLetter > 0 && lowerLetter > 0 && digit > 0 && specialCharacter > 0) {
//     strength = "Strong";
// } else if(password.length >= 6 && (upperLetter > 0 || lowerLetter > 0) && digit > 0) {
//     strength = "Medium";
// } else {
//     strength = "Weak";
// }

// console.log("=== PASSWORD STRENGTH CHECKER ===");
// console.log(`Password Length: ${password.length}
//     Uppercase Letters: ${upperLetter}
//     Lowercase Letters: ${lowerLetter}
//     Digits: ${digit}
//     Special Characters: ${specialCharacter}
//     Password Strength: ${strength}`);


// const products = [
//     "Wireless Headphones", 
//     "Gaming Mouse", 
//     "Mechanical Keyboard", 
//     "USB Cable", 
//     "Bluetooth Speaker",
//     "Wireless Mouse"
// ];

// const searchQuery = "     ";
// const searchingQuery = searchQuery.trim().toLowerCase();

// let idx = 0;
// let checks = 0;
// let productStatus = "Not Found";
// let matchingProduct = "None";

// if (searchingQuery === "") {
//     productStatus = "Invalid search query";
// } else {
//     while (idx < products.length) {
//         checks++;
//         if (products[idx].toLowerCase().includes(searchingQuery)) {
//             productStatus = "Found";
//             matchingProduct = products[idx];
//             break;
//         }
//         idx++;
//     }
// }

// result();

// function result() {
// console.log(`=== PRODUCT SEARCH SYSTEM ===
//     Search Query: ${searchingQuery}
//     Search Status: ${productStatus}
//     Matching Product: ${matchingProduct}
//     Products Checked: ${checks}`);
// }

// // =======================================================================

// const text = "JavaScript is fun. I love coding!";
// const totalCharCount = text.length;
// let onlyCharCount = 0;
// let upperLetters = 0;
// let lowerLetters = 0;
// let vowels = 0;
// let consonants = 0;
// let digits = 0;
// let spaces = 0;
// let specialCharacters = 0;
// let totalWords = 0;

// const vowelList = "aeiou";

// let inWord = false;
// for (let i = 0; i < totalCharCount; i++) {
//     let char = text[i];

//     if (char.trim() !== "") {
//         if (!inWord) {
//             totalWords++;
//             inWord = true;
//         }
//     } else {
//         inWord = false;
//     }

//     if (char.trim() !== "") {
//         onlyCharCount++;
//     }

//     if (char >= "A" && char <= "Z") {
//         upperLetters++;
//         if (vowelList.includes(char.toLowerCase())) {
//             vowels++;
//         } else {
//             consonants++;
//         }
//     } else if (char >= "a" && char <= "z") {
//         lowerLetters++;
//         if (vowelList.includes(char)) {
//             vowels++;
//         } else {
//             consonants++;
//         }
//     } else if (char >= "0" && char <= "9") {
//         digits++;
//     } else if (char.trim() === "") {
//         spaces++;
//     } else {
//         specialCharacters++;
//     }
// }


// const textPreview = text.length > 10 ? text.slice(0, 10) + "..." : text;

// console.log("=== TEXT ANALYSIS SYSTEM ===");
// console.log("Total Characters Count:", totalCharCount);
// console.log("Only Characters Count (excluding spaces):", onlyCharCount);
// console.log("Upper Case Letters:", upperLetters);
// console.log("Lower Case Letters:", lowerLetters);
// console.log("Vowels Count:", vowels);
// console.log("Consonants Count:", consonants);
// console.log("Digits Count:", digits);
// console.log("Spaces Count:", spaces);
// console.log("Special Characters Count:", specialCharacters);
// console.log("Total Words Count:", totalWords);
// console.log("Text Preview:", textPreview);

// ============================================================

const productNames = ["Headphones", "Mouse", "Keyboard"];
const prices = [1500, 500, 1200];
const quantities = [2, 3, 1];

let grandTotal = 0;
let totalItems = 0;
let i = 0;

console.log("=".repeat(40));
console.log(" ".repeat(14) + "SHOPPING CART");
console.log("=".repeat(40));

console.log("Product" + " ".repeat(5) + "Qty" + " ".repeat(3) + " ".repeat(5) + "Price" + " ".repeat(7) + "Total");
console.log("-".repeat(40));

do {
    const itemTotal = prices[i] * quantities[i];

    grandTotal += itemTotal;
    totalItems += quantities[i];

    console.log(productNames[i].padEnd(13) + String(quantities[i]).padEnd(11) + String(prices[i]).padEnd(12) + itemTotal);

    i++;
    
} while (i < productNames.length)

console.log("-".repeat(40));
console.log("Total Items: ", totalItems);
console.log("Grand Total: ₹", grandTotal.toFixed(2));
console.log("=".repeat(40));

console.log("=== Quantity Summary ===");
for (let i = 0; i < productNames.length; i++) {
    let stars = "";

    for (let j = 0; j < quantities[i]; j++) {
        stars += "*";
    }

    console.log(productNames[i].padEnd(11) + ": " + stars);
}