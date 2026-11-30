/*
  Write a function `findLargestElement` that takes an array of numbers and returns the largest element.
  Example:
  - Input: [3, 7, 2, 9, 1]
  - Output: 9
*/

function findLargestElement(numbers) {
  let largest = Number.NEGATIVE_INFINITY;
  for (let n of numbers) {
    if (n > largest) {
      largest = n;
    }
  }
  return largest;
}
console.log(findLargestElement([3, 7, 2, 9, 1]));
