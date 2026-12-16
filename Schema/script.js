let names = [];
let tasks = [];
let selectedValues = {};

const tableHead = document.querySelector("#schedule thead tr");
const tableBody = document.querySelector("#schedule tbody");
const nameList = document.getElementById("nameList");
const taskList = document.getElementById("taskList");

function saveSelections() {
  selectedValues = {};
  tableBody.querySelectorAll("tr").forEach((row, rIndex) => {
    selectedValues[rIndex] = [];
    row.querySelectorAll(".dropdown-selected").forEach(selected => {
      selectedValues[rIndex].push(selected.dataset.value || "");
    });
  });
}

function restoreSelections() {
  tableBody.querySelectorAll("tr").forEach((row, rIndex) => {
    row.querySelectorAll(".dropdown").forEach((dropdown, cIndex) => {
      const value = selectedValues[rIndex]?.[cIndex] || "";
      const selectedDiv = dropdown.querySelector(".dropdown-selected");
      if (value) {
        const task = tasks.find(t => t.label === value);
        if (task) {
          selectedDiv.innerHTML = `<span class="color-box" style="background:${task.color}"></span>${task.label}`;
          selectedDiv.dataset.value = task.label;
        }
      }
    });
  });
}

function buildRows() {
  tableBody.innerHTML = "";
  for (let hour = 8; hour < 18; hour++) {
    const row = document.createElement("tr");
    const timeCell = document.createElement("td");
    timeCell.textContent = `${hour.toString().padStart(2, '0')}-${(hour + 1).toString().padStart(2, '0')}`;
    row.appendChild(timeCell);

    for (let i = 0; i < names.length; i++) {
      const cell = document.createElement("td");

      const dropdown = document.createElement("div");
      dropdown.className = "dropdown";

      const selectedDiv = document.createElement("div");
      selectedDiv.className = "dropdown-selected";
      selectedDiv.textContent = "Välj pass";
      selectedDiv.dataset.value = "";

      const optionsDiv = document.createElement("div");
      optionsDiv.className = "dropdown-options";

      tasks.forEach(task => {
        const option = document.createElement("div");
        option.className = "dropdown-option";
        option.innerHTML = `<span class="color-box" style="background:${task.color}"></span>${task.label}`;
        option.addEventListener("click", () => {
          selectedDiv.innerHTML = `<span class="color-box" style="background:${task.color}"></span>${task.label}`;
          selectedDiv.dataset.value = task.label;
          optionsDiv.style.display = "none";
        });
        optionsDiv.appendChild(option);
      });

      selectedDiv.addEventListener("click", () => {
        optionsDiv.style.display = optionsDiv.style.display === "block" ? "none" : "block";
      });

      dropdown.appendChild(selectedDiv);
      dropdown.appendChild(optionsDiv);
      cell.appendChild(dropdown);
      row.appendChild(cell);
    }
    tableBody.appendChild(row);
  }
}

function rebuildHeader() {
  saveSelections();
  tableHead.innerHTML = "<th>Tid</th>";
  names.forEach(name => {
    tableHead.innerHTML += `<th>${name}</th>`;
  });
  buildRows();
  restoreSelections();
}

function updateLists() {
  nameList.innerHTML = names.map((n, i) => `
    <li>${n} <button class="remove-btn" onclick="removeName(${i})">Ta bort</button></li>
  `).join('');
  taskList.innerHTML = tasks.map((t, i) => `
    <li><span class="color-box" style="background:${t.color}"></span>${t.label} <button class="remove-btn" onclick="removeTask(${i})">Ta bort</button></li>
  `).join('');
}

function addName() {
  const nameInput = document.getElementById("newName");
  if (nameInput.value.trim() !== "") {
    names.push(nameInput.value.trim());
    nameInput.value = "";
    rebuildHeader();
    updateLists();
  }
}

function addTask() {
  const taskInput = document.getElementById("newTask");
  const colorInput = document.getElementById("newColor");
  if (taskInput.value.trim() !== "") {
    tasks.push({ label: taskInput.value.trim(), color: colorInput.value });
    taskInput.value = "";
    rebuildHeader();
    updateLists();
  }
}

function removeName(index) {
  names.splice(index, 1);
  rebuildHeader();
  updateLists();
}

function removeTask(index) {
  tasks.splice(index, 1);
  rebuildHeader();
  updateLists();
}

document.getElementById("addNameBtn").addEventListener("click", addName);
document.getElementById("addTaskBtn").addEventListener("click", addTask);

buildRows();
