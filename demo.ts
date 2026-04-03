function add(a: number, b: number): number {
    return a + b;
}

function subtract(a: number, b: number): number {
    return a - b;
}

console.log("Testing add function:");
console.log(`5 + 3 = ${add(5, 3)}`);
console.log(`10 + 20 = ${add(10, 20)}`);

console.log("\nTesting subtract function:");
console.log(`10 - 3 = ${subtract(10, 3)}`);
console.log(`20 - 5 = ${subtract(20, 5)}`);