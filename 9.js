function mergeObjects(obj1, obj2) {
  return Object.assign({}, obj1, obj2);
}

const objA = { name: "Aman", age: 20 };
const objB = { occupation: "Engineer", country: "India" };

console.log(mergeObjects(objA, objB));
