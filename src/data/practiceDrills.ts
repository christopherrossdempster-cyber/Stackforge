export interface DrillCheck {
  id: string;
  label: string;
  test: (code: string) => boolean;
}

export interface PracticeDrill {
  id: string;
  number: string;
  title: string;
  language: 'html' | 'js' | 'python' | 'sql';
  difficulty: 'First Steps' | 'Building Fluency' | 'Independent';
  summary: string;
  goal: string;
  requirements: string[];
  progressiveHints: [string, string, string];
  checks: DrillCheck[];
  solutionCode: string;
  noteAfterSolving: string;
}

export const PRACTICE_DRILLS: PracticeDrill[] = [
  {
    id: 'drill-profile-card',
    number: '01',
    title: 'Semantic Profile Card',
    language: 'html',
    difficulty: 'First Steps',
    summary: 'Write a clean HTML card from a completely blank editor.',
    goal: 'Create a simple profile card containing a main landmark, a heading with a name, a short bio paragraph, and a clickable button.',
    requirements: [
      'Wrap the card inside a <main> element',
      'Include an <h1> heading with any name',
      'Add a short <p> bio sentence',
      'Include a real <button> element',
    ],
    progressiveHints: [
      'Start with the four semantic tags stacked top to bottom: main, h1, p, and button.',
      'Remember every opening tag like <main> needs a matching closing tag like </main>.',
      'Example skeleton: <main><h1>Your Name</h1><p>Learning to build apps.</p><button type="button">Follow</button></main>',
    ],
    checks: [
      { id: 'main', label: 'Uses <main> landmark', test: (c) => /<main[\s>]/i.test(c) && /<\/main>/i.test(c) },
      { id: 'h1', label: 'Includes <h1> heading', test: (c) => /<h1[\s>].+<\/h1>/is.test(c) },
      { id: 'p', label: 'Includes <p> paragraph', test: (c) => /<p[\s>].+<\/p>/is.test(c) },
      { id: 'btn', label: 'Includes <button> element', test: (c) => /<button[\s>].+<\/button>/is.test(c) },
    ],
    solutionCode: `<style>
  body { font-family: system-ui, sans-serif; padding: 28px; background: #f8fafc; color: #0f172a; }
  main { max-width: 340px; background: white; border: 1px solid #e2e8f0; border-radius: 12px; padding: 24px; }
  h1 { margin: 0 0 8px; font-size: 22px; }
  p { margin: 0 0 18px; color: #475569; font-size: 14px; line-height: 1.5; }
  button { background: #1d4ed8; color: white; border: none; padding: 9px 16px; border-radius: 8px; font-weight: 600; cursor: pointer; }
</style>

<main>
  <h1>Sam Patel</h1>
  <p>Learning to build clean web apps from scratch, one small project at a time.</p>
  <button type="button">Say hello</button>
</main>`,
    noteAfterSolving: 'You built a clean accessible card without copying a template. Try adding an <a> link or border style next.',
  },
  {
    id: 'drill-greeting-vars',
    number: '02',
    title: 'Variables & Greeting Message',
    language: 'js',
    difficulty: 'First Steps',
    summary: 'Store values in labeled variables and log a combined message.',
    goal: 'Create a constant name, a changeable score starting at 0, increase score by 1, and print a message containing both.',
    requirements: [
      'Declare a const variable (e.g. const name = "Alex")',
      'Declare a let variable for score (e.g. let score = 0)',
      'Update score so it increases',
      'Log the result using console.log()',
    ],
    progressiveHints: [
      'Use const for values that never get reassigned, and let for numbers that change.',
      'To increase a variable by 1, write score = score + 1; (or score += 1;).',
      'Print both with: console.log(name, "score:", score);',
    ],
    checks: [
      { id: 'const', label: 'Declares a const variable', test: (c) => /\bconst\s+[a-zA-Z_$][\w$]*\s*=/.test(c) },
      { id: 'let', label: 'Declares a let variable', test: (c) => /\blet\s+[a-zA-Z_$][\w$]*\s*=/.test(c) },
      { id: 'update', label: 'Updates the variable value', test: (c) => /(\+=|\+\+|[a-zA-Z_$][\w$]*\s*=\s*[a-zA-Z_$][\w$]*\s*\+)/.test(c) },
      { id: 'log', label: 'Prints output with console.log()', test: (c) => /console\.log\s*\(/.test(c) },
    ],
    solutionCode: `const name = 'Alex';
let score = 0;

score = score + 1;

console.log('Player:', name);
console.log('Current score:', score);`,
    noteAfterSolving: 'Notice how natural const vs let feels once you write it yourself.',
  },
  {
    id: 'drill-pass-retry',
    number: '03',
    title: 'Pass or Retry Function',
    language: 'js',
    difficulty: 'First Steps',
    summary: 'Write a reusable decision function with if / else and return.',
    goal: 'Write a function called checkScore that takes a score number, returns "Pass" when score >= 70, and returns "Retry" otherwise. Then log two test calls.',
    requirements: [
      'Define function checkScore(score)',
      'Use if and else to compare score >= 70',
      'Use return to send back "Pass" or "Retry"',
      'Call console.log(checkScore(...)) at least twice',
    ],
    progressiveHints: [
      'Start with: function checkScore(score) { } and put your decision inside the curly braces.',
      'Inside the function: if (score >= 70) { return "Pass"; } else { return "Retry"; }',
      'Test both branches below the function: console.log(checkScore(85)); and console.log(checkScore(50));',
    ],
    checks: [
      { id: 'fn', label: 'Defines checkScore function', test: (c) => /function\s+checkScore\s*\(/.test(c) || /const\s+checkScore\s*=/.test(c) },
      { id: 'ifelse', label: 'Uses if / else logic', test: (c) => /\bif\s*\(/.test(c) && /\belse\b/.test(c) },
      { id: 'ret', label: 'Returns "Pass" and "Retry"', test: (c) => /return/.test(c) && /pass/i.test(c) && /retry/i.test(c) },
      { id: 'call', label: 'Tests function with console.log', test: (c) => (c.match(/checkScore\s*\(/g) || []).length >= 3 || (c.match(/console\.log\s*\(/g) || []).length >= 2 },
    ],
    solutionCode: `function checkScore(score) {
  if (score >= 70) {
    return 'Pass';
  } else {
    return 'Retry';
  }
}

console.log('Score 85:', checkScore(85));
console.log('Score 55:', checkScore(55));`,
    noteAfterSolving: 'Testing both the passing and failing cases is a real engineering habit called boundary testing.',
  },
  {
    id: 'drill-grid-row',
    number: '04',
    title: 'Responsive Two-Column Grid',
    language: 'html',
    difficulty: 'First Steps',
    summary: 'Lay out cards cleanly with CSS Grid and spacing.',
    goal: 'Create a <section> container styled with display: grid and at least two child card elements separated by gap.',
    requirements: [
      'Add a <style> block using display: grid',
      'Define grid-template-columns with repeat() or 1fr',
      'Use gap for even spacing between cards',
      'Render at least 2 card boxes inside the grid container',
    ],
    progressiveHints: [
      'Create a class like .grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(160px, 1fr)); gap: 12px; }',
      'In HTML, put <section class="grid"> around two or more <div class="card"> elements.',
      'Style .card with background: white; border: 1px solid #e2e8f0; padding: 16px; border-radius: 10px;',
    ],
    checks: [
      { id: 'grid', label: 'Uses display: grid', test: (c) => /display\s*:\s*grid/i.test(c) },
      { id: 'cols', label: 'Defines grid-template-columns', test: (c) => /grid-template-columns\s*:/i.test(c) },
      { id: 'gap', label: 'Sets gap spacing', test: (c) => /gap\s*:/i.test(c) },
      { id: 'cards', label: 'Includes at least 2 cards', test: (c) => (c.match(/<(div|article)\b/gi) || []).length >= 2 },
    ],
    solutionCode: `<style>
  body { font-family: system-ui, sans-serif; padding: 24px; background: #f8fafc; color: #0f172a; }
  .grid {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(160px, 1fr));
    gap: 12px;
  }
  .card {
    background: white;
    border: 1px solid #e2e8f0;
    border-radius: 10px;
    padding: 18px;
  }
  h2 { font-size: 16px; margin: 0 0 6px; }
  p { font-size: 13px; color: #475569; margin: 0; }
</style>

<section class="grid">
  <article class="card">
    <h2>Frontend</h2>
    <p>Everything users see and interact with.</p>
  </article>
  <article class="card">
    <h2>Backend</h2>
    <p>Server logic, auth checks, and database storage.</p>
  </article>
</section>`,
    noteAfterSolving: 'Try adding a 3rd card and resizing your window to see CSS Grid automatically wrap.',
  },
  {
    id: 'drill-click-counter',
    number: '05',
    title: 'Interactive Click Counter',
    language: 'html',
    difficulty: 'Building Fluency',
    summary: 'Connect HTML, a JS variable, and a click event from scratch.',
    goal: 'Build a counter displaying 0 on screen and a button that adds 1 every time it is clicked, updating the display safely with textContent.',
    requirements: [
      'Show the number in an HTML element (like <p id="count">0</p>)',
      'Add a <button> to increment the count',
      'Track count in a let variable inside <script>',
      'Update the element using addEventListener and textContent',
    ],
    progressiveHints: [
      'First write the plain HTML: <p id="count">0</p> and <button id="inc">+1</button>.',
      'In <script>, grab both elements using document.querySelector("#count") and document.querySelector("#inc").',
      'Attach inc.addEventListener("click", () => { count += 1; countEl.textContent = count; });',
    ],
    checks: [
      { id: 'let', label: 'Tracks count with let variable', test: (c) => /\blet\s+\w+\s*=\s*0/.test(c) },
      { id: 'script', label: 'Uses <script> block', test: (c) => /<script[\s>]/i.test(c) },
      { id: 'event', label: 'Attaches addEventListener("click")', test: (c) => /addEventListener\s*\(\s*['"]click['"]/.test(c) },
      { id: 'text', label: 'Updates UI safely with textContent', test: (c) => /textContent/.test(c) },
    ],
    solutionCode: `<style>
  body { font-family: system-ui, sans-serif; padding: 28px; background: #f8fafc; color: #0f172a; }
  .box { background: white; border: 1px solid #e2e8f0; border-radius: 12px; padding: 24px; max-width: 260px; }
  #count { font-size: 42px; font-weight: 700; margin: 8px 0 16px; font-variant-numeric: tabular-nums; }
  button { background: #1d4ed8; color: white; border: none; padding: 9px 18px; border-radius: 8px; font-weight: 600; cursor: pointer; }
</style>

<div class="box">
  <p style="margin:0;font-size:13px;color:#64748b;">Count</p>
  <p id="count">0</p>
  <button id="inc" type="button">Add 1</button>
</div>

<script>
  let count = 0;
  const countEl = document.querySelector('#count');
  const btn = document.querySelector('#inc');

  btn.addEventListener('click', () => {
    count = count + 1;
    countEl.textContent = String(count);
  });
</script>`,
    noteAfterSolving: 'Now try adding a second button that resets count back to 0!',
  },
  {
    id: 'drill-filter-total',
    number: '06',
    title: 'Filter & Total Expenses',
    language: 'js',
    difficulty: 'Building Fluency',
    summary: 'Combine filter() and reduce() without copying a starter file.',
    goal: 'Define an array of 3+ expense objects (title, amount, paid), filter to unpaid ones, sum their amounts with reduce(), and print the total.',
    requirements: [
      'Create an array of objects with amount and paid properties',
      'Use .filter() to keep only unpaid items',
      'Use .reduce() starting at 0 to compute the sum',
      'Print the total using console.log()',
    ],
    progressiveHints: [
      'An expense object looks like { title: "Hosting", amount: 12, paid: false }.',
      'Filter unpaid items with: const unpaid = items.filter((item) => !item.paid);',
      'Sum amounts with: const total = unpaid.reduce((sum, item) => sum + item.amount, 0);',
    ],
    checks: [
      { id: 'arr', label: 'Defines array of expense objects', test: (c) => /\[[\s\S]*\{[\s\S]*amount/.test(c) },
      { id: 'filter', label: 'Uses .filter()', test: (c) => /\.filter\s*\(/.test(c) },
      { id: 'reduce', label: 'Uses .reduce()', test: (c) => /\.reduce\s*\(/.test(c) },
      { id: 'log', label: 'Logs total with console.log()', test: (c) => /console\.log\s*\(/.test(c) },
    ],
    solutionCode: `const expenses = [
  { title: 'Domain', amount: 14, paid: true },
  { title: 'Hosting', amount: 20, paid: false },
  { title: 'Fonts', amount: 15, paid: false },
];

const unpaid = expenses.filter((item) => !item.paid);
const totalDue = unpaid.reduce((sum, item) => sum + item.amount, 0);

console.log('Unpaid count:', unpaid.length);
console.log('Total due: $' + totalDue);`,
    noteAfterSolving: 'Filter → reduce is the pattern behind almost every invoice, cart, and budget total.',
  },
  {
    id: 'drill-async-loader',
    number: '07',
    title: 'Safe Async Loader',
    language: 'js',
    difficulty: 'Building Fluency',
    summary: 'Handle loading, success, and error states from scratch.',
    goal: 'Write an async function loadData() that uses try, catch, and finally so loading always finishes cleanly even when an error happens.',
    requirements: [
      'Declare an async function',
      'Include try, catch, and finally blocks',
      'Log a message inside catch (error)',
      'Reset a loading variable to false in finally',
    ],
    progressiveHints: [
      'Start with let isLoading = true; before try { ... }.',
      'Inside try, use await Promise.resolve("ok") or throw new Error("Network issue") to test catching.',
      'In finally, set isLoading = false; and console.log("Done loading:", isLoading);.',
    ],
    checks: [
      { id: 'async', label: 'Uses async function', test: (c) => /\basync\b/.test(c) },
      { id: 'try', label: 'Has try block', test: (c) => /\btry\s*\{/.test(c) },
      { id: 'catch', label: 'Has catch block', test: (c) => /\bcatch\s*\(/.test(c) },
      { id: 'finally', label: 'Has finally block', test: (c) => /\bfinally\s*\{/.test(c) },
    ],
    solutionCode: `async function loadData(shouldFail = false) {
  let isLoading = true;
  console.log('Loading:', isLoading);

  try {
    await new Promise((r) => setTimeout(r, 150));
    if (shouldFail) throw new Error('Connection lost');
    console.log('Success: data loaded');
  } catch (error) {
    console.log('Friendly error:', error.message);
  } finally {
    isLoading = false;
    console.log('Loading:', isLoading);
  }
}

loadData(true);`,
    noteAfterSolving: 'Now flip loadData(true) to loadData(false) and watch both paths behave cleanly.',
  },
  {
    id: 'drill-safe-form',
    number: '08',
    title: 'Safe List Adder Form',
    language: 'html',
    difficulty: 'Independent',
    summary: 'Build a real interactive form that validates empty input and avoids XSS.',
    goal: 'Create a <form> with a text <input>, submit <button>, and <ul>. When submitted, prevent page reload, ignore blank entries, and append the text safely using textContent.',
    requirements: [
      'Include <form>, <input>, <button>, and <ul>',
      'Call event.preventDefault() on submit',
      'Use .trim() to ignore empty spaces',
      'Create <li> and assign text with textContent',
    ],
    progressiveHints: [
      'Listen to the form’s "submit" event (not just button click) so pressing Enter works too.',
      'Grab const text = input.value.trim(); if (!text) return;',
      'Use const li = document.createElement("li"); li.textContent = text; list.appendChild(li);',
    ],
    checks: [
      { id: 'form', label: 'Has form, input, button, and ul', test: (c) => /<form/i.test(c) && /<input/i.test(c) && /<ul/i.test(c) },
      { id: 'prevent', label: 'Prevents default page reload', test: (c) => /preventDefault\s*\(/.test(c) },
      { id: 'trim', label: 'Trims empty whitespace', test: (c) => /\.trim\s*\(/.test(c) },
      { id: 'safe', label: 'Uses textContent (no raw innerHTML)', test: (c) => /textContent/.test(c) && !/innerHTML\s*=\s*text/.test(c) },
    ],
    solutionCode: `<style>
  body { font-family: system-ui, sans-serif; padding: 24px; background: #f8fafc; color: #0f172a; }
  form { display: flex; gap: 8px; margin-bottom: 14px; }
  input { flex: 1; padding: 9px 12px; border: 1px solid #cbd5e1; border-radius: 8px; }
  button { background: #0f172a; color: white; border: none; padding: 9px 16px; border-radius: 8px; font-weight: 600; cursor: pointer; }
  ul { padding-left: 18px; display: grid; gap: 6px; }
</style>

<form id="f">
  <input id="inp" type="text" placeholder="Add an item..." />
  <button type="submit">Add</button>
</form>
<ul id="list"></ul>

<script>
  const form = document.querySelector('#f');
  const input = document.querySelector('#inp');
  const list = document.querySelector('#list');

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const text = input.value.trim();
    if (!text) return;
    const li = document.createElement('li');
    li.textContent = text;
    list.appendChild(li);
    input.value = '';
  });
</script>`,
    noteAfterSolving: 'You just built the core interaction pattern behind notes apps, shopping lists, and task trackers.',
  },
  {
    id: 'drill-python-summary',
    number: '09',
    title: 'Python Summary Loop',
    language: 'python',
    difficulty: 'Building Fluency',
    summary: 'Write a clean indented Python loop and function from scratch.',
    goal: 'Create a list of at least 2 items, define a helper function with def, loop through the list with for, and print() each item.',
    requirements: [
      'Create a Python list using square brackets [...]',
      'Define a function with def',
      'Loop over your list using for ... in ...:',
      'Output results with print()',
    ],
    progressiveHints: [
      'In Python there are no curly braces or semicolons — end def and for lines with a colon :.',
      'Indent the lines inside def and for by 4 spaces.',
      'Example: for item in items:\n    print(format_item(item))',
    ],
    checks: [
      { id: 'list', label: 'Defines a list [...]', test: (c) => /=\s*\[/.test(c) },
      { id: 'def', label: 'Defines a function with def', test: (c) => /\bdef\s+\w+\s*\(/.test(c) },
      { id: 'for', label: 'Uses a for ... in ...: loop', test: (c) => /\bfor\s+\w+\s+in\s+/.test(c) },
      { id: 'print', label: 'Outputs with print()', test: (c) => /print\s*\(/.test(c) },
    ],
    solutionCode: `items = ["HTML card", "JS counter", "SQL query"]

def format_step(label):
    return f"Practiced: {label}"

for item in items:
    print(format_step(item))`,
    noteAfterSolving: 'Save this locally as practice.py and run python3 practice.py in your terminal to execute it for real.',
  },
  {
    id: 'drill-sql-unpaid',
    number: '10',
    title: 'SQL Filtered Query',
    language: 'sql',
    difficulty: 'Independent',
    summary: 'Write a complete safe SQL SELECT query from memory.',
    goal: 'Write a SQL query selecting title, category, and amount from expenses where paid = false, sorted by amount descending, limited to 5 rows.',
    requirements: [
      'SELECT title, category, amount',
      'FROM expenses',
      'WHERE paid = false',
      'ORDER BY amount DESC and LIMIT 5',
    ],
    progressiveHints: [
      'SQL clauses always stay in this order: SELECT -> FROM -> WHERE -> ORDER BY -> LIMIT.',
      'Use DESC after ORDER BY amount to put largest numbers at the top.',
      'End the query cleanly with a semicolon ;.',
    ],
    checks: [
      { id: 'sel', label: 'Includes SELECT columns', test: (c) => /select\s+/i.test(c) && /title/i.test(c) && /amount/i.test(c) },
      { id: 'from', label: 'Reads FROM expenses', test: (c) => /from\s+expenses/i.test(c) },
      { id: 'where', label: 'Filters WHERE paid = false', test: (c) => /where\s+paid\s*=\s*false/i.test(c) },
      { id: 'sort', label: 'Uses ORDER BY amount DESC + LIMIT', test: (c) => /order\s+by\s+amount\s+desc/i.test(c) && /limit\s+\d+/i.test(c) },
    ],
    solutionCode: `SELECT title, category, amount
FROM expenses
WHERE paid = false
ORDER BY amount DESC
LIMIT 5;`,
    noteAfterSolving: 'Remember: always filter with WHERE and cap with LIMIT so real production tables stay fast.',
  },
];
