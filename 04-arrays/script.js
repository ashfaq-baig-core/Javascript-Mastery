let cart = ["Laptop", "Mouse", "Keyboard"]

console.log("===== SHOPPING CART MANAGEMENT SYSTEM =====");
console.log(`Initial Cart: ${cart.join(", ")}`);

cart.push("Headphones");
console.log(`Added Product: ${cart[cart.length-1]}`);

cart.unshift("Monitor");
console.log(`Added Product: ${cart[0]}`);

console.log(`Removed Product: ${cart.pop()}`);

console.log(`Removed Product: ${cart.shift()}`);

if (cart.includes("Mouse")) {
    console.log(`Mouse Available: Yes`);
} else {
    console.log("Mouse Available: No");
}

let keyboardIndex = cart.indexOf("Keyboard")

if (keyboardIndex !== -1) {
    const removedProduct = cart.splice(keyboardIndex, 1);
    console.log(`Removed ${removedProduct} from cart`);
} else {
    console.log("Product not found");
    
}

console.log(`Replaced ${cart[cart.indexOf("Mouse")]} with Gaming Mouse`);
cart.splice(cart.indexOf("Mouse"), 1, "Gaming Mouse");

cart.splice(cart.indexOf("Laptop")+1, 0, "USB Cable");
console.log(`Added ${cart[cart.indexOf("USB Cable")]}`);

console.log(cart.join(", "));

console.log("===== FINAL SHOPPING CART =====");
for (let i = 0; i < cart.length; i++) {
    console.log(`${i+1}. ${cart[i]}`);
}

console.log(`Total Products: ${cart.length}`);

// =======================================================================================================================

const marks = [78, 92, 35, 88, 45, 96, 29, 67];

console.log("===== STUDENT MARKS ANALYTICS =====\n");

marks.forEach((mark, index) => {
    console.log(`Student ${index + 1}: ${mark}`);
});

const bonusMarks = marks.map(mark => (mark + 5 > 100 ? 100 : mark + 5));

const passingMarks = marks.filter(mark => mark >= 40);
const failingMarks = marks.filter(mark => mark < 40);
const topScorers = marks.filter(mark => mark >= 90);

const totalMarks = marks.reduce((sum, mark) => sum + mark, 0);
const averageMarks = (totalMarks / marks.length).toFixed(2);
const highestMarks = marks.reduce((max, mark) => (mark > max ? mark : max), marks[0]);
const lowestMarks = marks.reduce((min, mark) => (mark < min ? mark : min), marks[0]);
const passPercentage = ((passingMarks.length / marks.length) * 100).toFixed(2);

console.log(`
Original Marks: ${marks.join(", ")}
Bonus Marks: ${bonusMarks.join(", ")}

Passing Marks: ${passingMarks.join(", ")}
Failing Marks: ${failingMarks.join(", ")}
Top Scorers: ${topScorers.join(", ")}

Total Marks: ${totalMarks}
Average Marks: ${averageMarks}
Highest Marks: ${highestMarks}
Lowest Marks: ${lowestMarks}
Passed Students: ${passingMarks.length}
Failed Students: ${failingMarks.length}
Pass Percentage: ${passPercentage}%`);

// ===================================================================================================================

const catalogue = [
    { id: 101, name: "Laptop", price: 55000, stock: 5 },
    { id: 102, name: "Mouse", price: 799, stock: 15 },
    { id: 103, name: "Keyboard", price: 1499, stock: 0 },
    { id: 104, name: "Monitor", price: 12000, stock: 3 },
    { id: 105, name: "Headphones", price: 1999, stock: 8 }
];

console.log(catalogue.find((item) => item.id === 103));

console.log(catalogue.findIndex((item) => item.name === "Monitor"));

console.log(catalogue.some((item) => item.stock === 0));

console.log(catalogue.every((item) => item.stock > 0));

console.log(catalogue.every((item) => item.price > 0));

console.log(catalogue.some((item) => item.price < 1000));

console.log(catalogue.find((item) => item.price > 10000));

console.log(catalogue.find((item) => item.id === 999) ?? "Item  not found");

// ==========================================================================

const scores = [450, 120, 980, 75, 650, 320, 890, 540];

const ascending = [...scores].sort((a, b) => a-b);
const descending = [...scores].sort((a, b) => b-a);
const reversed = [...scores].reverse();

console.log("Ascending:", ascending);
console.log("Descending:", descending);
console.log("Reversed:", reversed);

console.log(`Top 3 Scores: ${descending.slice(0, 3)}`);
console.log(`Bottom 3 Scores: ${ascending.slice(0, 3)}`);
console.log(`Second Highest Score: ${descending[1]}`);

console.log(`Scores between 300 and 700 ${descending.filter(score => score >= 300 && score <= 700)}`);

console.log("==== FINAL LEADERBOARD ====");
descending.forEach((score, index) => {
    console.log(`Rank ${index + 1}: ${score}`);
});

console.log(`Original Scores: ${scores}`);

// ======================================================================

const inventory = [
    { id: 101, name: "Laptop", price: 55000, stock: 5 },
    { id: 102, name: "Mouse", price: 799, stock: 15 },
    { id: 103, name: "Keyboard", price: 1499, stock: 0 },
    { id: 104, name: "Monitor", price: 12000, stock: 3 },
    { id: 105, name: "Headphones", price: 1999, stock: 8 },
    { id: 106, name: "USB Cable", price: 299, stock: 25 }
];

inventory.forEach(({ name }) => console.log(name));  // inventory.forEach(item => console.log(item.name));

const inStockProducts = inventory.filter(item => item.stock > 0);
console.log(inStockProducts);

const outOfStockProducts = inventory.filter(item => item.stock === 0);
console.log(outOfStockProducts);

const lowStockProducts = inventory.filter(item => item.stock >= 1 && item.stock <= 5);
console.log(lowStockProducts);

const totalUnits = inventory.reduce((sum, item) => sum + item.stock, 0);
console.log(totalUnits);

const totalInventoryValue = inventory.reduce((sum, item) => sum + (item.price * item.stock), 0);
console.log(totalInventoryValue);

const mostExpensiveProduct = inventory.reduce((max, item) => (item.price > max.price ? item : max), inventory[0]);
console.log(mostExpensiveProduct);

const sortedByPrice = [...inventory].sort((a, b) => a.price - b.price);
console.log(sortedByPrice);

const threeCheapestProducts = sortedByPrice.slice(0, 3);
console.log(threeCheapestProducts);

const discountedInventory = inventory.map(item => ({
    ...item, 
    price: Number((item.price * 0.9).toFixed(2))
}));
console.log(discountedInventory);

const needRestock = inventory.some(item => item.stock < 5);
console.log(needRestock);

console.log(inventory);
