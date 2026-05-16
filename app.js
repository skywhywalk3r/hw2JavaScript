let celsius = 25;
let fahrenheit = (celsius * 9 / 5) + 32;
console.log("Фаренгейт:", fahrenheit);

let daysInMonth = 30;
let hoursInMonth = daysInMonth * 24;
let minutesInMonth = hoursInMonth * 60;
console.log(`У місяці ${ hoursInMonth } годин та ${ minutesInMonth } хвилин.`);

let health = 100;
let energy = 80;
health -= 20;
energy -= 15;
console.log("Здоров'я:", health, "Енергія:", energy);

let totalPrice = 500;
let discount = 0.1;
let discountedPrice = totalPrice * (1 - discount);
console.log("Ціна зі знижкою:", discountedPrice);

const floatNumber = 12.78;
const roundedDown = Math.floor(floatNumber);
console.log("Округлене до меншого:", roundedDown);

const floatString = "45.67";
const parsedFloat = parseFloat(floatString);
console.log("Десяткове число:", parsedFloat);

const intString = "123";
const parsedInt = parseInt(intString);
console.log("Ціле число:", parsedInt);

let number = 16;
let sqrtNumber = Math.sqrt(number);
console.log("Квадратний корінь:", sqrtNumber);

const integer = 42;
const stringNumber = "256";

const convertedInt = parseInt(stringNumber);
console.log("Перетворено в число:", convertedInt);

const convertedString = integer.toString();
console.log("Перетворено в рядок:", convertedString);