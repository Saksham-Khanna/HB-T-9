const numbers = [1, 2, 3, 4, 5];

function getSum(arr) {
  return arr.reduce((acc, num) => acc + num, 0);
}

console.log(getSum(numbers));
