const todos = document.querySelectorAll(".todo");
const containers = document.querySelectorAll(".mini-containers");

for (let todo of todos) {
  todo.addEventListener("dragstart", () => {
    todo.classList.add("dragging");
  });
  todo.addEventListener("dragend", () => {
    todo.classList.remove("dragging");
  });
}
for (let container of containers) {
  container.addEventListener("dragover", (e) => {
    e.preventDefault();
    let todo = document.querySelector(".dragging");
    const aboveElement = getAboveElement(container, e.clientY);
    const btn = container.querySelector(".bottom-bar");
    if (aboveElement) {
      container.insertBefore(todo, aboveElement);
    } else {
      container.insertBefore(todo, btn);
    }
  });
}
function getAboveElement(container, y) {
  const elements = [...container.querySelectorAll(".todo:not(.dragging)")];
  return elements.reduce(
    (closest, child) => {
      const box = child.getBoundingClientRect();
      const offset = y - box.top - box.height / 2;
      if (offset < 0 && closest.offset < offset) {
        return {
          offset: offset,
          element: child,
        };
      } else {
        return closest;
      }
    },
    { offset: Number.NEGATIVE_INFINITY, element: null },
  ).element;
}
