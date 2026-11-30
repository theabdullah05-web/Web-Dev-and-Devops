// ## Write to a file

// Using the fs library again, try to write to the contents of a file.
// You can use the fs library to as a black box, the goal is to understand async tasks.

const fs = require("fs");
function func(err) {
  if (err) {
    console.group(err);
  }
  console.log("Finished successfuly");
}
fs.writeFile("b.txt", "Abdullah", "utf-8", func);
let sum = 0;
for (let i = 0; i < 1000000000; i++) {
  sum += i;
}
console.log(sum);
