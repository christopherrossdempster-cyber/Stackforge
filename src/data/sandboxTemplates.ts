export interface SandboxTemplate {
  id: string;
  title: string;
  description: string;
  html: string;
  css: string;
  js: string;
}

export const SANDBOX_TEMPLATES: SandboxTemplate[] = [
  {
    id: 'interactive-counter',
    title: 'Interactive Habit Counter',
    description: 'Clean state-driven counter with increment, reset, and console logging.',
    html: `<main class="card">
  <p class="kicker">Daily Habit · Today</p>
  <h1>Deep Focus Sessions</h1>
  <div class="value" id="count">0</div>
  <p class="status" id="status">Start your first 25-minute block.</p>
  <div class="actions">
    <button id="add" class="primary">Log session</button>
    <button id="reset">Reset</button>
  </div>
</main>`,
    css: `* { box-sizing: border-box; }
body {
  margin: 0;
  min-height: 100vh;
  display: grid;
  place-items: center;
  padding: 24px;
  font-family: system-ui, -apple-system, sans-serif;
  background: #f8fafc;
  color: #0f172a;
}
.card {
  width: 100%;
  max-width: 360px;
  background: #ffffff;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 24px;
}
.kicker { font-size: 12px; color: #64748b; margin: 0 0 6px; }
h1 { font-size: 20px; margin: 0; }
.value {
  font-size: 52px;
  font-weight: 700;
  margin: 14px 0 6px;
  font-variant-numeric: tabular-nums;
}
.status { font-size: 14px; color: #475569; margin: 0 0 20px; }
.actions { display: flex; gap: 8px; }
button {
  padding: 9px 16px;
  border-radius: 8px;
  border: 1px solid #cbd5e1;
  background: #ffffff;
  color: #0f172a;
  font-size: 14px;
  font-weight: 600;
  cursor: pointer;
}
button.primary {
  background: #1d4ed8;
  border-color: #1d4ed8;
  color: #ffffff;
}
button.primary:hover { background: #1e40af; }`,
    js: `let sessions = 0;

const countEl = document.querySelector('#count');
const statusEl = document.querySelector('#status');
const addBtn = document.querySelector('#add');
const resetBtn = document.querySelector('#reset');

function render() {
  countEl.textContent = String(sessions);
  statusEl.textContent =
    sessions === 0
      ? 'Start your first 25-minute block.'
      : sessions < 3
      ? \`Nice momentum — \${sessions * 25} minutes logged.\`
      : \`Target reached — \${sessions * 25} minutes focused!\`;
}

addBtn.addEventListener('click', () => {
  sessions += 1;
  console.log('Session logged. Total:', sessions);
  render();
});

resetBtn.addEventListener('click', () => {
  sessions = 0;
  console.log('Counter reset');
  render();
});

render();`,
  },
  {
    id: 'expense-calc',
    title: 'Expense Split Calculator',
    description: 'Real-time form input reading, math formatting, and validation.',
    html: `<section class="panel">
  <h1>Split a Bill</h1>
  <label>
    Total amount ($)
    <input id="amount" type="number" value="84" min="0" step="0.5" />
  </label>
  <label>
    People
    <input id="people" type="number" value="3" min="1" max="50" />
  </label>
  <label>
    Tip (%)
    <input id="tip" type="number" value="15" min="0" max="50" />
  </label>
  <div class="result">
    <span>Each person pays</span>
    <strong id="per-person">$0.00</strong>
  </div>
</section>`,
    css: `* { box-sizing: border-box; }
body {
  margin: 0;
  padding: 24px;
  font-family: system-ui, sans-serif;
  background: #f8fafc;
  color: #0f172a;
}
.panel {
  max-width: 340px;
  margin: 0 auto;
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 24px;
  display: grid;
  gap: 14px;
}
h1 { font-size: 20px; margin: 0 0 4px; }
label { display: grid; gap: 6px; font-size: 13px; color: #475569; font-weight: 500; }
input {
  padding: 9px 12px;
  border: 1px solid #cbd5e1;
  border-radius: 8px;
  font-size: 15px;
  font-variant-numeric: tabular-nums;
}
.result {
  border-top: 1px solid #e2e8f0;
  padding-top: 14px;
  display: flex;
  justify-content: space-between;
  align-items: baseline;
}
.result span { font-size: 13px; color: #64748b; }
.result strong { font-size: 26px; font-variant-numeric: tabular-nums; color: #1d4ed8; }`,
    js: `const amountEl = document.querySelector('#amount');
const peopleEl = document.querySelector('#people');
const tipEl = document.querySelector('#tip');
const outEl = document.querySelector('#per-person');

function update() {
  const amount = Math.max(0, Number(amountEl.value) || 0);
  const people = Math.max(1, Number(peopleEl.value) || 1);
  const tip = Math.max(0, Number(tipEl.value) || 0);

  const total = amount * (1 + tip / 100);
  const each = total / people;
  outEl.textContent = '$' + each.toFixed(2);
  console.log(\`Total $\${total.toFixed(2)} ÷ \${people} = $\${each.toFixed(2)}\`);
}

[amountEl, peopleEl, tipEl].forEach((el) => el.addEventListener('input', update));
update();`,
  },
  {
    id: 'task-filter-board',
    title: 'Filterable Task Board',
    description: 'Practice adding items, toggling completion, and filtering derived state.',
    html: `<div class="app">
  <header>
    <h1>Launch Checklist</h1>
    <div class="filters">
      <button data-filter="all" class="active">All</button>
      <button data-filter="open">Open</button>
      <button data-filter="done">Done</button>
    </div>
  </header>
  <form id="form">
    <input id="input" placeholder="Add a launch task..." />
    <button type="submit" class="add">Add</button>
  </form>
  <ul id="list"></ul>
</div>`,
    css: `* { box-sizing: border-box; }
body { margin: 0; padding: 24px; font-family: system-ui, sans-serif; background: #f8fafc; color: #0f172a; }
.app { max-width: 460px; margin: 0 auto; background: white; border: 1px solid #e2e8f0; border-radius: 12px; padding: 20px; }
header { display: flex; justify-content: space-between; align-items: center; margin-bottom: 14px; gap: 12px; }
h1 { font-size: 18px; margin: 0; }
.filters { display: flex; gap: 4px; background: #f1f5f9; padding: 3px; border-radius: 8px; }
.filters button { border: none; background: transparent; padding: 5px 10px; font-size: 12px; border-radius: 6px; cursor: pointer; color: #475569; }
.filters button.active { background: white; color: #0f172a; font-weight: 600; }
form { display: flex; gap: 8px; margin-bottom: 14px; }
input { flex: 1; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 8px; font-size: 14px; }
.add { background: #0f172a; color: white; border: none; padding: 8px 14px; border-radius: 8px; font-weight: 600; cursor: pointer; }
ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 8px; }
li { display: flex; align-items: center; gap: 10px; padding: 9px 12px; border: 1px solid #e2e8f0; border-radius: 8px; font-size: 14px; cursor: pointer; }
li.done { color: #64748b; text-decoration: line-through; background: #f8fafc; }`,
    js: `let filter = 'all';
let tasks = [
  { id: 1, title: 'Set up .gitignore', done: true },
  { id: 2, title: 'Verify security rules', done: false },
  { id: 3, title: 'Test production build', done: false },
];

const list = document.querySelector('#list');
const form = document.querySelector('#form');
const input = document.querySelector('#input');

function render() {
  const visible = tasks.filter((t) =>
    filter === 'all' ? true : filter === 'done' ? t.done : !t.done
  );
  list.innerHTML = '';
  visible.forEach((task) => {
    const li = document.createElement('li');
    li.className = task.done ? 'done' : '';
    li.textContent = (task.done ? '✓ ' : '○ ') + task.title;
    li.onclick = () => {
      task.done = !task.done;
      render();
    };
    list.appendChild(li);
  });
}

form.addEventListener('submit', (e) => {
  e.preventDefault();
  const title = input.value.trim();
  if (!title) return;
  tasks.push({ id: Date.now(), title, done: false });
  input.value = '';
  console.log('Added task:', title);
  render();
});

document.querySelectorAll('.filters button').forEach((btn) => {
  btn.addEventListener('click', () => {
    filter = btn.dataset.filter;
    document.querySelectorAll('.filters button').forEach((b) => b.classList.toggle('active', b === btn));
    render();
  });
});

render();`,
  },
  {
    id: 'blank-starter',
    title: 'Blank Starter',
    description: 'Start fresh with a clean minimal HTML, CSS, and JS canvas.',
    html: `<main class="wrap">
  <h1>Start building</h1>
  <p>Edit HTML, CSS, or JavaScript on the left to see live results here.</p>
</main>`,
    css: `body {
  font-family: system-ui, sans-serif;
  margin: 0;
  padding: 32px;
  background: #f8fafc;
  color: #0f172a;
}
.wrap {
  max-width: 480px;
  margin: 0 auto;
  background: white;
  border: 1px solid #e2e8f0;
  border-radius: 12px;
  padding: 28px;
}
h1 { margin: 0 0 8px; font-size: 24px; }
p { margin: 0; color: #475569; line-height: 1.6; }`,
    js: `console.log('Sandbox ready.');`,
  },
];
