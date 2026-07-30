/*
Create an object named laptop.

Properties:
    • brand
    • model
    • ram
    • storage
    • isSSD

Print every property using both:
    • dot notation
    • bracket notation
*/

const laptop = {
  brand: "HP",
  model: "U",
  ram: "8GB",
  storage: "512GB",
  isSSD: true,
  getSpecification: getSpecifications,
};

// dot notation
console.log(laptop.brand);

// bracket notation
console.log(laptop["model"]);

// ram: "8GB" to "16GB"
laptop.ram = "16GB";
console.log(laptop.ram);

// delete laptop["storage"];
delete laptop.storage;
console.log(laptop);

// Objects are accessed by property names,
// not numeric indexes.
// console.log(laptop[2]);

function getSpecifications() {
  return [
    this.brand,
    this.model,
    this.ram,
    // this.storage
  ];
}
console.log(laptop.getSpecifications);
