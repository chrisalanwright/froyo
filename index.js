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

// As we iterate through the array of flavors,
// we check if the flavor already exists. If it does, we increase
// its value by 1. If it does not, we add it to the object
// with a value of 1. This way the object keeps track of the times each
// flavor appears in the array.

console.log("Flavors by count", flavorCounts);
