//Objects
//1
function greet(user) {
  return `Hello, ${user.name}. Your age is ${user.age}`;
}
const user1 = { name: "Abdullah", age: 21 };
console.log(greet(user1));

//2 & 3
function greetAdv(user) {
  if (user.gender == "M") {
    if (user.age >= 18) {
      return `Hello,Mr ${user.name}. Your age is ${user.age} and you are eleigible to vote`;
    } else {
      return `Hello,Mr ${user.name}. Your age is ${user.age} and you are not eleigible to vote`;
    }
  } else if (user.gender == "F") {
    if (user.age >= 18) {
      return `Hello,Mrs ${user.name}. Your age is ${user.age} and you are eleigible to vote`;
    } else {
      return `Hello,Mrs ${user.name}. Your age is ${user.age} and you are not eleigible to vote`;
    }
  } else {
    if (user.age >= 18) {
      return `Hello,${user.name}. Your age is ${user.age} and you are eleigible to vote`;
    } else {
      return `Hello,${user.name}. Your age is ${user.age} and you are not eleigible to vote`;
    }
  }
}
const user2 = {
  name: "Abdullah",
  gender: "M",
  age: 21,
};
console.log(greetAdv(user2));

//Arrays
function even(arr) {
  return arr.filter((el) => el % 2 == 0);
}
console.log(even([1, 2, 3, 4, 5, 6, 7, 8, 9]));

//Array of Objects
function Adults(arr) {
  return arr.filter((el) => el.age >= 18);
}
console.log(
  Adults([
    { name: "Abdullah", age: 21 },
    { name: "Bhatti", age: 17 },
  ]),
);

//Object of Objects

function adultMale(arr) {
  return arr.filter((el) => el.age >= 18 && el.gender == "M");
}
console.log(
  adultMale([
    { name: "Abdullah", age: 21, gender: "M" },
    { name: "Bhatti", age: 17, gender: "M" },
    { name: "Fatima", age: 18, gender: "F" },
  ]),
);
