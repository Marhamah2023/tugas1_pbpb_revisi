"use strict";
const nim2 = "048853685";
const duaDigitTerakhir = parseInt(nim2.slice(-2));
const digitKetigaDariBelakang = parseInt(nim2[nim2.length - 3]);
const beda = digitKetigaDariBelakang + 1;
console.log("\n=== Deret Aritmatika ===");
let deret = [];
for (let i = 0; i < 10; i++) {
    deret.push(duaDigitTerakhir + i * beda);
}
console.log(deret.join(", "));
