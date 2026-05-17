const STORAGE_KEY = 'habits';
const THEME_KEY = 'theme';

let habits = loadHabits();

const form = document.getElementById('add-form');
const input = document.getElementById('habit-input');
const list = document.getElementById('habit-list');
const themeToggle = document.getElementById('theme-toggle');

// Read the saved habits array from localStorage, returning [] if none exist.
function loadHabits() {
  const raw = localStorage.getItem(STORAGE_KEY);
  if (!raw) return [];
  return JSON.parse(raw);
}

// Persist the current habits array to localStorage.
function saveHabits() {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(habits));
}

// Render the full habit list into the DOM from the habits array.
function render() {
  list.innerHTML = '';
  habits.forEach((habit) => {
    const li = document.createElement('li');

    const checkbox = document.createElement('input');
    checkbox.type = 'checkbox';
    checkbox.checked = habit.done;
    checkbox.addEventListener('change', () => toggleHabit(habit.id));

    const name = document.createElement('span');
    name.textContent = habit.name;
    name.className = 'habit-name' + (habit.done ? ' habit-done' : '');

    const removeBtn = document.createElement('button');
    removeBtn.textContent = 'Remove';
    removeBtn.className = 'remove-btn';
    removeBtn.addEventListener('click', () => removeHabit(habit.id));

    li.append(checkbox, name, removeBtn);
    list.append(li);
  });
}

// Add a new habit with the given name, save, and re-render.
function addHabit(name) {
  habits.push({ id: Date.now().toString(), name, done: false });
  saveHabits();
  render();
}

// Flip the done state of the habit with the given id, save, and re-render.
function toggleHabit(id) {
  const habit = habits.find((h) => h.id === id);
  habit.done = !habit.done;
  saveHabits();
  render();
}

// Remove the habit with the given id, save, and re-render.
function removeHabit(id) {
  habits = habits.filter((h) => h.id !== id);
  saveHabits();
  render();
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const name = input.value.trim();
  if (!name) return;
  addHabit(name);
  input.value = '';
});

// Apply the given theme to the document and update the toggle button label.
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeToggle.textContent = theme === 'dark' ? 'Light mode' : 'Dark mode';
}

// Read the saved theme preference, falling back to the OS preference.
function loadTheme() {
  const saved = localStorage.getItem(THEME_KEY);
  if (saved === 'dark' || saved === 'light') return saved;
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

// Flip between light and dark, persist the choice, and re-apply.
function toggleTheme() {
  const next = document.documentElement.dataset.theme === 'dark' ? 'light' : 'dark';
  localStorage.setItem(THEME_KEY, next);
  applyTheme(next);
}

themeToggle.addEventListener('click', toggleTheme);
applyTheme(loadTheme());

render();
