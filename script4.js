// Массив для временного хранения задач
let tasks = [];

// Ссылки на элементы
const taskForm = document.getElementById("taskForm");
const taskTitle = document.getElementById("taskTitle");
const taskDesc = document.getElementById("taskDesc");
const taskList = document.getElementById("taskList");

// Добавление задачи
taskForm.addEventListener("submit", function(event) {
  event.preventDefault(); // предотвращаем перезагрузку страницы

  const title = taskTitle.value.trim();
  const desc = taskDesc.value.trim();

  if (title === "" || desc === "") {
    alert("Please fill out all fields!");
    return;
  }

  const newTask = {
    id: Date.now(),
    title: title,
    desc: desc,
    completed: false
  };

  tasks.push(newTask);
  renderTasks();

  // очистка формы
  taskTitle.value = "";
  taskDesc.value = "";
});

// Функция отображения задач
function renderTasks() {
  taskList.innerHTML = "";

  tasks.forEach((task) => {
    const li = document.createElement("li");
    li.classList.add("task");
    if (task.completed) li.classList.add("completed");

    li.innerHTML = `
      <h3>${task.title}</h3>
      <p>${task.desc}</p>
      <button class="delete-btn">X</button>
    `;

    // Удаление задачи
    li.querySelector(".delete-btn").addEventListener("click", () => {
      tasks = tasks.filter(t => t.id !== task.id);
      renderTasks();
    });

    // Отметка выполненной задачи
    li.addEventListener("click", () => {
      task.completed = !task.completed;
      renderTasks();
    });

    taskList.appendChild(li);
  });
}
