const express = require("express");
const app = express();
const fs = require("fs");
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

app.get("/", (req, res) => {
  fs.readFile("./todos.json", "utf-8", (err, data) => {
    if (err) {
      return err;
    }
    res.send(JSON.parse(data));
  });
});
app.post("/", (req, res) => {
  let data = JSON.parse(fs.readFileSync("./todos.json", "utf-8"));
  for (let user of data) {
    if (user.name == req.body.name) {
      if (user.todos.includes(req.body.todo)) {
        return res.send("Todo Already Exist");
      } else {
        user.todos.push(req.body.todo);
      }
      fs.writeFileSync("./todos.json", JSON.stringify(data), "utf-8");
      return res.send(data);
    }
  }
  data.push({
    name: req.body.name,
    todos: [req.body.todo],
  });
  fs.writeFileSync("./todos.json", JSON.stringify(data), "utf-8");
  res.send(data);
});
app.patch("/", (req, res) => {
  let data = JSON.parse(fs.readFileSync("./todos.json", "utf-8"));
  for (let user of data) {
    if (user.name == req.body.name) {
      user.todos.splice(
        req.body.start || 0,
        req.body.deleteCount || 0,
        req.body.todo || "",
      );
      fs.writeFileSync("./todos.json", JSON.stringify(data), "utf-8");
      return res.send(data);
    }
  }
  return res.send("User Doesn't Exist");
});
app.delete("/", (req, res) => {
  let data = JSON.parse(fs.readFileSync("./todos.json", "utf-8"));
  for (let user of data) {
    if (user.name == req.body.name) {
      if (user.todos.includes(req.body.todo)) {
        user.todos = user.todos.filter((el) => el != req.body.todo);
      } else {
        return res.send("Todo already doesnot exist");
      }
      fs.writeFileSync("./todos.json", JSON.stringify(data), "utf-8");
      return res.send(data);
    }
  }
  return res.send("User Doesn't Exist");
});
app.listen("3000", () => {
  console.log("app is listening on port 3000");
});
