const products = [
    { name: "Laptop", price: 50000 },
    { name: "Mobile", price: 20000 },
    { name: "Headphones", price: 2000 },
    { name: "Keyboard", price: 1500 }
];
console.clear();
console.log("All Products:");
products.forEach(product => {
    console.log(product.name + " - " + product.price);
});
function filterByMinPrice(minPrice) {
    const filtered = products.filter(product => product.price >= minPrice);
    console.log("\nFiltered Products:");
    filtered.forEach(product => {
        console.log(product.name + " - " + product.price);
    });
}
let userPrice = parseInt(prompt("Enter minimum price:"));
filterByMinPrice(userPrice);