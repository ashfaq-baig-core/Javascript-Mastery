// Store product information
const productName = "Wireless Headphones";
const price = 2999;
const discountPercentage = 20;
let availableStock = 15;
const customerRating = 4.5;
const deliveryAvailable = true;
const category = "Electronics";

// Calculate product pricing ((price * discountPercentage)/100)
const getDiscountAmount = (price, discoutPercentage) => {
    return (price * discoutPercentage)/100;
};

// Calculate final selling price (price - discountAmount)
const getSellingPrice = (price, discountAmount) => {
    return price - discountAmount;
};

// Total inventory value (selling price * available stock)
const getInventoryValue = (sellingPrice, availableStock) => {
    return (sellingPrice * availableStock);
}

// get those calculated values
let discountAmount = getDiscountAmount(price, discoutPercentage);
let sellingPrice = getSellingPrice(price, discountAmount);
let inventoryValue = getInventoryValue(sellingPrice, availableStock);

console.log("===== PRODUCT DETAILS =====");

console.log(`Product: ${productName}
Category: ${category}
Original Price: ${price}
Discount: ${discoutPercentage}%
Discount Amount: ${discountAmount}
Final Price: ${sellingPrice}
Available Stocks: ${availableStock}
Customer Rating: ${customerRating}
Delivery Available: ${deliveryAvailable}
Total Inventory Value: ${inventoryValue}`);

console.log("==============================");

let purchasedQuantity = "3";
let numPurchasedQuantity = Number(purchasedQuantity);

const getBill = (sellingPrice, numPurchasedQuantity) => {
    return (sellingPrice * numPurchasedQuantity);
}

let bill = getBill(sellingPrice, numPurchasedQuantity);

availableStock -= numPurchasedQuantity;

let remainingInventoryValue = getInventoryValue(sellingPrice, availableStock);

console.log("=== PURCHASE DETAILS ===");
console.log(`Purchased Quantity: ${numPurchasedQuantity}
    Total Bill: ${bill.toFixed(2)}
    Remaining Stock: ${availableStock}
    Remaining Inventory Value: ${remainingInventoryValue}`);

