// Begin1. To`g`ri to`rtburchakning tomonlari a va b berilgan. Uning yuzasi va perimetri aniqlansin.
// S = a * b
// P = 2 * (a + b)
// let a = +prompt("a tomonni kiriting:");
// let b = +prompt("b tomonni kiriting:");

// let S = a * b;
// let P = 2 * (a + b);

// console.log("S =", S);
// console.log(" P =", P);

//============================================

// Begin2. Aylananing diametri d berilgan. Uning uzunligi va yuzasi aniqlansin.
// L = ПЂ * d
// ПЂ = 3.14
// r = d / 2;
// S = ПЂ * r^2
// let d = +prompt("Diametrni (d) kiriting:");
// const PI = 3.14;

// let r = d / 2;
// let L = PI * d;
// let S = PI * Math.pow(r, 2);

// console.log(" L =", L);
// console.log(" S =", S);

//============================================
// Begin3. Kubning yon tomoni a berilgan. Uning hajmini V va to`la sirti S aniqlansin.
// V = a^3
// S = 6 * a^2
// let a = +prompt("Kubning tomonini kiriting:");

// let V = Math.pow(a, 3);
// let S = 6 * Math.pow(a, 2);

// console.log(" V =", V);
// console.log(" S =", S);

//============================================
// Begin4. Paralelepepidning tomonlari a, b, c berilgan. Uning hajmi Vni va to'la sirti Sni aniqlansin.
// V = a * b * c
// S = 2 * (a * b + b * c + a * c)
// let a = +prompt("a tomonni kiriting:");
// let b = +prompt("b tomonni kiriting:");
// let c = +prompt("c tomonni kiriting:");

// let V = a * b * c;
// let S = 2 * (a * b + b * c + a * c);

// console.log(" V =", V);
// console.log(" S =", S);

//============================================
// Begin5. Ikkita son a va b berilgan. Ularning o`rta arifmetigi M aniqlansin.
// M = (a + b) / 2
// let a = +prompt("a sonini kiriting:");
// let b = +prompt("b sonini kiriting:");

// let M = (a + b) / 2;

// console.log(" M =", M);

//============================================
// Begin6. To`gri uchburchakning katetlari a va b berilgan. Uning gipotenuzasi c va perimetri P aniqlansin.
// c = a2+b2
// P = a + b + c
// let a = +prompt("a katetni kiriting:");
// let b = +prompt("b katetni kiriting:");

// let c = Math.sqrt(Math.pow(a, 2) + Math.pow(b, 2));
// let P = a + b + c;

// console.log(" c =", c);
// console.log(" P =", P);

//============================================
// Begin7. Umumiy markazga bo`lgan ikkita aylana radiusi berilgan. r1, r2. (r1 > r2). Ularning yuzalari S1 va S2, ularning ayirmasi S aniqlansin.
// S1 = ПЂ * r1
// S2 = ПЂ * r2
// S = ПЂ * (r1^2 в€’ r2^2).
// let r1 = +prompt("r1 ni kiriting:");
// let r2 = +prompt("r2 ni kiriting:");
// const PI = 3.14;

// let S1 = PI * Math.pow(r1, 2);
// let S2 = PI * Math.pow(r2, 2);
// let S = PI * (Math.pow(r1, 2) - Math.pow(r2, 2));

// console.log(S1, S2, S);

//============================================
// Begin8. Aylananing uzunligi L berilgan. Uning radiusi R va yuzasi S aniqlansin.
// L = 2 * ПЂ * R
// S = ПЂ * R^2
// ПЂ = 3.14
// let r1 = +prompt("r1 ni kiriting (r1 > r2):");
// let r2 = +prompt("r2 ni kiriting:");
// const PI = Math.PI;

// let S1 = PI * Math.pow(r1, 2);
// let S2 = PI * Math.pow(r2, 2);
// let S = PI * (Math.pow(r1, 2) - Math.pow(r2, 2));

// console.log("S1 =", S1.toFixed(2));
// console.log("S2 =", S2.toFixed(2));
// console.log("Ayirmasi S =", S.toFixed(2));

//============================================
// Begin9. Tekislikdagi berilgan ikki nuqta (x1, y1) va (x2, y2) orasidagi L masofa topilsin.
// L = (x1-x2)2 + (y1 - y2)2
// let x1 = +prompt("x1 ni kiriting:");
// let y1 = +prompt("y1 ni kiriting:");
// let x2 = +prompt("x2 ni kiriting:");
// let y2 = +prompt("y2 ni kiriting:");
// let L = Math.sqrt(Math.pow(x1 - x2, 2) + Math.pow(y1 - y2, 2));
// console.log("Ikki nuqta orasidagi masofa L =", L.toFixed(2));

//============================================
// Begin10. A, B va C sonlari berilgan. A ni qiymati B ga, B ni qiymati C ga va C ni qiymati A ga almashtirilsin. A, B va C ning yangi qiymatilari ekranga chiqarilsin.
// let A = +prompt("A sonini kiriting:");
// let B = +prompt("B sonini kiriting:");
// let C = +prompt("C sonini kiriting:");
// let temp = A;
// A = C;
// C = B;
// B = temp;
// alert(`\nA = ${A} \nB = ${B} \nC = ${C}`);
// console.log(` A=${A}, B=${B}, C=${C}`);

//============================================
// Begin11. x ning qiymati berilganda y funksiyaning qiymati aniqlansin.
// y = 4 * (x - 3)^6 - 7 * (x - 3)^3 + 2
// let x = +prompt("x qiymatini kiriting:");
// let diff = x - 3;
// let y = 4 * Math.pow(diff, 6) - 7 * Math.pow(diff, 3) + 2;
// console.log( "y =", y);

//============================================
// Begin12. A soni berilgan. A ning darajalarini aniqlovchi programma tuzilsin.
// A^3вЂљ A^6вЂљ A^9, A^15
// let A = +prompt("A sonini kiriting:");
// let a3 = Math.pow(A, 3);
// let a6 = Math.pow(a3, 2);
// let a9 = a6 * a3;
// let a15 = a9 * a6;
// console.log("A^3  =", a3);
// console.log("A^6  =", a6);
// console.log("A^9  =", a9);
// console.log("A^15 =", a15);

//============================================
// Begin13. Temperatura Tf (farengeyt) da berilgan. Temperatura qiymatini Tc (gradus selsiy) ga o`tkazuvchi programma tuzilsin.
// Tc = (Tf - 32) * 5/9
// let Tf = +prompt("Farengeyt (Tf) darajasini kiriting:");
// let Tc = (Tf - 32) * 5 / 9;
// console.log(Tf + "°F = " + Tc.toFixed(1) + "°C");

//============================================
// Begin14. X kg shokolad A so`m turadi va Y kg konfet B so`m turadi. 1 kg shokolad 1 kg konfetdan qancha qimmat turishini aniqlovchi programma tuzilsin
// let X = +prompt("Necha kg shokolad olindi? (X)");
// let A = +prompt("Shokoladlar jami necha pul? (A)");
// let Y = +prompt("Necha kg konfet olindi? (Y)");
// let B = +prompt("Konfetlar jami necha pul? (B)");
// let birKgShokolad = A / X;
// let birKgKonfet = B / Y;
// let farqi = birKgShokolad - birKgKonfet;
// console.log("1 kg shokolad narxi: " + birKgShokolad + " so'm");
// console.log("1 kg konfet narxi: " + birKgKonfet + " so'm");
// console.log("Shokolad konfetdan " + farqi + " so'm qimmat.");

//============================================

// Begin15. Abdulaziz X kg olmani A soвЂ™mdan, Y kg olmani B soвЂ™mdan sotib oldi. Abdulaziz jami qancha savdo qilgan?
// let X = +prompt("Birinchi olma necha kg?");
// let A = +prompt("Uning narxi necha pul?");
// let Y = +prompt("Ikkinchi olma necha kg?");
// let B = +prompt("Uning narxi necha pul?");

// let jami = X * A + Y * B;

// console.log("Abdulaziz jami " + jami + " so'm savdo qildi.");
