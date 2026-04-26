// var a
// var b
// console.log(a);

// var a = 10
// var b = 7
// console.log(a < b);

// var a = 10
// var b = 7
// console.log(a > b);

// var a = 4
// var b = "const"
// console.log(a*b);

// var a = 6
// var b = "number"
// console.log(typeof(a));
// console.log(typeof(b));

// var num = 579;
// var discound1 = 0.95;
// var discound2 = 0.9;
// var discound3 = 0.85;
// if (num > 0 && num <= 100) {
//   console.log(String(Math.round(num)), "$ -скидки нет");
// } else if (num >= 100 && num <= 500) {
//   console.log(String(Math.round(num*discound1)), "$ -скидка 5%");
// } else if (num >= 500 && num <= 1000) {
//   console.log(String(Math.round(num*discound2)), "$ -скидка 10%");
// } else if (num >= 1000) {
//   console.log(String(Math.round(num*discound3)), "$ -скидка 15%");
// } else if (num < 0) {
//   console.log("отрицательной суммы нет");
// }

const orders = [
  {
    id: 1,

    customer: "Jhon",

    items: [
      { name: "Ноутбук", price: 50000, quantity: 1 },

      { name: "Мышь", price: 1500, quantity: 2 },
    ],
  },

  {
    id: 2,

    customer: "Alan",

    items: [
      { name: "Телефон", price: 30000, quantity: 1 },

      { name: "Чехол", price: 1000, quantity: 3 },
    ],
  },

  {
    id: 3,

    customer: "Jane",

    items: [
      { name: "Клавиатура", price: 2500, quantity: 1 },

      { name: "Монитор", price: 12000, quantity: 1 },
    ],
  },
];


var marketSum = 0
for (var i = 0; i < orders.length; i++) {
  var order = orders[i];
  var sum = 0
  console.log(order);
  for (var j = 0; j < order.items.length; j++) {
    var product = order.items[j];
    console.log(product);

    var price = product.price * product.quantity

    sum = sum + price 
  }
  marketSum = marketSum + sum
  console.log('Сумма заказа ',order.customer,sum);
  
}

console.log('Обща сумма',marketSum);

