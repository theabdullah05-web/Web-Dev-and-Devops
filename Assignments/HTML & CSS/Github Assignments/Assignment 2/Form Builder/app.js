const form = document.querySelector("form");
const select = document.querySelector("select");
const input = document.querySelector(".inpt");
const div = document.querySelector(".preview");
form.addEventListener("submit", (e) => {
  e.preventDefault();
  if (select.value === "text") {
    const textInput = document.createElement("input");
    const label = document.createElement("label");
    label.innerText = input.value;
    textInput.setAttribute("id", input.value);
    label.setAttribute("for", input.value);
    let contain = document.createElement("div");
    let br = document.createElement("br");
    contain.classList.add("contain");
    contain.append(label);
    contain.append(br);
    contain.append(textInput);
    div.append(contain);
  }
  if (select.value === "checkbox") {
    const checkBox = document.createElement("input");
    const label = document.createElement("label");
    let br = document.createElement("br");
    label.innerText = input.value;
    checkBox.setAttribute("type", "checkbox");
    checkBox.setAttribute("id", input.value);
    checkBox.setAttribute("name", "checkBox");
    label.setAttribute("for", input.value);
    label.classList.add("label");
    checkBox.classList.add("checkBox");
    div.append(checkBox);
    div.append(label);
    div.append(br);
  } else {
    const radio = document.createElement("input");
    const label = document.createElement("label");
    let br = document.createElement("br");
    label.innerText = input.value;
    radio.setAttribute("type", "radio");
    radio.setAttribute("id", input.value);
    radio.setAttribute("name", "radio");
    label.setAttribute("for", input.value);
    label.classList.add("label1");
    radio.classList.add("radio");
    div.append(radio);
    div.append(label);
    div.append(br);
  }
  input.value = "";
});
