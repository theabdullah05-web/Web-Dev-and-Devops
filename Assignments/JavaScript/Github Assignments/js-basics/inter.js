// //1
// let sumTrans = [
//   { user: "A", amount: 100 },
//   { user: "B", amount: 200 },
//   { user: "A", amount: 50 },
// ];
// let groupedTransObj = Object.groupBy(sumTrans, (el) => {
//   return el.user;
// });
// let groupedTransArr = Object.entries(groupedTransObj);
// let groupedSumObj = {};

// for (let [key, value] of groupedTransArr) {
//   groupedSumObj[key] = value.reduce((acc, curr) => {
//     return acc + curr.amount;
//   }, 0);
// }
// console.log(groupedSumObj);

// // 2
// let apiRes = [
//   { id: 1, name: "Alice" },
//   { id: 2, name: "Bob" },
// ];

// let strRes = {};

// for (let el of apiRes) {
//   strRes[el.id] = el.name;
// }

// console.log(strRes);

// // 3
// const falsyObj = { a: 0, b: null, c: "hello", d: undefined, e: 5 };
// const truthyObj = {};
// for (let [key, value] of Object.entries(falsyObj)) {
//   if (value) {
//     truthyObj[key] = value;
//   }
// }
// console.log(truthyObj);

// //4
// let roles = { admin: ["read", "write"], user: ["read"], staff: ["write"] };
// let checkRole = "user";
// let action = "write";
// for (let [key, value] of Object.entries(roles)) {
//   if (key == checkRole) {
//     if (value.includes(action)) {
//       console.log(true);
//     } else {
//       console.log(false);
//     }
//   }
// }

// //5
// let groupOrderObj = {};
// for (let [key, value] of Object.entries(
//   Object.groupBy(
//     [
//       { id: 1, category: "electronics", price: 100 },
//       { id: 2, category: "clothes", price: 50 },
//       { id: 3, category: "electronics", price: 200 },
//     ],
//     (el) => {
//       return el.category;
//     },
//   ),
// )) {
//   groupOrderObj[key] = value.reduce((acc, curr) => {
//     return acc + curr.price;
//   }, 0);
// }
// console.log(groupOrderObj);

// //6
// let dupObjArr = [
//   { id: 1, name: "A" },
//   { id: 2, name: "B" },
//   { id: 1, name: "A" },
// ];
// let ids = [];
// let uniqueObjArr = [];
// for (let el of dupObjArr) {
//   if (!ids.includes(el.id)) {
//     uniqueObjArr.push(el);
//     ids.push(el.id);
//   }
// }
// console.log(uniqueObjArr);

// //7
// let objEnteries = { a: 1, b: 2, c: 3, d: 4 };
// let size = 2;
// let arrEnteries = Object.entries(objEnteries);
// let result = [];
// for (let i = 0; i < arrEnteries.length; i += size) {
//   result.push(arrEnteries.slice(i, i + size));
// }
// console.log(result);

// //1
// let findLongestVal = Object.entries({ a: "apple", b: "banana", c: "kiwi" });
// let longest = "";
// for (let [key, value] of findLongestVal) {
//   if (value.length > longest.length) {
//     longest = value;
//   }
// }
// console.log(longest);

// // 8
// let langTopObj = {
//   en: { hello: "Hello", bye: "Goodbye" },
//   fr: { hello: "Bonjour", bye: "Au revoir" },
//   es: { hello: "Hola" },
// };
// let tranTopObj = {};

// for (let language in langTopObj) {
//   let languages = langTopObj[language];
//   for (let word in languages) {
//     let value = languages[word];
//     if (!tranTopObj[word]) {
//       tranTopObj[word] = {};
//     }
//     tranTopObj[word][language] = value;
//   }
// }
// console.log(tranTopObj);
// //9
// let idxCategory = [
//   { id: 1, category: "fruit" },
//   { id: 2, category: "veggie" },
//   { id: 3, category: "fruit" },
// ];
// let idxCategoryAnsObj = {};
// let idxCategoryQsObj = Object.groupBy(idxCategory, (el) => {
//   return el.category;
// });
// let idxCategoryQsArr = Object.entries(idxCategoryQsObj);
// for (let [key, value] of idxCategoryQsArr) {
//   idxCategoryAnsObj[key] = value.map((el) => el.id);
// }
// console.log(idxCategoryAnsObj);

// //10
// let deepNestObj = { a: { b: { c: 1, d: 2 } } };
// let remove = "c";

// let objects = [deepNestObj];

// while (objects.length > 0) {
//   let currObj = objects.pop();
//   for (let key in currObj) {
//     if (key === remove) {
//       delete currObj[key];
//     } else if (typeof currObj[key] === "object" && currObj[key] !== null) {
//       objects.push(currObj[key]);
//     }
//   }
// }

// console.log(deepNestObj);

//11
let obj1 = { a: { x: 1, y: 2 } };
let obj2 = { a: { x: 1, y: 2 } };
console.log(Object.keys(obj1));
//12
let nestedArrObj = { a: [1, [2, [3]]], b: [4, [5]] };

// //13
// let repeatedWords = {
//   fruits: ["apple", "apple", "banana"],
//   drinks: ["apple", "tea"],
// };
// let repeatedWordsArr = Object.entries(repeatedWords);
// let count = { apple: 1 };
// for (let [, value] of repeatedWordsArr) {
//   for (let v of value) {
//     if (count[v]) {
//       count[v] = count[v] + 1;
//     } else {
//       count[v] = 1;
//     }
//   }
// }
// let largest = ["", 0];
// for (let el of Object.entries(count)) {
//   if (el[1] > largest[1]) {
//     largest = el;
//   }
// }
// console.log(largest[0]);

// //14
// let interObj = { a: [1, 2, 3], b: [2, 3, 4], c: [3, 4, 5] };
// let interArr = Object.values(interObj).reduce((common, arr) =>
//   common.filter((value) => arr.includes(value)),
// );
// console.log(interArr);

// //17
// let topKeyValueObj = { a: 10, b: 50, c: 30, d: 40 };
// let N = 2;
// let topKeyValueArr = Object.entries(topKeyValueObj);
// topKeyValueArr.sort()

// //19
// let expected = ["a", "b", "c", "d", "e", "f"];
// let actual = ["b", "l", "f", "j", "c", "d"];
// let comparison = { missing: [], extra: [] };
// for (let i of expected) {
//   if (!actual.includes(i)) {
//     comparison["missing"].push(i);
//   }
// }
// for (let i of actual) {
//   if (!expected.includes(i)) {
//     comparison["extra"].push(i);
//   }
// }
// console.log(comparison);

// //20
// let obj1 = { a: 10, b: 20 };
// let obj2 = { a: 5, c: 15 };

// let obj3 = { ...obj1, ...obj2 };
// console.log(obj3);
