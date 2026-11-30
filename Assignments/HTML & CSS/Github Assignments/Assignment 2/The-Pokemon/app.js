const URL = "https://pokeapi.co/api/v2";
const form = document.querySelector("form");
const input = document.querySelector("input");
const select = document.querySelector("select");
const container = document.querySelector(".container");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  container.innerHTML = "Loading....";
  let type = select.value;
  let number = input.value;
  const res = await fetch(`${URL}/type/${type}`);
  const data = await res.json();
  const arr = data.pokemon.slice(0, number);
  let ids = [];
  for (a of arr) {
    ids.push(parseInt(a.pokemon.url.split("/")[6]));
  }
  const cards = [];
  for (id of ids) {
    const response = await fetch(`${URL}/pokemon/${id}`);
    const jsonData = await response.json();
    cards.push({
      name: jsonData.name,
      weight: jsonData.weight,
      url: jsonData.sprites.front_default,
    });
  }
  container.innerHTML = "";
  for (card of cards) {
    let head = document.createElement("h2");
    head.innerText = card.name;
    let p = document.createElement("p");
    p.innerText = `Weight: ${card.weight}`;
    let img = document.createElement("img");
    img.setAttribute("src", card.url);
    let smallDiv = document.createElement("div");
    smallDiv.classList.add("small");
    smallDiv.append(head, p);
    let cardDiv = document.createElement("div");
    cardDiv.append(smallDiv, img);
    cardDiv.classList.add("card");
    container.append(cardDiv);
  }
});
