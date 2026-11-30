// ## File cleaner
// Read a file, remove all the extra spaces and write it back to the same file.

// For example, if the file input was
// ```
// hello     world    my    name   is       raman
// ```

// After the program runs, the output should be

// ```
// hello world my name is raman
// ```

const fs = require("fs");
let str = "";
function func(err, data) {
  if (err) {
    console.log(err);
  } else {
    str = data;
    let strArr = str.split(" ");
    strArr = strArr.filter((el) => el != "");
    let result = "";
    for (let i of strArr) {
      result += " " + i;
    }
    result = result.trim();
    fs.writeFile("a.txt", result, "utf-8", (err) => {
      if (err) {
        console.log(err);
      }
    });
  }
}
fs.readFile("a.txt", "utf-8", func);
