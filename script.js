const form = document.getElementById("todoForm");
const input = document.getElementById("todoInput");
const list = document.getElementById("todoList");

form.addEventListener("submit", function(event) {
  event.preventDefault();

  const todoText = input.value;

  const li = document.createElement("li");
  li.textContent = todoText;

  li.addEventListener("click", function() {
    li.style.textDecoration = "line-through";
  });

  list.appendChild(li);

  input.value = "";
});
