function itemList() {
  const products = [
    {
      name: "Laptop",
      price: 499,
      color: "white",
    },
    {
      name: "Smartphones",
      price: 899,
      color: "black",
    },
    {
      name: "Headphones",
      prices: 50,
      color: "white",
    },
    {
      name: "Keyboard",
      price: 210,
      color: "blue",
    },
  ];
}
console.log("It's black friday!");
// const discount;
// console.log(`So, everyone will get ${discount} on every things.`);
function blackFridayDiscount(discount) {
  const productItem = itemList();
  return [
    productItem[0].price * discount,
    productItem[1].price * discount,
    productItem[2].price * discount,
    productItem[3].price * discount,
  ];
}


const productItem = itemList();
productItem.forEach((product) => {
  productItem.product = productItem.product * 0.5
});
console.log(productItem);

const getDiscount = blackFridayDiscount(0.5);
console.log(getDiscount);
// console.log(productItem[0].name);

console.log("-");

