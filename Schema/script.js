let startHour = 8;
let endHour = 18;
const people = [];
const tasks = [];
let nextId = 1;

const dateInput = document.getElementById('schedule-date');
const startHourInput = document.getElementById('start-hour');
const endHourInput = document.getElementById('end-hour');
const personForm = document.getElementById('person-form');
const taskForm = document.getElementById('task-form');
const personList = document.getElementById('person-list');
const taskList = document.getElementById('task-list');
const scheduleHead = document.getElementById('schedule-head');
const scheduleBody = document.getElementById('schedule-body');
const schedulePanel = document.getElementById('schedule-panel');
const statsPanel = document.getElementById('stats-panel');
const scheduleTab = document.getElementById('schedule-tab');
const statsTab = document.getElementById('stats-tab');
const taskIcon = document.getElementById('task-icon');
const taskIconToggle = document.getElementById('task-icon-toggle');
const taskIconGrid = document.getElementById('task-icon-grid');
const taskIconPreview = document.getElementById('task-icon-preview');
let iconArrowKeyDown = false;

function element(tag, className, text) {
  const node = document.createElement(tag);
  if (className) node.className = className;
  if (text !== undefined) node.textContent = text;
  return node;
}

function updateIconPreview() {
  taskIconPreview.textContent = taskIcon.value;
  taskIconToggle.setAttribute('aria-label', `Välj ikon, vald ${taskIcon.value}`);
}

function closeIconGrid() {
  taskIconGrid.hidden = true;
  taskIconToggle.setAttribute('aria-expanded', 'false');
  iconArrowKeyDown = false;
}

Array.from(taskIcon.options).forEach(option => {
  const label = element('label', 'icon-choice');
  const radio = element('input');
  radio.type = 'radio';
  radio.name = 'task-icon-choice';
  radio.value = option.value;
  radio.defaultChecked = option.defaultSelected || option === taskIcon.options[0];
  radio.addEventListener('change', () => {
    taskIcon.value = radio.value;
    updateIconPreview();
  });
  radio.addEventListener('click', () => {
    if (iconArrowKeyDown) return;
    closeIconGrid();
    taskIconToggle.focus();
  });
  label.append(radio, document.createTextNode(option.textContent));
  taskIconGrid.append(label);
});
document.getElementById('task-icon-label').htmlFor = 'task-icon-toggle';
taskIcon.hidden = true;
taskIconToggle.hidden = false;
updateIconPreview();

taskIconGrid.addEventListener('keydown', event => {
  iconArrowKeyDown = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'ArrowDown'].includes(event.key);
  if (event.key === 'Enter' || event.key === ' ') {
    event.preventDefault();
    closeIconGrid();
    taskIconToggle.focus();
  }
});
taskIconGrid.addEventListener('keyup', () => { iconArrowKeyDown = false; });
taskIconGrid.addEventListener('pointerdown', () => { iconArrowKeyDown = false; });
taskIconToggle.addEventListener('click', () => {
  if (!taskIconGrid.hidden) {
    closeIconGrid();
    return;
  }
  taskIconGrid.hidden = false;
  taskIconToggle.setAttribute('aria-expanded', 'true');
  taskIconGrid.querySelector('input:checked').focus();
});
document.addEventListener('click', event => {
  if (!taskIconGrid.hidden && !taskIconGrid.contains(event.target) && !taskIconToggle.contains(event.target)) closeIconGrid();
});
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && !taskIconGrid.hidden) {
    closeIconGrid();
    taskIconToggle.focus();
  }
});

function formatTime(hour) {
  return `${String(hour).padStart(2, '0')}:00`;
}

function updateTimeInputs() {
  startHourInput.value = String(startHour);
  endHourInput.value = String(endHour);
}

function updateDateLabel() {
  const date = dateInput.value ? new Date(`${dateInput.value}T12:00:00`) : null;
  document.getElementById('schedule-date-label').textContent = date
    ? new Intl.DateTimeFormat('sv-SE', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' }).format(date)
    : 'Inget datum valt';
}

function renderLists() {
  personList.replaceChildren();
  people.forEach(person => {
    const item = element('li');
    const label = element('span', 'item-label', person.name);
    if (person.role) label.append(element('small', '', person.role));
    const remove = element('button', 'remove-btn', 'Ta bort');
    remove.type = 'button';
    remove.setAttribute('aria-label', `Ta bort ${person.name}`);
    remove.addEventListener('click', () => removePerson(person.id));
    item.append(label, remove);
    personList.append(item);
  });

  taskList.replaceChildren();
  tasks.forEach(task => {
    const item = element('li');
    const swatch = element('span', 'task-swatch', task.icon);
    swatch.style.setProperty('--task-color', task.color);
    swatch.setAttribute('aria-hidden', 'true');
    const label = element('span', 'item-label', task.name);
    const remove = element('button', 'remove-btn', 'Ta bort');
    remove.type = 'button';
    remove.setAttribute('aria-label', `Ta bort passet ${task.name}`);
    remove.addEventListener('click', () => removeTask(task.id));
    item.append(swatch, label, remove);
    taskList.append(item);
  });
}

function renderSchedule() {
  scheduleHead.replaceChildren();
  document.getElementById('schedule').style.minWidth = `${Math.max(600, 90 + people.length * 150)}px`;
  const timeHeader = element('th', '', 'Tid');
  timeHeader.scope = 'col';
  scheduleHead.append(timeHeader);
  people.forEach(person => {
    const th = element('th');
    th.scope = 'col';
    th.append(element('span', 'person-heading', person.name));
    if (person.role) th.append(element('span', 'person-role', person.role));
    scheduleHead.append(th);
  });

  scheduleBody.replaceChildren();
  for (let hour = startHour; hour < endHour; hour++) {
    const row = element('tr');
    const time = element('th', '', `${formatTime(hour)}–${formatTime(hour + 1)}`);
    time.scope = 'row';
    row.append(time);
    people.forEach(person => {
      const cell = element('td');
      const select = element('select', 'slot-select');
      select.setAttribute('aria-label', `Pass för ${person.name}, ${formatTime(hour)} till ${formatTime(hour + 1)}`);
      const empty = element('option', '', 'Välj pass');
      empty.value = '';
      select.append(empty);
      tasks.forEach(task => {
        const option = element('option', '', `${task.icon} ${task.name}`);
        option.value = task.id;
        select.append(option);
      });
      select.value = person.assignments[hour] || '';
      const printSlot = element('span', 'print-slot');
      function updateSlot() {
        const task = tasks.find(item => item.id === select.value);
        select.style.setProperty('--task-color', task ? task.color : '#d5e1e3');
        printSlot.style.setProperty('--task-color', task ? task.color : '#d5e1e3');
        printSlot.textContent = task ? `${task.icon} ${task.name}` : '–';
      }
      updateSlot();
      select.addEventListener('change', () => {
        if (select.value) person.assignments[hour] = select.value;
        else delete person.assignments[hour];
        updateSlot();
        renderStats();
      });
      cell.append(select, printSlot);
      row.append(cell);
    });
    scheduleBody.append(row);
  }
  document.getElementById('people-count').textContent = `${people.length} ${people.length === 1 ? 'person' : 'personer'}`;
  document.getElementById('empty-schedule').hidden = people.length > 0;
  document.querySelector('.table-scroll').hidden = people.length === 0;
}

function renderBars(container, entries, maximum, emptyMessage) {
  container.replaceChildren();
  if (!entries.length) {
    container.append(element('p', 'stats-empty', emptyMessage));
    return;
  }
  entries.forEach(entry => {
    const row = element('div', 'bar-row');
    const heading = element('div', 'bar-heading');
    heading.append(element('span', 'bar-label', entry.label), element('strong', 'bar-value', `${entry.hours} h`));
    const track = element('div', 'bar-track');
    const fill = element('div', 'bar-fill');
    fill.style.width = `${maximum ? entry.hours / maximum * 100 : 0}%`;
    fill.style.setProperty('--bar-color', entry.color);
    track.setAttribute('aria-hidden', 'true');
    track.append(fill);
    row.append(heading, track);
    if (entry.breakdown) {
      if (entry.breakdown.length) {
        const list = element('ul', 'person-task-list');
        entry.breakdown.forEach(task => {
          const item = element('li', 'person-task-row');
          const label = element('span', 'person-task-label');
          const swatch = element('span', 'person-task-swatch');
          swatch.style.setProperty('--task-color', task.color);
          swatch.setAttribute('aria-hidden', 'true');
          label.append(swatch, document.createTextNode(`${task.icon} ${task.name}`));
          item.append(label, element('strong', 'bar-value', `${task.hours} h`));
          list.append(item);
        });
        row.append(list);
      } else {
        row.append(element('p', 'person-task-empty', 'Inga pass planerade.'));
      }
    }
    container.append(row);
  });
}

function renderStats() {
  const taskHours = new Map(tasks.map(task => [task.id, 0]));
  const personEntries = people.map(person => {
    const personTaskHours = new Map();
    Object.values(person.assignments).forEach(id => {
      if (taskHours.has(id)) {
        taskHours.set(id, taskHours.get(id) + 1);
        personTaskHours.set(id, (personTaskHours.get(id) || 0) + 1);
      }
    });
    const breakdown = tasks
      .filter(task => personTaskHours.has(task.id))
      .map(task => ({ ...task, hours: personTaskHours.get(task.id) }));
    const hours = breakdown.reduce((sum, task) => sum + task.hours, 0);
    return { label: person.role ? `${person.name} · ${person.role}` : person.name, hours, color: '#16877e', breakdown };
  });
  const planned = personEntries.reduce((total, person) => total + person.hours, 0);
  document.getElementById('stat-people').textContent = people.length;
  document.getElementById('stat-planned').textContent = planned;
  document.getElementById('stat-unplanned').textContent = people.length * (endHour - startHour) - planned;
  const taskEntries = tasks.map(task => ({ label: `${task.icon} ${task.name}`, hours: taskHours.get(task.id), color: task.color }));
  renderBars(document.getElementById('task-stats'), taskEntries, planned, 'Lägg till pass för att se fördelningen.');
  renderBars(document.getElementById('person-stats'), personEntries, endHour - startHour, 'Lägg till personer för att se deras planerade tid.');
}

function render() {
  renderLists();
  renderSchedule();
  renderStats();
}

function removePerson(id) {
  const index = people.findIndex(person => person.id === id);
  const person = people[index];
  if (Object.keys(person.assignments).length && !confirm(`Ta bort ${person.name} och personens planerade pass?`)) return;
  people.splice(index, 1);
  render();
}

function removeTask(id) {
  const index = tasks.findIndex(task => task.id === id);
  const task = tasks[index];
  const used = people.some(person => Object.values(person.assignments).includes(id));
  if (used && !confirm(`Ta bort passet ${task.name} från schemat?`)) return;
  tasks.splice(index, 1);
  people.forEach(person => {
    Object.keys(person.assignments).forEach(hour => {
      if (person.assignments[hour] === id) delete person.assignments[hour];
    });
  });
  render();
}

function saveJson() {
  const data = { format: 'dagsschema', version: 2, date: dateInput.value, startHour, endHour, people, tasks };
  const blob = new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' });
  const url = URL.createObjectURL(blob);
  const link = document.createElement('a');
  link.href = url;
  link.download = `dagsschema${dateInput.value ? `-${dateInput.value}` : ''}.json`;
  link.click();
  setTimeout(() => URL.revokeObjectURL(url), 1000);
}

function parseSchedule(data) {
  const isObject = value => value !== null && typeof value === 'object' && !Array.isArray(value);
  const invalid = () => { throw new Error('Filen är inte en giltig dagsschemafil eller använder en version som inte stöds.'); };
  if (!isObject(data) || data.format !== 'dagsschema' || ![1, 2].includes(data.version) ||
      typeof data.date !== 'string' || !Array.isArray(data.people) || !Array.isArray(data.tasks)) invalid();

  const importedStart = data.version === 1 ? 8 : data.startHour;
  const importedEnd = data.version === 1 ? 18 : data.endHour;
  if (!Number.isInteger(importedStart) || !Number.isInteger(importedEnd) ||
      importedStart < 0 || importedEnd > 24 || importedStart >= importedEnd) invalid();

  const dateCheck = document.createElement('input');
  dateCheck.type = 'date';
  dateCheck.value = data.date;
  if (dateCheck.value !== data.date || (data.date && Number.isNaN(Date.parse(`${data.date}T12:00:00`)))) invalid();

  const ids = new Set();
  const taskIds = new Map();
  let newId = 1;
  const validId = id => typeof id === 'string' && id.length > 0 && !ids.has(id);
  const restoredTasks = data.tasks.map(task => {
    if (!isObject(task) || !validId(task.id) || typeof task.name !== 'string' || !task.name.trim() ||
        typeof task.icon !== 'string' || !task.icon || typeof task.color !== 'string' ||
        !/^#[0-9a-f]{6}$/i.test(task.color)) invalid();
    ids.add(task.id);
    const id = String(newId++);
    taskIds.set(task.id, id);
    return { id, name: task.name, icon: task.icon, color: task.color };
  });
  const restoredPeople = data.people.map(person => {
    if (!isObject(person) || !validId(person.id) || typeof person.name !== 'string' || !person.name.trim() ||
        typeof person.role !== 'string' || !isObject(person.assignments)) invalid();
    ids.add(person.id);
    const assignments = {};
    Object.entries(person.assignments).forEach(([hour, taskId]) => {
      if (!/^(0|[1-9]\d*)$/.test(hour) || Number(hour) < importedStart ||
          Number(hour) >= importedEnd || !taskIds.has(taskId)) invalid();
      assignments[hour] = taskIds.get(taskId);
    });
    return { id: String(newId++), name: person.name, role: person.role, assignments };
  });
  return { date: data.date, startHour: importedStart, endHour: importedEnd, people: restoredPeople, tasks: restoredTasks, nextId: newId };
}

async function loadJson(file) {
  let imported;
  try {
    imported = parseSchedule(JSON.parse(await file.text()));
  } catch (error) {
    alert(error instanceof SyntaxError
      ? 'Filen innehåller inte giltig JSON.'
      : `Kunde inte läsa in schemat: ${error.message}`);
    return;
  }
  if (!confirm('Det aktuella schemat ersätts. Vill du fortsätta?')) return;
  people.length = 0;
  tasks.length = 0;
  imported.people.forEach(person => people.push(person));
  imported.tasks.forEach(task => tasks.push(task));
  nextId = imported.nextId;
  startHour = imported.startHour;
  endHour = imported.endHour;
  updateTimeInputs();
  dateInput.value = imported.date;
  updateDateLabel();
  render();
}

document.getElementById('time-range-form').addEventListener('submit', event => {
  event.preventDefault();
  const newStart = Number(startHourInput.value);
  const newEnd = Number(endHourInput.value);
  if (newStart >= newEnd) {
    alert('Starttiden måste vara tidigare än sluttiden.');
    return;
  }
  const outsideRange = hour => Number(hour) < newStart || Number(hour) >= newEnd;
  if (people.some(person => Object.keys(person.assignments).some(outsideRange)) &&
      !confirm('Pass utanför det nya tidsintervallet tas bort. Vill du fortsätta?')) {
    updateTimeInputs();
    return;
  }
  people.forEach(person => {
    Object.keys(person.assignments).forEach(hour => {
      if (outsideRange(hour)) delete person.assignments[hour];
    });
  });
  startHour = newStart;
  endHour = newEnd;
  render();
});

personForm.addEventListener('submit', event => {
  event.preventDefault();
  const nameInput = document.getElementById('person-name');
  const roleInput = document.getElementById('person-role');
  const name = nameInput.value.trim();
  if (!name) {
    nameInput.setCustomValidity('Ange ett namn.');
    nameInput.reportValidity();
    return;
  }
  people.push({ id: String(nextId++), name, role: roleInput.value.trim(), assignments: {} });
  personForm.reset();
  render();
  nameInput.focus();
});

taskForm.addEventListener('submit', event => {
  event.preventDefault();
  const nameInput = document.getElementById('task-name');
  const name = nameInput.value.trim();
  if (!name) {
    nameInput.setCustomValidity('Ange ett passnamn.');
    nameInput.reportValidity();
    return;
  }
  tasks.push({ id: String(nextId++), name, icon: taskIcon.value, color: document.getElementById('task-color').value });
  taskForm.reset();
  closeIconGrid();
  updateIconPreview();
  render();
  nameInput.focus();
});

['person-name', 'task-name'].forEach(id => {
  const input = document.getElementById(id);
  input.addEventListener('input', () => input.setCustomValidity(''));
});

function showTab(showStats) {
  schedulePanel.hidden = showStats;
  statsPanel.hidden = !showStats;
  scheduleTab.classList.toggle('active', !showStats);
  statsTab.classList.toggle('active', showStats);
  scheduleTab.setAttribute('aria-selected', String(!showStats));
  statsTab.setAttribute('aria-selected', String(showStats));
  scheduleTab.tabIndex = showStats ? -1 : 0;
  statsTab.tabIndex = showStats ? 0 : -1;
}

scheduleTab.addEventListener('click', () => showTab(false));
statsTab.addEventListener('click', () => showTab(true));
[scheduleTab, statsTab].forEach(tab => {
  tab.addEventListener('keydown', event => {
    if (!['ArrowLeft', 'ArrowRight', 'Home', 'End'].includes(event.key)) return;
    event.preventDefault();
    const showStats = event.key === 'End' || (event.key !== 'Home' && tab === scheduleTab);
    showTab(showStats);
    (showStats ? statsTab : scheduleTab).focus();
  });
});
dateInput.addEventListener('change', updateDateLabel);
document.getElementById('print-btn').addEventListener('click', () => window.print());
document.getElementById('save-json-btn').addEventListener('click', saveJson);
const loadJsonFile = document.getElementById('load-json-file');
document.getElementById('load-json-btn').addEventListener('click', () => loadJsonFile.click());
loadJsonFile.addEventListener('change', async () => {
  const file = loadJsonFile.files[0];
  if (file) await loadJson(file);
  loadJsonFile.value = '';
});

const now = new Date();
for (let hour = 0; hour <= 24; hour++) {
  if (hour < 24) {
    const option = element('option', '', formatTime(hour));
    option.value = String(hour);
    startHourInput.append(option);
  }
  if (hour > 0) {
    const option = element('option', '', formatTime(hour));
    option.value = String(hour);
    endHourInput.append(option);
  }
}
updateTimeInputs();
dateInput.value = `${now.getFullYear()}-${String(now.getMonth() + 1).padStart(2, '0')}-${String(now.getDate()).padStart(2, '0')}`;
updateDateLabel();
render();
