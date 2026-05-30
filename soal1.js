"use strict";
const nim = "048853685";
const tinggi = parseInt(nim[nim.length - 1]);
console.log("=== Pola segitiga ===");
for (let i = 1; i <= tinggi; i++) {
    let baris = "";
    for (let j = 1; j <= i; j++) {
        baris += j + " ";
    }
    console.log(baris.trim());
}
