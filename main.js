const inputElemenat = document.querySelector(".input");
const form = document.querySelector(".form");
const uList = document.querySelector("ul");

const div2 = document.createElement("div");
const button1 = document.createElement("button");
const button2 = document.createElement("button");
const buttonDiv = document.createElement("div");
const paragraph = document.createElement("p");

buttonDiv.id = "div-1";

let currentInput;

inputElemenat.addEventListener("input", (event) => {
  currentInput = event.target.value;
});

let tasks = [];

form.addEventListener("submit", (event) => {
  event.preventDefault();
  const newTask = {
    text: currentInput,
    id: crypto.randomUUID(),
    iscompleted: false,
  };
  tasks.push(newTask);
  const li = document.createElement("li");
  li.innerHTML = `${newTask.text}`;
  uList.appendChild(li);
  li.classList.add("li-list");
  li.id = newTask.id;

  const checkIcon = document.createElement("div");
  const trashIcon = document.createElement("div");

  checkIcon.innerHTML = `<i class="fa-solid fa-check"></i>`;
  trashIcon.innerHTML = `<i class="fa-solid fa-trash"></i>`;

  const iconDiv = document.createElement("div");

  iconDiv.id = `icon-div`;
  iconDiv.appendChild(checkIcon);
  iconDiv.appendChild(trashIcon);

  li.appendChild(iconDiv);
  form.reset();
});

uList.addEventListener("click", function (e) {
  console.log("targert :", e.target);
  if (e.target.className === "fa-solid fa-check") {
    const li = e.target.closest("li");

    let taskTOupdate = tasks.find((task) => task.id === li.id);

    taskTOupdate.iscompleted = !taskTOupdate.iscompleted;
    console.log("task to update", taskTOupdate);
    if (taskTOupdate.iscompleted) {
      li.classList.add("check");
    } else {
      li.classList.remove("check");
    }
  }
  if (e.target.className === "fa-solid fa-trash") {
    const listElement = e.target.closest("li");

    tasks = tasks.filter((newTask) => newTask.id !== listElement.id);

    listElement.remove();
  }
});
buttonDiv.appendChild(button1);
buttonDiv.appendChild(button2);
