//1
let obj1 = { food: [10, 20, 30], travel: [5, 15], bills: [40, 60] };
let entries = Object.entries(obj1);
obj1 = Object.fromEntries(
  entries.map(([key, values]) => {
    return [key, values.reduce((ac, el) => ac + el, 0)];
  }),
);
console.log(obj1);

//2
let arr = ["apple", "banana", "banana", "orange", "banana", "apple"];
let countObj = {};
for (let i = 0; i < arr.length; i++) {
  let word = arr[i];
  let count = 0;
  for (let j of arr) {
    if (j == word) {
      count++;
    }
  }
  countObj = { ...countObj, [word]: count };
}
console.log(countObj);

//3
let swapObj = { a: "x", b: "y", c: "z" };
swapObj = Object.fromEntries(
  Object.entries(swapObj).map(([key, value]) => {
    return [value, key];
  }),
);
console.log(swapObj);

//4
let findLargestObj = { a: 10, b: 50, c: 200 };
let largest0 = ["", Number.NEGATIVE_INFINITY];
for (let el of Object.entries(findLargestObj)) {
  if (el[1] > largest0[1]) {
    largest0 = el;
  }
}
console.log(largest0[0]);

5;
let flattenObj = { fruits: ["apple", "banana"], veggies: ["carrot", "pea"] };
let objEntries1 = Object.entries(flattenObj);
let arr69 = [];
for (let el of objEntries1) {
  arr69 = [...arr69, ...el[1]];
}
console.log(arr69);

//6
let arr1 = Object.entries(
  Object.groupBy(
    [
      { name: "A", city: "Delhi" },
      { name: "B", city: "Mumbai" },
      { name: "C", city: "Delhi" },
    ],
    (el) => {
      return el.city;
    },
  ),
);
let groupedObj = {};
for (let [key, value] of arr1) {
  groupedObj = {
    ...groupedObj,
    [key]: value.map((el) => {
      return el.name;
    }),
  };
}
console.log(groupedObj);

//7
let objectQs = { a: 20, b: 60, c: 40, d: 90 };
let qsArrr = Object.entries(objectQs);
const filteredObj = {};
for (let el of qsArrr) {
  if (el[1] > 50) {
    filteredObj[el[0]] = el[1];
  }
}
console.log(filteredObj);

//8
let qsObj1 = { A: [80, 90], B: [70, 75, 85] };
let largest1 = ["", [Number.NEGATIVE_INFINITY]];
for (let el of Object.entries(qsObj1)) {
  if (
    el[1].reduce((acc, curr) => acc + curr, 0) / el[1].length >
    largest1[1].reduce((acc, curr) => acc + curr, 0) / largest1[1].length
  ) {
    largest1 = el;
  }
}
console.log(largest1[0]);

//9
let ans = [];

for (let el of Object.values({ x: [1, 2, 3], y: [2, 3, 4], z: [4, 5] })) {
  for (let i of el) {
    if (!ans.includes(i)) {
      ans.push(i);
    }
  }
}
console.log(ans);

//10
let pickGivenKeyObj = { name: "Rahul", age: 23, city: "Noida" };
let pickGivenKeyQs = ["name", "city"];

let opAns = Object.entries(pickGivenKeyObj).filter(([key, value]) => {
  return pickGivenKeyQs.includes(key);
});
console.log(opAns);

11;
let qsObj = { A: [80, 90], B: [70, 75, 85] };
let largest = ["", [Number.NEGATIVE_INFINITY]];
for (let el of Object.entries(qsObj)) {
  if (
    el[1].reduce((acc, curr) => acc + curr, 0) / el[1].length >
    largest[1].reduce((acc, curr) => acc + curr, 0) / largest[1].length
  ) {
    largest = el;
  }
}
console.log(largest[0]);

//12
let sortAscObj = { a: 3, b: 1, c: 2 };
const sortedObj = Object.entries(sortAscObj).sort(([, value1], [, value2]) => {
  return value1 - value2;
});
console.log(sortedObj);

//13
let numkeyObj = { a: 1, b: 2, c: 3 };
console.log(Object.keys(numkeyObj).length);

//14
let smStrObj = { name: "alice", city: "delhi" };
let lgStrObj = Object.fromEntries(
  Object.entries(smStrObj).map(([key, value]) => {
    return [key, value.charAt(0).toUpperCase() + value.slice(1)];
  }),
);
console.log(lgStrObj);

//15
let objStrQs = { name: "Alice", age: 25 };
const queryString = new URLSearchParams(objStrQs).toString();
console.log(queryString);

//16
let countEveOddArr = [1, 2, 4, 29, 49, 3, 58, 78, 34, 92, 69, 5, 6];
let oddArr = countEveOddArr.filter((el) => el % 2 !== 0);
console.log(`Number of odd numbers= ${oddArr.length}`);
console.log(`Number of even numbers= ${countEveOddArr.length - oddArr.length}`);

//17
let comObj1 = { a: 1, b: 2, c: 3 };
let comObj2 = { b: 4, c: 5, d: 6 };

let comObjArr1 = Object.keys(comObj1);
let comObjArr2 = Object.keys(comObj2);

let commonKeys = [];

for (let i of comObjArr1) {
  for (let j of comObjArr2) {
    if (i == j) {
      commonKeys.push(i);
    }
  }
}
console.log(commonKeys);

//18
let toLookupArr = [
  { id: 1, name: "A" },
  { id: 2, name: "B" },
];
let lookupObj = {};
for (let i in toLookupArr) {
  lookupObj[Number(i) + 1] = toLookupArr[i];
}
console.log(lookupObj);

//19
let input = { a: 1, b: 2, c: 3 };
console.log(Object.values(input).every((el) => el === Number(el)));
