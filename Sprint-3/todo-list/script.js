const createTodoElement = (todo) => {
  const listItem = document.createElement("li");
  const taskText = document.createElement("span");
  const actionsBadge = document.createElement("span");
  const checkIcon = document.createElement("i");
  const trashIcon = document.createElement("i");

  taskText.textContent = todo.task;

  if (todo.completed) {
    listItem.style.textDecoration = "line-through";
  }

  actionsBadge.className = "badge bg-primary rounded-pill";
  checkIcon.className = "fa fa-check";
  checkIcon.setAttribute("aria-hidden", "true");
  trashIcon.className = "fa fa-trash";
  trashIcon.setAttribute("aria-hidden", "true");

  checkIcon.addEventListener("click", () => {
    const isCompleted = listItem.style.textDecoration === "line-through";
    listItem.style.textDecoration = isCompleted ? "" : "line-through";
  });

  trashIcon.addEventListener("click", () => {
    listItem.remove();
  });

  actionsBadge.appendChild(checkIcon);
  actionsBadge.appendChild(trashIcon);
  listItem.appendChild(taskText);
  listItem.appendChild(actionsBadge);

  return listItem;
};

function populateTodoList(todos) {
  let list = document.getElementById("todo-list");
  // Write your code to create todo list elements with completed and delete buttons here, all todos should display inside the "todo-list" element.
  if (!list || !Array.isArray(todos)) {
    return;
  }

  list.innerHTML = "";

  todos.forEach((todo) => {
    const todoElement = createTodoElement(todo);
    list.appendChild(todoElement);
  });
}

// These are the same todos that currently display in the HTML
// You will want to remove the ones in the current HTML after you have created them using JavaScript
let todos = [
  { task: "Wash the dishes", completed: false },
  { task: "Do the shopping", completed: false },
];

populateTodoList(todos);

// This function will take the value of the input field and add it as a new todo to the bottom of the todo list. These new todos will need the completed and delete buttons adding like normal.
function addNewTodo(event) {
  // The code below prevents the page from refreshing when we click the 'Add Todo' button.
  event.preventDefault();
  // Write your code here... and remember to reset the input field to be blank after creating a todo!
  const input = document.getElementById("todoInput");
  const list = document.getElementById("todo-list");
  if (!input || !list) {
    return;
  }

  const trimmedTask = input.value.trim();
  if (!trimmedTask) {
    return;
  }

  const newTodoElement = createTodoElement({
    task: trimmedTask,
    completed: false,
  });
  list.appendChild(newTodoElement);
  input.value = "";
}

// Advanced challenge: Write a fucntion that checks the todos in the todo list and deletes the completed ones (we can check which ones are completed by seeing if they have the line-through styling applied or not).
function deleteAllCompletedTodos() {
  // Write your code here...
  const list = document.getElementById("todo-list");
  if (!list) {
    return;
  }

  const items = [...list.querySelectorAll("li")];
  items.forEach((item) => {
    if (item.style.textDecoration === "line-through") {
      item.remove();
    }
  });
}

const initTodoApp = () => {
  const form = document.querySelector("form");
  const addButton =
    document.querySelector(".btn") ||
    document.querySelector('button[type="submit"]');
  const removeCompletedButton = document.getElementById("remove-all-completed");

  if (addButton) {
    addButton.addEventListener("click", addNewTodo);
  }

  if (form) {
    form.addEventListener("submit", addNewTodo);
  }

  if (removeCompletedButton) {
    removeCompletedButton.addEventListener("click", deleteAllCompletedTodos);
  }
};

initTodoApp();
