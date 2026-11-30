let btns = document.querySelectorAll(".btn");
let container = document.querySelector(".container");
let form = document.querySelector("form");
let input = document.querySelector("input");
let head = document.querySelector("h3");
for (btn of btns) {
  let color = btn.getAttribute("class").split(" ")[1];
  btn.addEventListener("click", () => {
    console.log("clicked");
    console.log(btn);
    container.style.backgroundColor = color;
  });
}
form.addEventListener("submit", (e) => {
  e.preventDefault();
  container.style.backgroundColor = input.value;
  let color = "";
  if (!input.value.includes(Number || "#")) {
    color = input.value.toLowerCase();
  }
  if (color == "black") {
    head.style.color = "white";
  }
  input.value = "";
});
