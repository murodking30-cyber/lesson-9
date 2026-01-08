// // 1-masala
// function closestSum(arr, R) {
//   let minDiff = Infinity;
//   let result = [];

//   for (let i = 0; i < arr.length - 1; i++) {
//     let sum = arr[i] + arr[i + 1];
//     let diff = Math.abs(R - sum);

//     if (diff < minDiff) {
//       minDiff = diff;
//       result = [arr[i], arr[i + 1]];
//     }
//   }
//   return result;
// }

// console.log(closestSum([21, 43, 11, 3, 45, 4, 32, 54], 35)); 

// 2-masala
// function addFirstEven(arr) {
// let firstEven=arr.find(n=> n % 2===0)
// return arr.map(n=> {
// if (n % 2===0) return n + firstEven
//     return n
// })
// }
// console.log(addFirstEven([1, 4, 5, 2, 33, 1, 8, 22]));

// 3-masala
// function addLastOdd(arr) {
//   let lastOdd = [...arr].reverse().find(n => n % 2 !== 0);

//   return arr
//     .filter(n => n % 2 !== 0)
//     .map(n => n + lastOdd);
// }

// console.log(addLastOdd([2, 55, 2, 21, 44, 3]));

// 4-masala
// function swapMinMax(arr) {
//   let min = Math.min(...arr);
//   let max = Math.max(...arr);

//   let minIndex = arr.indexOf(min);
//   let maxIndex = arr.indexOf(max);

//   [arr[minIndex], arr[maxIndex]] = [arr[maxIndex], arr[minIndex]];
//   return arr;
// }

// console.log(swapMinMax([23, 43, 12, 56, 64]));

// 5-masala
// function zeroBetween(arr) {
//   let minIndex = arr.indexOf(Math.min(...arr));
//   let maxIndex = arr.indexOf(Math.max(...arr));

//   let start = Math.min(minIndex, maxIndex);
//   let end = Math.max(minIndex, maxIndex);

//   for (let i = start + 1; i < end; i++) {
//     arr[i] = 0;
//   }
//   return arr;
// }

// console.log(zeroBetween([2, 54, 4, 11, 1, 34, 11]));

// 6-masala
// function reverseBetween(arr) {
//   let minIndex = arr.indexOf(Math.min(...arr));
//   let maxIndex = arr.indexOf(Math.max(...arr));

//   let start = Math.min(minIndex, maxIndex);
//   let end = Math.max(minIndex, maxIndex);

//   let middle = arr.slice(start + 1, end).reverse();
//   return [...arr.slice(0, start + 1), ...middle, ...arr.slice(end)];
// }

// console.log(reverseBetween([2, 54, 4, 11, 1, 34, 11]));

// 7-masala
// function removeNumber(arr, k) {
// arr.splice(k, 1)
// return arr
// }
// console.log(removeNumber([54, 23, 65, 12], 1));

// 8-masala
// function removeDublicate(arr) {
//   let res = [arr[0]];

//   for (let i = 1; i < arr.length; i++) {
//     if (arr[i] !== arr[i - 1]) {
//       res.push(arr[i]);
//     }
//   }
//   return res;
// }

// console.log(removeDublicate([12, 43, 23, 54, 12]));
// console.log(removeDublicate([12, 43, 43, 23, 23, 54, 12, 23]));

// 9-masala
// function threeElements(arr) {
//   let count = {};
//   arr.forEach(n => count[n] = (count[n] || 0) + 1);

//   return arr.filter(n => count[n] >= 3)
//             .filter((v, i, a) => a.indexOf(v) === i);
// }

// console.log(threeElements([12, 12, 44, 54, 44, 44, 2, 22, 2, 2]));

// 10-masala
// function arrayIndexSum(arr) {
//   let sum = 0;

//   arr.forEach((n, i) => {
//     if (n % 2 === 0) sum += i;
//   });
//   return sum;
// }

// console.log(arrayIndexSum([2, 43, 53, 23, 22, 53, 88, 10]));
