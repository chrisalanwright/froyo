let flavorInput = prompt(
  "Enter desired froyo flavors separated by commas.",
  "vanilla,vanilla,vanilla,strawberry,coffee,coffee"
);

let flavors = flavorInput.split(",");
let flavorCounts = {};
// This creates an empty object to store the counts of each flavor.
console.log("Froyo Flavors", flavors);

for (let flavor of flavors) {
  if (flavorCounts[flavor]) {
    flavorCounts[flavor] += 1;
  } else {
    flavorCounts[flavor] = 1;
  }
}

console.log("Flavor by count", flavorCounts);
