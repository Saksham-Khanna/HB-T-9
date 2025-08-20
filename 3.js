function modifyArray(arr) {
  arr.push("New Element");
  arr.pop();
  return arr;
}

let numbers = [1, 2, 3, 4, 5, 6];
console.log(modifyArray(numbers));
