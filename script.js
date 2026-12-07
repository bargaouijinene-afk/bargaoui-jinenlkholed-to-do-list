let input = document.getElementById("taskInput");
let button = document.getElementById("addBtn");
let list = document.getElementById("taskList");
let counter = document.getElementById("counter");
let clearBtn = document.getElementById("clearBtn");
let sortBtn = document.getElementById("sortBtn");

let tasks = JSON.parse(localStorage.getItem("tasks")) || [];

let currentFilter = "all";
let sortOrder = false;

function saveTasks() {
  localStorage.setItem("tasks", JSON.stringify(tasks));
}

function addTask() {
  if (input.value.trim() == "") {
    alert("Ecris une tâche !");
  } else {
    let task = {
      id: Date.now(),
      text: input.value,
      completed: false,
    };

    tasks.push(task);

    input.value = "";

    saveTasks();
    displayTasks();
  }
}

function displayTasks() {
  list.innerHTML = "";

  let filteredTasks = tasks.filter(function (task) {
    if (currentFilter == "active") {
      return task.completed == false;
    } else if (currentFilter == "completed") {
      return task.completed == true;
    } else {
      return true;
    }
  });

  if (sortOrder == true) {
    filteredTasks.sort(function (a, b) {
      return a.completed - b.completed;
    });
  } else {
    filteredTasks.sort(function (a, b) {
      return b.completed - a.completed;
    });
  }

  filteredTasks.forEach(function (task) {
    let li = document.createElement("li");

    let checkbox = document.createElement("input");
    checkbox.type = "checkbox";
    checkbox.checked = task.completed;

    let text = document.createElement("span");
    text.textContent = task.text;
    text.className = "task-text";

    if (task.completed) {
      text.classList.add("done");
    }

    let del = document.createElement("button");
    del.textContent = "X";
    del.className = "delete-btn";

    checkbox.onclick = function () {
      task.completed = checkbox.checked;

      saveTasks();
      displayTasks();
    };

    del.onclick = function () {
      tasks = tasks.filter(function (t) {
        return t.id != task.id;
      });

      saveTasks();
      displayTasks();
    };

    li.appendChild(checkbox);
    li.appendChild(text);
    li.appendChild(del);

    list.appendChild(li);
  });

  updateCounter();
}

function updateCounter() {
  let remaining = tasks.filter(function (task) {
    return task.completed == false;
  }).length;

  counter.textContent = remaining + " tasks left";
}

button.onclick = addTask;

input.onkeypress = function (event) {
  if (event.key == "Enter") {
    addTask();
  }
};

let filters = document.querySelectorAll(".filter");

filters.forEach(function (button) {
  button.onclick = function () {
    currentFilter = button.dataset.filter;

    document.querySelector(".filter.active").classList.remove("active");

    button.classList.add("active");

    displayTasks();
  };
});

sortBtn.onclick = function () {
  sortOrder = !sortOrder;

  displayTasks();
};

clearBtn.onclick = function () {
  tasks = tasks.filter(function (task) {
    return task.completed == false;
  });

  saveTasks();
  displayTasks();
};

displayTasks();
