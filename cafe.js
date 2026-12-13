// This will be the file for the Corner Cafe.
console.log("Corner Cafe is open.");

// Variables for the cafe
const cafeName = "Corner Cafe";
const costumer = "Nino";
let drink = "Latte";
let cupCount = 1;
let totalPrice = 6;
let isPaid = false;

console.log("Costumer: " + costumer);
console.log("Order: " + cupCount + " X " + drink);
console.log("Total: " + totalPrice + " GEL");
console.log("Paid: " + isPaid);

console.log(typeof costumer);
console.log(typeof cupCount);
console.log(typeof isPaid);

console.log(`Costumer: ${costumer}`);
console.log(`Order: ${cupCount} X ${drink}`);
console.log(`Total: ${totalPrice} GEL`);
console.log(`Paid: ${isPaid}`);

// Updating the order
cupCount = cupCount +1;
totalPrice = totalPrice + 6;
isPaid = true;

console.log(`
--- After changes ---
Order: ${cupCount} X ${drink}
Total: ${totalPrice} GEL
Paid:  ${isPaid}
---------------------`);

console.log('=====================');
console.log(`      Corner Cafe     `);
console.log('=====================');
console.log(`Costumer: ${costumer}`);
console.log(`Order: ${cupCount} X ${drink}`);
console.log(`Total: ${totalPrice} GEL`);
console.log(`Paid:  ${isPaid}`);
console.log('=====================');
console.log(`  Thank you, ${costumer}!`);