var a
var b
console.log(a);

var a = 10
var b = 7
console.log(a < b);

var a = 10
var b = 7
console.log(a > b);

var a = 4
var b = "const"
console.log(a*b);

var a = 6
var b = "number"
console.log(typeof(a));
console.log(typeof(b));

var num = 579;
var discound1 = 0.95;
var discound2 = 0.9;
var discound3 = 0.85;
if (num > 0 && num <= 100) {
  console.log(String(Math.round(num)), "$ -скидки нет");
} else if (num >= 100 && num <= 500) {
  console.log(String(Math.round(num*discound1)), "$ -скидка 5%");
} else if (num >= 500 && num <= 1000) {
  console.log(String(Math.round(num*discound2)), "$ -скидка 10%");
} else if (num >= 1000) {
  console.log(String(Math.round(num*discound3)), "$ -скидка 15%");
} else if (num < 0) {
  console.log("отрицательной суммы нет");
}
