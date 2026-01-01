const childBox = document.getElementById("childBox");
const todoInput = document.getElementById("todoInput");
const addButton = document.getElementById("addButton");
const todoElements = document.getElementsByClassName("todoElements");
const taskReminder = document.getElementById("taskReminder");
const removeButton = document.getElementById("removeButton");
const todoElementsParent = document.querySelector(".todoElementsParent");
updateTaskCountdown();
attachTodoEventsToExisting();
addButton.addEventListener("click", () => {
  if (todoInput.value.trim() === "") {
    return;
  }
  let div = document.createElement("div");
  div.className = "todoElements flex";
  div.innerHTML = `
      <h1 class="mt-[20px] p-[10px] bg-gray-200 w-full">${todoInput.value}</h1>
      <button class="delButton bg-red-400 h-[45px] mt-[20px] w-[35px] hidden justify-center items-center">
        <svg xmlns="http://www.w3.org/2000/svg" height="24px" viewBox="0 -960 960 960" width="24px" fill="#FFFFFF">
          <path d="M280-120q-33 0-56.5-23.5T200-200v-520h-40v-80h200v-40h240v40h200v80h-40v520q0 33-23.5 56.5T680-120H280Zm80-160h80v-360h-80v360Zm160 0h80v-360h-80v360Z"/>
        </svg>
      </button>
    `;

  todoElementsParent.appendChild(div);
  todoInput.value = "";
  attachTodoEvents(div);
  todoInput.value = "";
  updateTaskCountdown();
});
function attachTodoEvents() {
  for (let todo of todoElements) {
    const delButton = todo.getElementsByClassName("delButton")[0];

    todo.addEventListener("mouseenter", () => {
      delButton.classList.remove("hidden");
      delButton.classList.add("flex");
    });

    todo.addEventListener("mouseleave", () => {
      delButton.classList.add("hidden");
    });

    delButton.addEventListener("click", () => {
      todo.remove();
      updateTaskCountdown();
    });
  }
}
removeButton.addEventListener("click", () => {
  todoElementsParent.innerHTML = "";
  updateTaskCountdown();
});

function attachTodoEventsToExisting() {
  const todos = document.querySelectorAll(".todoElements");
  todos.forEach((todo) => attachTodoEvents(todo));
}
function updateTaskCountdown() {
  const total = document.querySelectorAll(".todoElements").length;
  taskReminder.innerText = `you have ${total} pending tasks`;
}
