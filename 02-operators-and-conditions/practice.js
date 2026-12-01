const productName = "Wireless Headphones";
const price = 2999;
const discountPercentage = 20;
let availableStock = 15;
const customerRating = 4.5;
const deliveryAvailable = true;
const category = "Electronics";

const getDiscountAmount = (price, discountPercentage) => {
    return (price * discountPercentage)/100;
};

const getSellingPrice = (price, discountAmount) => {
    return price - discountAmount;
};

const getInventoryValue = (sellingPrice, availableStock) => {
    return (sellingPrice * availableStock);
}

const getBill = (sellingPrice, numPurchasedQuantity) => {
    return (sellingPrice * numPurchasedQuantity);
}

const discountAmount = getDiscountAmount(price, discountPercentage);
const sellingPrice = getSellingPrice(price, discountAmount);
const inventoryValue = getInventoryValue(sellingPrice, availableStock);

const purchasedQuantity = "3";
const numPurchasedQuantity = Number(purchasedQuantity);


console.log("=== PRODUCT DETAILS ===");

console.log(`Product: ${productName}
Category: ${category}
Original Price: ${price}
Discount: ${discountPercentage}%
Discount Amount: ${discountAmount}
Final Price: ${sellingPrice}
Available Stocks: ${availableStock}
Customer Rating: ${customerRating}
Delivery Available: ${deliveryAvailable}
Total Inventory Value: ${inventoryValue}`);

console.log("==============================");

// Short-circuit evaluation
if (Number.isInteger(numPurchasedQuantity) && numPurchasedQuantity > 0 && numPurchasedQuantity <= availableStock && deliveryAvailable) {
    let addDiscount = 0;

    // Descending conditions
    if (numPurchasedQuantity >= 10) {
        addDiscount = 15;   
    } else if (numPurchasedQuantity >= 6) {
        addDiscount = 10;     
    } else if (numPurchasedQuantity >= 3) {
        addDiscount = 5;     
    }
    
    // Don't Repeat Yourself (DRY Principle)    
    const subTotal = getBill(sellingPrice, numPurchasedQuantity);
    const extraDiscountAmount = getDiscountAmount(subTotal, addDiscount);
    const amountAfterDiscount = subTotal - extraDiscountAmount;
    const deliveryCharge = amountAfterDiscount < 1000 ? 99 : 0;

    const total = amountAfterDiscount + deliveryCharge;
    
    availableStock -= numPurchasedQuantity;

    let stockStatus;
    if (availableStock === 0) {
        stockStatus = "Out of stock";
    } else if (availableStock <= 5) {
        stockStatus = "Low stock";
    } else {
        stockStatus = "In stock"
    }

    remainingInventoryValue = getInventoryValue(sellingPrice, availableStock);

    console.log("========== CHECKOUT DETAILS ==========");

    console.log(`Purchase Status: Successful
    Purchased Quantity: ${numPurchasedQuantity}
    Selling Price: ₹${sellingPrice.toFixed(2)}
    Subtotal: ₹${subTotal.toFixed(2)}
    Additional Discount: ${addDiscount}%
    Discount Amount: ₹${extraDiscountAmount.toFixed(2)}
    Amount After Discount: ₹${amountAfterDiscount.toFixed(2)}
    Delivery Charge: ₹${deliveryCharge.toFixed(2)}
    Final Bill: ₹${total.toFixed(2)}
    Remaining Stock: ${availableStock}
    Stock Status: ${stockStatus}
    Remaining Inventory Value: ₹${remainingInventoryValue.toFixed(2)}`);

    console.log("======================================");
} else {
    if (Number.isNaN(numPurchasedQuantity)) {
        console.log("Invalid Number");
    } else if (!Number.isInteger(numPurchasedQuantity) || numPurchasedQuantity <= 0) {
        console.log("Invalid Quantity");
    } else if (numPurchasedQuantity > availableStock) {
        console.log("Insufficient stock");
    } else if (!deliveryAvailable) {
        console.log("Delivery Unavailable");
    }
}