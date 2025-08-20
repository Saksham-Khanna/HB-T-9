function getObjectKeys(obj) {
  return Object.keys(obj);
}

const car = {
  brand: "Toyota",
  model: "Corolla",
  year: 2022
};

console.log(getObjectKeys(car));
