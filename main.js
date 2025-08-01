// 1 vazifa

// let n = +prompt("1 dan 26 gacha bo'lgan sonni kiriting:");

// if (n >= 1 && n <= 26) {
//     let result = "";
//     for (let i = 0; i < n; i++) {
//         result += String.fromCharCode(65 + i) + " ";
//     }
//     console.log(result.trim());
// } else {
//     console.log("Xatolik: n 1 dan 26 gacha bo'lishi kerak.");
// }


// 2 vazifa 

// let belgi = prompt("Bir dona belgi kiriting:");

// if (belgi.length === 1) {
//     let code = belgi.charCodeAt(0);

//     if (code >= 48 && code <= 57) {
//         console.log("digit");  
//     } else if ((code >= 65 && code <= 90) || (code >= 97 && code <= 122)) {
//         console.log("lotin");  
//     } else {
//         console.log(0);        
//     }
// } else {
//     console.log("Faqat bitta belgi kiriting.");
// }


// 3 vazifa 

// let satr = prompt("Satr kiriting:");

// if (satr.length >= 1) {
//     let birinchiKod = satr.charCodeAt(0);
//     let oxirgiKod = satr.charCodeAt(satr.length - 1);

//     console.log("Birinchi belgi: " + birinchiKod);
//     console.log("Oxirgi belgi: " + oxirgiKod);
// } else {
//     console.log("Satr bo'sh bo'lishi mumkin emas.");
// }

// 4 vazifa 

// let n = +prompt("Natural sonni kiriting:");
// let belgi = prompt("Bitta belgi kiriting:");

// if (n > 0 && belgi.length === 1) {
//     let natija = belgi.repeat(n);
//     console.log(natija);
// } else {
//     console.log("Xatolik: n > 0 bo'lishi va faqat bitta belgi kiritilishi kerak.");
// }


// 5 vazifa 

// let satr = prompt("Satr kiriting:");

// let teskari = satr.split('').reverse().join('');

// console.log("Teskari satr: " + teskari);


// 6 vazifa 

// function getStringStars(satr, N) {
//     if (N < 0) return "Xatolik: N manfiy bo'lishi mumkin emas.";

//     let yulduzlar = "*".repeat(N);
//     let natija = "";

//     for (let i = 0; i < satr.length; i++) {
//         natija += satr[i];
//         if (i !== satr.length - 1) {
//             natija += yulduzlar;
//         }
//     }

//     return natija;
// }


// 7 vazifa 


// let satr = prompt("Satr kiriting:");
// let count = 0;

// for (let belgi of satr) {
//     if (!isNaN(belgi) && belgi !== ' ') {
//         count++;
//     }
// }

// console.log("Raqamlar soni: " + count);


//  8 vazifa 

// let satr = prompt("Satr kiriting:");
// let count = 0;

// for (let belgi of satr) {
//     let code = belgi.charCodeAt(0);

//     if ((code >= 97 && code <= 122) || (code >= 1072 && code <= 1103)) {
//         count++;
//     }
// }

// console.log("Kichik lotin va kirill harflari soni: " + count);


// 9 vazifa

// let satr = prompt("Satr kiriting:");
// let natija = "";

// for (let belgi of satr) {
//     let code = belgi.charCodeAt(0);

//     if (code >= 65 && code <= 90) {
        
//         natija += String.fromCharCode(code + 32);
//     } else {
//         natija += belgi;
//     }
// }

// console.log("Natija: " + natija);


// 10 vazifa 

// let satr = prompt("Satr kiriting:");
// let natija = "";

// for (let belgi of satr) {
//     let code = belgi.charCodeAt(0);

//     if ((code >= 65 && code <= 90) || (code >= 1040 && code <= 1071)) {
//         natija += belgi.toLowerCase();
//     }

//     else if ((code >= 97 && code <= 122) || (code >= 1072 && code <= 1103)) {
//         natija += belgi.toUpperCase();
//     }
    
//     else {
//         natija += belgi;
//     }
// }

// console.log("Natija: " + natija);


// 11 vazifa 


// let satr = prompt("Satr kiriting:");

// if (!isNaN(satr)) {
//     if (satr.includes(".")) {
//         console.log(2);  
//     } else {
//         console.log(1); 
//     }
// } else {
//     console.log(0);      
// }


// 12 vazifa 

// function getInverseNumber(n) {
//     let str = n.toString();          
//     let reversed = str.split('').reverse().join(''); 
//     return parseInt(reversed);      
// }



// 13 vazifa 

// let ifoda = prompt('Ifodani kiriting (masalan: "7 + 3 - 2"):');

// let elementlar = ifoda.split(' ').filter(e => e !== "");

// let natija = parseInt(elementlar[0]); 

// for (let i = 1; i < elementlar.length; i += 2) {
//     let amal = elementlar[i];        
//     let son = parseInt(elementlar[i + 1]);

//     if (amal === '+') {
//         natija += son;
//     } else if (amal === '-') {
//         natija -= son;
//     } else {
//         console.log("Xatolik: noto‘g‘ri amal.");
//         break;
//     }
// }

// console.log("Natija:", natija);


// 14 vazufa 

// let N1 = +prompt("N1 ni kiriting:");
// let S1 = prompt("S1 satrini kiriting:");
// let N2 = +prompt("N2 ni kiriting:");
// let S2 = prompt("S2 satrini kiriting:");

// let qism1 = S1.substring(0, N1);

// let qism2 = S2.substring(S2.length - N2);

// let yangiSatr = qism1 + qism2;

// console.log("Natija:", yangiSatr);


// 15 vazifa 


// let C = prompt("Qaysi belgini 2 marta qilish kerak?");
// let S = prompt("Satrni kiriting:");
// let natija = "";

// for (let belgi of S) {
//     if (belgi === C) {
//         natija += C + C; 
//     } else {
//         natija += belgi;
//     }
// }

// console.log("Natija:", natija);


// 16 vazifa 


// let C = prompt("Belgini kiriting (C):");
// let S1 = prompt("Asosiy satrni kiriting (S1):");
// let S2 = prompt("Qo‘shiladigan satrni kiriting (S2):");

// let natija = "";

// for (let belgi of S1) {
//     if (belgi === C) {
//         natija += S2 + belgi;  
//     } else {
//         natija += belgi;
//     }
// }

// console.log("Natija:", natija);


// 17 vazifa

// let S1 = prompt("S1 satrini kiriting:");
// let S2 = prompt("S2 satrini kiriting:");

// let count = 0;
// let index = 0;

// while ((index = S1.indexOf(S2, index)) !== -1) {
//     count++;
//     index += S2.length; 
// }

// console.log("S2 satri S1 ichida " + count + " marta uchradi.");


// 18 vazifa 

// let S1 = prompt("S1 satrini kiriting:");
// let S2 = prompt("S2 satrini kiriting:");

// let index = S1.indexOf(S2);

// if (index !== -1) {
    
//     let natija = S1.slice(0, index) + S1.slice(index + S2.length);
//     console.log("Natija:", natija);
// } else {
//     console.log("Natija:", S1); 
// }


// 19 vazifa 

// let S1 = prompt("S1 satrini kiriting:");
// let S2 = prompt("S2 satrini kiriting:");

// if (S1.includes(S2)) {
//     let natija = S1.split(S2).join("");
//     console.log("Natija:", natija);
// } else {
//     console.log("Natija:", S1);
// }


// 20 vazifa 

// let S1 = prompt("S1 satrini kiriting:");
// let S2 = prompt("Qaysi satrni almashtirmoqchisiz? (S2)");
// let S3 = prompt("Nima bilan almashtirmoqchisiz? (S3)");

// if (S1.includes(S2)) {
//     let natija = S1.replace(S2, S3);
//     console.log("Natija:", natija);
// } else {
//     console.log("S2 satri S1 ichida topilmadi. Natija:", S1);
// }










