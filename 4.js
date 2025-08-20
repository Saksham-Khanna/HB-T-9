const numbers = [1, 2, 3, 4, 5];

function getSquares(arr) {
  return arr.map(num => num * num);
}

console.log(getSquares(numbers));
