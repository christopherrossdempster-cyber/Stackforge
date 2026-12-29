import trackFoundationsImg from '../assets/images/track_foundations_1798580109466.jpg';
import trackBackendImg from '../assets/images/track_backend_architecture_1798580110360.jpg';
import trackDeploymentImg from '../assets/images/track_deployment_launch_1798580109405.jpg';

export interface LessonChallenge {
  prompt: string;
  hint: string;
  checkLabel: string;
  requiredTokens: string[];
}

export interface KeyTerm {
  term: string;
  meaning: string;
}

export interface Lesson {
  id: string;
  trackId: string;
  number: string;
  title: string;
  duration: string;
  summary: string;
  objective: string;
  analogy: string;
  howItWorks: string;
  whyItWorks: string;
  keyTerms: KeyTerm[];
  realAppNote: string;
  concepts: { heading: string; body: string }[];
  starterCode: string;
  mode: 'html' | 'js' | 'config' | 'python' | 'sql';
  challenge: LessonChallenge;
}

export interface Track {
  id: string;
  number: string;
  title: string;
  subtitle: string;
  description: string;
  image?: string;
  imageAlt?: string;
  visualType:
    | 'image'
    | 'react-diagram'
    | 'web-basics-diagram'
    | 'python-sql-diagram'
    | 'prompting-diagram';
  lessons: Lesson[];
}

export const CURRICULUM_TRACKS: Track[] = [
  {
    id: 'start-from-zero',
    number: '00',
    title: 'Start From Zero',
    subtitle: 'How Apps Work & Your Very First Code',
    description:
      'Never coded before? Start here. Learn what browsers, servers, databases, variables, functions, and errors actually are — using plain English and everyday analogies before touching complex tools.',
    visualType: 'web-basics-diagram',
    lessons: [
      {
        id: 'how-the-web-works',
        trackId: 'start-from-zero',
        number: '0.1',
        title: 'How the Web & Apps Actually Work',
        duration: '12 min',
        summary: 'Understand the browser, server, database, and what HTML, CSS, and JavaScript each do.',
        objective: 'See how a single web page splits into structure (HTML), appearance (CSS), and behavior (JavaScript).',
        analogy:
          'Think of a web app like a restaurant. The dining room you see is the Frontend (running in your browser). The kitchen behind the door is the Backend (a server). The pantry that remembers ingredients overnight is the Database. The waiter carrying orders back and forth is the API.',
        howItWorks:
          'When you type a web address and press Enter, your browser asks a server over the internet for the page files. The server sends back HTML (the words and buttons), CSS (the colors and layout), and JavaScript (the interactive rules). Your browser reads those files top to bottom and draws the app on your screen.',
        whyItWorks:
          'Splitting an app into three clear jobs (structure, style, behavior) keeps code easy to change. You can redesign the colors in CSS without accidentally breaking a button click in JavaScript.',
        keyTerms: [
          { term: 'Browser', meaning: 'The app (Chrome, Safari, Firefox) that turns code files into a visual page.' },
          { term: 'Server', meaning: 'An always-on computer that receives requests and sends back pages or data.' },
          { term: 'Database', meaning: 'Permanent storage so notes, logins, and lists stay saved after refresh.' },
          { term: 'API', meaning: 'The messenger doorway letting the browser request or save data on the server.' },
        ],
        realAppNote:
          'Every modern website — from a small recipe blog to an online bank — follows this exact same browser → server → database conversation.',
        concepts: [
          {
            heading: 'Try changing the page live',
            body: 'Look at the code on the left. Inside <h1> is the heading, inside <style> are the colors, and inside <script> is what happens when you click the button. Press "Run code" after any edit to watch the browser redraw it.',
          },
          {
            heading: 'Nothing breaks permanently',
            body: 'You cannot hurt your computer in this editor. If something looks weird, just click Reset and try again — experimenting is how you learn fastest.',
          },
        ],
        mode: 'html',
        starterCode: `<!-- 1. CSS controls how the page looks -->
<style>
  body { font-family: system-ui, sans-serif; padding: 24px; background: #f8fafc; color: #0f172a; }
  .box { background: white; border: 1px solid #e2e8f0; border-radius: 10px; padding: 20px; max-width: 400px; }
  button { background: #1d4ed8; color: white; border: none; padding: 10px 16px; border-radius: 8px; font-weight: 600; cursor: pointer; }
</style>

<!-- 2. HTML defines what appears on the page -->
<div class="box">
  <h1>Hello, I built this page</h1>
  <p id="message">Click the button below to watch JavaScript respond.</p>
  <button id="greet-btn" type="button">Send a greeting</button>
</div>

<!-- 3. JavaScript controls how the page reacts -->
<script>
  const button = document.querySelector('#greet-btn');
  const message = document.querySelector('#message');

  button.addEventListener('click', () => {
    message.textContent = 'JavaScript just updated this text without refreshing the page!';
    console.log('Button was clicked.');
  });
</script>`,
        challenge: {
          prompt: 'Change the text inside <h1> to your own greeting (like "My first app") and change the message shown when the button is clicked.',
          hint: 'Edit the text between <h1> and </h1>, and between the quotes after message.textContent =.',
          checkLabel: 'Check my edit',
          requiredTokens: ['<h1>', '</h1>', 'message.textContent'],
        },
      },
      {
        id: 'variables-and-values',
        trackId: 'start-from-zero',
        number: '0.2',
        title: 'Variables & Values (Boxes With Labels)',
        duration: '12 min',
        summary: 'Learn how code remembers names, numbers, and yes/no flags using const and let.',
        objective: 'Create labeled variables, update a changeable value, and print results to the console.',
        analogy:
          'Imagine labeled moving boxes on a shelf. A box labeled userName holds the text "Sam". A box labeled score holds the number 0. Instead of memorizing where information lives in computer memory, you just ask for it by its label.',
        howItWorks:
          'Write const when a value should stay fixed (like a user’s birthday or an app title), and let when the value will change later (like a counter or cart total). Text always goes inside quotes ("Sam"), numbers stay bare (42), and yes/no answers are booleans (true or false).',
        whyItWorks:
          'Storing values in variables prevents repetition and accidental edits. Using const by default signals to you (and anyone reading your code later) that a value will not secretly change halfway down the file.',
        keyTerms: [
          { term: 'Variable', meaning: 'A named container holding one piece of data in memory.' },
          { term: 'String', meaning: 'Text wrapped in quotes, like "Coffee" or "Hello".' },
          { term: 'Number', meaning: 'A plain numeric value you can do math with, like 12 or 4.5.' },
          { term: 'Boolean', meaning: 'A strict yes/no switch: either true or false.' },
        ],
        realAppNote:
          'Every time an app remembers your name, counts unread messages, or checks whether you are signed in (isSignedIn = true), it is reading variables.',
        concepts: [
          {
            heading: 'What console.log() does',
            body: 'console.log(...) prints a message into the developer output panel so you can peek inside your variables and verify what your code actually holds.',
          },
          {
            heading: 'The = sign means "store inside"',
            body: 'In everyday math = means "equals." In JavaScript, let count = 1 means "take the number 1 and store it inside the box labeled count."',
          },
        ],
        mode: 'js',
        starterCode: `// const = value will NOT be reassigned
const learnerName = 'Alex';
const isBeginner = true;

// let = value CAN change later
let lessonsFinished = 1;
lessonsFinished = lessonsFinished + 1;

console.log('Learner:', learnerName);
console.log('Starting from zero?', isBeginner);
console.log('Lessons finished:', lessonsFinished);`,
        challenge: {
          prompt: 'Add a new variable called favoriteApp (a string in quotes) and print it with console.log().',
          hint: 'Write: const favoriteApp = "Notes"; and then console.log("Goal app:", favoriteApp);',
          checkLabel: 'Verify new variable',
          requiredTokens: ['favoriteApp', 'console.log'],
        },
      },
      {
        id: 'decisions-and-functions',
        trackId: 'start-from-zero',
        number: '0.3',
        title: 'Decisions (if/else) & Reusable Functions',
        duration: '15 min',
        summary: 'Teach your code to make choices and package repeatable steps like a recipe card.',
        objective: 'Write a simple function that accepts an input and uses if/else to return the right message.',
        analogy:
          'An if/else statement is a fork in a road ("if it is raining, take an umbrella; else, wear sunglasses"). A function is a recipe card: you write the steps once, give it a name, and hand it different ingredients whenever you want a result.',
        howItWorks:
          'When JavaScript hits if (condition), it checks whether the condition is true or false. Only the matching curly-brace block { ... } runs. When you wrap code inside function makeGreeting(name) { ... }, nothing runs yet until you call makeGreeting("Sam").',
        whyItWorks:
          'Without functions, you would have to copy and paste the same instructions everywhere. Functions keep apps small, readable, and easy to fix in one single place.',
        keyTerms: [
          { term: 'if / else', meaning: 'Logic that runs one block of code when true, and another when false.' },
          { term: 'Function', meaning: 'A named, reusable set of instructions you can call anytime.' },
          { term: 'Parameter', meaning: 'An input placeholder listed inside the function parentheses.' },
          { term: 'return', meaning: 'Hands the finished answer back out of the function.' },
        ],
        realAppNote:
          'Checking "if password is empty, show an error; else, sign the user in" is the backbone of every login form, checkout button, and search bar.',
        concepts: [
          {
            heading: 'Three equals signs (===)',
            body: 'In JavaScript, use === to ask "are these exactly equal?" (for example, age === 18). Remember: single = stores a value, triple === compares two values.',
          },
          {
            heading: 'Define once, run many times',
            body: 'Below, checkBudget() is defined once but called three separate times with different prices.',
          },
        ],
        mode: 'js',
        starterCode: `function checkBudget(price, limit) {
  if (price <= limit) {
    return 'Fits budget ($' + price + ' of $' + limit + ')';
  } else {
    return 'Over budget by $' + (price - limit);
  }
}

console.log('Coffee:', checkBudget(5, 10));
console.log('Dinner:', checkBudget(42, 30));
console.log('Book:', checkBudget(18, 20));`,
        challenge: {
          prompt: 'Call checkBudget() one more time with your own item and numbers, and log the result with console.log().',
          hint: 'Add a line like: console.log("Jacket:", checkBudget(60, 50));',
          checkLabel: 'Verify function call',
          requiredTokens: ['function checkBudget', 'if (', 'else', 'console.log'],
        },
      },
      {
        id: 'reading-errors-calmly',
        trackId: 'start-from-zero',
        number: '0.4',
        title: 'How to Read Errors & Fix Bugs Calmly',
        duration: '12 min',
        summary: 'Learn what error messages are actually telling you so you never panic when code fails.',
        objective: 'Spot and fix two classic beginner mistakes: a misspelled variable and a missing quote.',
        analogy:
          'An error message is not a grade or a scolding — it is like a check-engine light with a sticky note attached telling you which exact part needs attention.',
        howItWorks:
          'When JavaScript cannot understand or run a line, it stops immediately and prints three clues: the error type (like ReferenceError or SyntaxError), a plain clue ("userNmae is not defined"), and the line number where it got confused.',
        whyItWorks:
          'Professional developers hit errors dozens of times every single day. The difference is not "never making mistakes" — it is reading the error calmly from left to right and checking the line mentioned first.',
        keyTerms: [
          { term: 'SyntaxError', meaning: 'A typo in grammar — like a missing quote, bracket, or parenthesis.' },
          { term: 'ReferenceError', meaning: 'You used a variable name that does not exist (often a spelling typo).' },
          { term: 'Debugging', meaning: 'Finding and fixing the exact line causing unexpected behavior.' },
        ],
        realAppNote:
          'If an error message sounds cryptic, look at the line right above it too — often a forgotten closing quote or } on the previous line confuses the next line.',
        concepts: [
          {
            heading: 'Fix one error at a time',
            body: 'Run the code right now first and read the red error line. Fix just the first complaint, run again, and repeat until the console prints cleanly.',
          },
          {
            heading: 'Case sensitivity matters',
            body: 'In JavaScript, appName and appname are completely different boxes. Always double-check capital letters.',
          },
        ],
        mode: 'js',
        starterCode: `const projectName = 'Habit Tracker';
const totalDays = 7;

// Bug 1: Look closely at the spelling of projectName on the next line!
console.log('Building:', projecName);

// Bug 2: Remember JavaScript is case-sensitive (totalDays vs totaldays)
console.log('Tracking days:', totaldays);`,
        challenge: {
          prompt: 'Fix BOTH spelling typos so the code prints both lines cleanly with zero errors.',
          hint: 'Change projecName -> projectName and totaldays -> totalDays, then click Run code.',
          checkLabel: 'Verify bugs fixed',
          requiredTokens: ['projectName)', 'totalDays)'],
        },
      },
    ],
  },
  {
    id: 'foundations',
    number: '01',
    title: 'Web Foundations',
    subtitle: 'Structure, Layout & Interactive Pages',
    description:
      'Build the visible layer of every web application. Learn semantic HTML, responsive CSS Grid and Flexbox layouts, and how JavaScript updates the page when someone clicks or types.',
    image: trackFoundationsImg,
    imageAlt: 'Isometric architectural layers representing HTML structure, CSS grid, and UI components',
    visualType: 'image',
    lessons: [
      {
        id: 'html-semantics',
        trackId: 'foundations',
        number: '1.1',
        title: 'Semantic HTML & Accessible Structure',
        duration: '15 min',
        summary: 'Use meaningful header, main, section, and button tags so browsers understand your page.',
        objective: 'Structure a clean app header and task card using semantic tags and proper heading hierarchy.',
        analogy:
          'Semantic HTML is like labeling every room on a floor plan ("Kitchen", "Entrance", "Bedroom") instead of writing "Room", "Room", "Room" everywhere.',
        howItWorks:
          'Tags wrap around content with an opening tag (<header>) and closing tag (</header>). Browsers read those tag names to understand navigation, primary content, clickable actions, and headings.',
        whyItWorks:
          'Using a real <button> automatically gives you keyboard support (Enter/Space), focus highlights, and screen-reader announcements without writing extra JavaScript.',
        keyTerms: [
          { term: 'Tag / Element', meaning: 'A building block like <button>Click</button> that gives content meaning.' },
          { term: 'Semantic HTML', meaning: 'Choosing tags that describe what content IS, not just how it looks.' },
          { term: 'Accessibility', meaning: 'Making sure everyone — including keyboard and screen-reader users — can use your app.' },
        ],
        realAppNote:
          'Search engines and assistive technologies rely heavily on clear landmarks like <header>, <nav>, <main>, and <footer>.',
        concepts: [
          {
            heading: 'One landmark per role',
            body: 'Wrap navigation in <header> and <nav>, your primary view in <main>, and grouped cards inside <section> or <article>.',
          },
          {
            heading: 'Buttons perform actions, links navigate',
            body: 'Use <a href="..."> when taking the user to another page, and <button type="button"> when running code such as saving or toggling.',
          },
        ],
        mode: 'html',
        starterCode: `<style>
  body { font-family: system-ui, sans-serif; margin: 0; padding: 24px; background: #f8fafc; color: #0f172a; }
  header { display: flex; justify-content: space-between; align-items: center; padding-bottom: 14px; border-bottom: 1px solid #e2e8f0; margin-bottom: 20px; }
  .card { background: white; border: 1px solid #e2e8f0; border-radius: 10px; padding: 18px; max-width: 420px; }
  button { background: #1d4ed8; color: white; border: none; padding: 8px 16px; border-radius: 7px; font-weight: 600; cursor: pointer; }
  button:hover { background: #1e40af; }
  .meta { color: #64748b; font-size: 13px; margin: 0 0 8px; }
</style>

<header>
  <strong>Fieldnotes</strong>
  <nav aria-label="Primary">
    <a href="#tasks" style="color:#475569;text-decoration:none;font-size:14px;">Tasks</a>
  </nav>
</header>

<main>
  <section class="card">
    <p class="meta">Project setup · Due Friday</p>
    <h1 style="font-size:20px;margin:0 0 8px;">Configure local environment</h1>
    <p style="font-size:14px;color:#475569;line-height:1.5;margin:0 0 16px;">
      Install Node LTS, verify Git credentials, and clone the starter repository.
    </p>
    <button type="button">Mark complete</button>
  </section>
</main>`,
        challenge: {
          prompt: 'Add a <footer> element below </main> containing a short note like "Built with semantic HTML".',
          hint: 'Use <footer><p>Built with semantic HTML</p></footer> right after </main>.',
          checkLabel: 'Verify semantic footer',
          requiredTokens: ['<footer', '</footer>', '<main', '<button'],
        },
      },
      {
        id: 'css-grid-layout',
        trackId: 'foundations',
        number: '1.2',
        title: 'Responsive Layouts with Flexbox & Grid',
        duration: '20 min',
        summary: 'Design cards and toolbars that automatically rearrange nicely on phones and wide monitors.',
        objective: 'Build a responsive metric grid using CSS Grid repeat(auto-fit, minmax()) and Flexbox alignment.',
        analogy:
          'Think of Flexbox as lining books neatly on a single shelf, and CSS Grid as a flexible egg carton that adds or removes columns depending on how wide your table is.',
        howItWorks:
          'CSS rules target elements by tag (body) or class name (.metrics). When you tell .metrics to use grid-template-columns: repeat(auto-fit, minmax(150px, 1fr)), the browser fits as many 150px+ tiles per row as it can, and wraps extras cleanly underneath.',
        whyItWorks:
          'Because people visit apps on tiny phones, tablets, and huge monitors, letting the browser calculate rows mathematically prevents horizontal scrolling and clipped text.',
        keyTerms: [
          { term: 'CSS Class', meaning: 'A reusable style label like class="tile" referenced as .tile in CSS.' },
          { term: 'Flexbox', meaning: 'A layout mode for aligning items in a single row or column.' },
          { term: 'CSS Grid', meaning: 'A two-dimensional layout mode for balanced rows and columns.' },
          { term: 'Responsive', meaning: 'A layout that adapts smoothly to different screen widths.' },
        ],
        realAppNote:
          'Combining Flexbox for headers/buttons with CSS Grid for cards covers roughly 90% of real-world application layouts.',
        concepts: [
          {
            heading: 'What 1fr means',
            body: 'fr stands for "fraction of available space." Using 1fr makes every tile share the leftover horizontal width evenly.',
          },
          {
            heading: 'Spacing with gap',
            body: 'gap: 12px adds breathing room strictly between grid items — much cleaner than fiddling with outer margins.',
          },
        ],
        mode: 'html',
        starterCode: `<style>
  body { font-family: system-ui, sans-serif; margin: 0; padding: 24px; background: #f8fafc; color: #0f172a; }
  .toolbar { display: flex; justify-content: space-between; align-items: center; margin-bottom: 16px; }
  .metrics {
    display: grid;
    grid-template-columns: repeat(auto-fit, minmax(150px, 1fr));
    gap: 12px;
  }
  .tile {
    background: #ffffff;
    border: 1px solid #e2e8f0;
    border-radius: 10px;
    padding: 16px;
  }
  .label { font-size: 12px; color: #64748b; margin: 0 0 6px; }
  .value { font-size: 24px; font-weight: 700; margin: 0; font-variant-numeric: tabular-nums; }
</style>

<div class="toolbar">
  <h1 style="font-size:18px;margin:0;">Weekly Snapshot</h1>
  <span style="font-size:13px;color:#64748b;">Last 7 days</span>
</div>

<section class="metrics">
  <div class="tile"><p class="label">Commits</p><p class="value">24</p></div>
  <div class="tile"><p class="label">Pull Requests</p><p class="value">6</p></div>
  <div class="tile"><p class="label">Tests Passing</p><p class="value">100%</p></div>
</section>`,
        challenge: {
          prompt: 'Add a fourth metric tile inside .metrics (for example "Deployments" with value "3") and watch Grid reflow automatically.',
          hint: 'Copy one <div class="tile">...</div> inside the <section class="metrics"> container.',
          checkLabel: 'Verify 4th grid tile',
          requiredTokens: ['grid-template-columns', 'minmax', 'Deployments'],
        },
      },
      {
        id: 'dom-events',
        trackId: 'foundations',
        number: '1.3',
        title: 'DOM Events & Interactive Updates',
        duration: '20 min',
        summary: 'Attach listeners so forms and buttons update the screen immediately without reloading.',
        objective: 'Wire a form submit listener that adds new user input items to a list dynamically.',
        analogy:
          'The DOM is the live whiteboard the browser draws your page onto. An event listener is someone watching a button and waiting to write a new line on the whiteboard the moment it gets pressed.',
        howItWorks:
          'document.querySelector("#item-form") grabs the form element. addEventListener("submit", ...) waits for Enter or a button click. event.preventDefault() stops the browser from reloading the entire page so JavaScript can append the new item smoothly instead.',
        whyItWorks:
          'Using textContent (instead of raw HTML strings) tells the browser to treat whatever a user types strictly as plain text — preventing malicious scripts from sneaking into your page.',
        keyTerms: [
          { term: 'DOM', meaning: 'The browser’s live, editable map of every element currently on screen.' },
          { term: 'Event', meaning: 'Something the user did — like a click, typing, or submitting a form.' },
          { term: 'preventDefault()', meaning: 'Stops the browser’s old default habit of refreshing on form submit.' },
        ],
        realAppNote:
          'Even modern frameworks like React are automating this exact cycle: listen for an event, update data, and refresh what appears on screen.',
        concepts: [
          {
            heading: 'Trim empty spaces',
            body: 'input.value.trim() removes accidental spaces before checking if the user actually typed something.',
          },
          {
            heading: 'Append safely',
            body: 'document.createElement("li") builds a fresh list item cleanly before placing it inside the <ul>.',
          },
        ],
        mode: 'html',
        starterCode: `<style>
  body { font-family: system-ui, sans-serif; padding: 24px; background: #f8fafc; color: #0f172a; }
  form { display: flex; gap: 8px; margin-bottom: 16px; }
  input { flex: 1; padding: 8px 12px; border: 1px solid #cbd5e1; border-radius: 7px; font-size: 14px; }
  button { background: #0f172a; color: white; border: none; padding: 8px 16px; border-radius: 7px; font-weight: 600; cursor: pointer; }
  ul { list-style: none; padding: 0; margin: 0; display: grid; gap: 8px; }
  li { background: white; border: 1px solid #e2e8f0; padding: 10px 14px; border-radius: 8px; font-size: 14px; }
</style>

<form id="item-form">
  <input id="item-input" type="text" placeholder="Add a build step..." />
  <button type="submit">Add step</button>
</form>
<ul id="item-list">
  <li>Initialize Git repository</li>
</ul>

<script>
  const form = document.querySelector('#item-form');
  const input = document.querySelector('#item-input');
  const list = document.querySelector('#item-list');

  form.addEventListener('submit', (event) => {
    event.preventDefault();
    const text = input.value.trim();
    if (!text) return;

    const li = document.createElement('li');
    li.textContent = text;
    list.appendChild(li);
    input.value = '';
    console.log('Added step:', text);
  });
</script>`,
        challenge: {
          prompt: 'Add a second <li> starter item (like "Install dependencies") and log the total count of items after adding a new one.',
          hint: 'Use console.log("Total:", list.children.length); inside the submit handler.',
          checkLabel: 'Verify count logging',
          requiredTokens: ['addEventListener', 'textContent', 'list.children.length'],
        },
      },
    ],
  },
  {
    id: 'javascript-react',
    number: '02',
    title: 'JavaScript & Application State',
    subtitle: 'Lists, Waiting on Networks & React Thinking',
    description:
      'Think like an application builder. Learn how apps filter and total lists of data, wait patiently for servers without freezing, and keep screens automatically in sync with data.',
    visualType: 'react-diagram',
    lessons: [
      {
        id: 'js-data-transforms',
        trackId: 'javascript-react',
        number: '2.1',
        title: 'Filtering, Mapping & Reducing Data',
        duration: '15 min',
        summary: 'Turn raw lists into summaries, totals, and filtered views without damaging the original list.',
        objective: 'Filter active items, format titles, and calculate totals using filter(), map(), and reduce().',
        analogy:
          'Imagine sorting a stack of paper receipts: filter() keeps only the unpaid ones, map() writes just each item’s title on a clean list, and reduce() adds all the dollar amounts into one final total.',
        howItWorks:
          'Each method walks through every item in the array one by one. filter() keeps items returning true. map() transforms each item into a new shape. reduce() keeps a running total (sum) starting from 0.',
        whyItWorks:
          'Because filter() and map() create brand-new arrays instead of erasing items from the original expenses list, switching between "All" and "Unpaid" views never loses your data.',
        keyTerms: [
          { term: 'Array', meaning: 'An ordered list wrapped in square brackets [item1, item2].' },
          { term: 'Object', meaning: 'A grouped record of labeled fields inside curly braces { title: "...", amount: 14 }.' },
          { term: 'Immutable', meaning: 'Creating a fresh copy instead of overwriting the original list.' },
        ],
        realAppNote:
          'Shopping carts, search bars, dashboards, and inbox filters all rely on these three exact array methods.',
        concepts: [
          {
            heading: 'Arrow functions (item) => ...',
            body: 'A compact shorthand for writing a quick mini-function right inside filter(), map(), or reduce().',
          },
          {
            heading: 'The 0 at the end of reduce()',
            body: 'Always pass the starting value (0 for sums) so an empty list returns 0 instead of throwing an error.',
          },
        ],
        mode: 'js',
        starterCode: `const expenses = [
  { id: 1, title: 'Domain renewal', category: 'infra', amount: 14, paid: true },
  { id: 2, title: 'Cloud database', category: 'infra', amount: 25, paid: false },
  { id: 3, title: 'Design icons', category: 'assets', amount: 19, paid: true },
  { id: 4, title: 'CI build minutes', category: 'infra', amount: 12, paid: false },
];

const unpaid = expenses.filter((item) => !item.paid);
const unpaidNames = unpaid.map((item) => item.title);
const unpaidTotal = unpaid.reduce((sum, item) => sum + item.amount, 0);

console.log('Unpaid items:', unpaidNames.join(', '));
console.log('Total due: $' + unpaidTotal);`,
        challenge: {
          prompt: 'Compute and console.log the total amount for items where category === "infra".',
          hint: 'Filter expenses by item.category === "infra", then reduce((sum, item) => sum + item.amount, 0).',
          checkLabel: 'Verify infra subtotal',
          requiredTokens: ['filter', 'reduce', 'infra'],
        },
      },
      {
        id: 'async-fetch-errors',
        trackId: 'javascript-react',
        number: '2.2',
        title: 'Async/Await & Handling Network Delays',
        duration: '20 min',
        summary: 'Understand why apps wait for servers and how to show loading and error states cleanly.',
        objective: 'Write an async function with try/catch/finally that handles both success and failure gracefully.',
        analogy:
          'Ordering coffee at a counter is asynchronous: you do not freeze the whole cafe while the espresso machine runs. You get a buzzer (a Promise), wait for it to buzz (await), and handle the case where they are out of oat milk (catch).',
        howItWorks:
          'Marking a function async lets you write await inside it, pausing just that function until the slow server reply arrives. If the server fails, execution jumps directly into catch (error). finally runs either way so your loading spinner always turns off.',
        whyItWorks:
          'Real internet connections are unpredictable. Planning for loading, success, and failure up front stops users from staring at blank screens or frozen buttons.',
        keyTerms: [
          { term: 'Async / Await', meaning: 'Keywords that let code wait cleanly for slow network or database tasks.' },
          { term: 'Promise', meaning: 'A placeholder representing a result that will arrive in the future.' },
          { term: 'try / catch / finally', meaning: 'Try the risky work, catch failures safely, and always clean up in finally.' },
        ],
        realAppNote:
          'Every real app checks response.ok when calling a server — a 404 or 500 error needs to trigger your friendly error UI.',
        concepts: [
          {
            heading: 'Always turn loading off',
            body: 'If you forget finally { isLoading = false }, an error leaves your button stuck saying "Loading..." forever.',
          },
          {
            heading: 'Test failure paths deliberately',
            body: 'Trying fakeFetchProfile(true) verifies your error message actually works before real users hit a flaky Wi-Fi connection.',
          },
        ],
        mode: 'js',
        starterCode: `async function fakeFetchProfile(shouldFail = false) {
  await new Promise((resolve) => setTimeout(resolve, 250));
  if (shouldFail) {
    throw new Error('HTTP 503: Service temporarily unavailable');
  }
  return { name: 'Alex Rivera', track: 'Start From Zero', completedLessons: 5 };
}

async function loadProfile() {
  let isLoading = true;
  console.log('Loading state:', isLoading);

  try {
    const profile = await fakeFetchProfile(false);
    console.log('Loaded:', profile.name, '—', profile.track);
  } catch (error) {
    console.log('Handled error:', error.message);
  } finally {
    isLoading = false;
    console.log('Loading state:', isLoading);
  }
}

loadProfile();`,
        challenge: {
          prompt: 'Call fakeFetchProfile(true) inside loadProfile to verify your catch block handles the error and finally still sets isLoading to false.',
          hint: 'Change false to true on the fakeFetchProfile(false) call and run again.',
          checkLabel: 'Verify error branch test',
          requiredTokens: ['try', 'catch', 'finally', 'fakeFetchProfile(true)'],
        },
      },
      {
        id: 'state-driven-ui',
        trackId: 'javascript-react',
        number: '2.3',
        title: 'State-Driven UI (The Core React Idea)',
        duration: '20 min',
        summary: 'Discover the single mental model that makes React apps predictable and easy to reason about.',
        objective: 'Build a tiny state container with setState() and render() that redraws cleanly after every click.',
        analogy:
          'Think of a scoreboard at a sports game: nobody climbs the wall to repaint three separate signs when someone scores. They update one single number ("Score = 2"), and every screen automatically reflects 2.',
        howItWorks:
          'All changing values live inside one state object. Whenever a button is clicked, setState() merges the change and immediately calls render(), which draws the matching screen from scratch.',
        whyItWorks:
          'When two parts of a page disagree (like a cart badge saying 3 while the cart shows 2 items), it is usually because data was copied in two places. One source of truth eliminates that bug.',
        keyTerms: [
          { term: 'State', meaning: 'The current snapshot of changing data in your app.' },
          { term: 'Render', meaning: 'Drawing the visible HTML screen based on the current state.' },
          { term: 'Spread (...state)', meaning: 'Copies existing fields so updating one field does not erase the others.' },
        ],
        realAppNote:
          'React’s useState() hook is literally a polished, super-fast version of the exact 10-line pattern below.',
        concepts: [
          {
            heading: 'Predictable data flow',
            body: 'Click → setState updates data → render updates screen. You always know where to look when something looks wrong.',
          },
          {
            heading: 'No negative counts',
            body: 'Math.max(0, state.count - state.step) keeps the counter from ever dropping below zero.',
          },
        ],
        mode: 'html',
        starterCode: `<style>
  body { font-family: system-ui, sans-serif; padding: 24px; background: #f8fafc; color: #0f172a; }
  .panel { background: white; border: 1px solid #e2e8f0; border-radius: 10px; padding: 20px; max-width: 340px; }
  .count { font-size: 40px; font-weight: 700; margin: 12px 0; font-variant-numeric: tabular-nums; }
  .row { display: flex; gap: 8px; }
  button { padding: 8px 14px; border-radius: 7px; border: 1px solid #cbd5e1; background: white; font-weight: 600; cursor: pointer; }
  button.primary { background: #1d4ed8; color: white; border-color: #1d4ed8; }
</style>

<div id="app"></div>

<script>
  let state = { count: 0, step: 1 };

  function setState(patch) {
    state = { ...state, ...patch };
    render();
  }

  function render() {
    const app = document.querySelector('#app');
    app.innerHTML = \`
      <div class="panel">
        <p style="margin:0;font-size:13px;color:#64748b;">Focus timer sessions</p>
        <p class="count">\${state.count}</p>
        <div class="row">
          <button id="dec">-\${state.step}</button>
          <button id="inc" class="primary">+\${state.step}</button>
          <button id="reset">Reset</button>
        </div>
      </div>
    \`;
    app.querySelector('#inc').onclick = () => setState({ count: state.count + state.step });
    app.querySelector('#dec').onclick = () => setState({ count: Math.max(0, state.count - state.step) });
    app.querySelector('#reset').onclick = () => setState({ count: 0 });
  }

  render();
</script>`,
        challenge: {
          prompt: 'Change initial step to 5 (or add a button that switches step between 1 and 5) and test incrementing.',
          hint: 'Try let state = { count: 0, step: 5 }; and click Run code.',
          checkLabel: 'Verify step state update',
          requiredTokens: ['setState', 'render()', 'step:'],
        },
      },
    ],
  },
  {
    id: 'backend-data',
    number: '03',
    title: 'Backend, APIs & Databases',
    subtitle: 'How Data Is Sent, Stored & Protected',
    description:
      'Go behind the scenes. Learn how browsers talk to servers through APIs, how document databases organize records, and why security rules protect real users.',
    image: trackBackendImg,
    imageAlt: 'Isometric diagram linking browser client to API gateway and stacked database storage',
    visualType: 'image',
    lessons: [
      {
        id: 'rest-api-design',
        trackId: 'backend-data',
        number: '3.1',
        title: 'REST APIs & Server Routes',
        duration: '20 min',
        summary: 'Understand how GET, POST, and DELETE requests work and why servers always check incoming data.',
        objective: 'Write clear GET, POST, and DELETE route handlers with input validation and HTTP status codes.',
        analogy:
          'A REST API is like a standard post-office counter: you pick the action (GET = pick up mail, POST = send a new parcel, DELETE = cancel) and include the destination address (/api/projects). The clerk stamps a status number (200 OK, 400 Missing Address, 404 Not Found).',
        howItWorks:
          'When your frontend sends a request, the server matches the HTTP verb + URL path, checks that required fields are valid, reads or writes the database, and sends back JSON along with a status code.',
        whyItWorks:
          'Consistent verbs and status codes make apps predictable and easier to debug. Anyone reading status 401 immediately knows "not signed in," while 400 means "bad input."',
        keyTerms: [
          { term: 'HTTP Verb', meaning: 'The action requested: GET (read), POST (create), PATCH (edit), DELETE (remove).' },
          { term: 'Status Code', meaning: 'A 3-digit reply number: 200s mean success, 400s mean client problem, 500s mean server error.' },
          { term: 'Validation', meaning: 'Double-checking incoming data length and format before saving it.' },
        ],
        realAppNote:
          'Always validate on the server even if your form already validates in the browser — anyone can bypass browser checks.',
        concepts: [
          {
            heading: 'Check empty input first',
            body: 'Before saving a project, confirm body.title exists and has real characters so blank records never pollute your database.',
          },
          {
            heading: 'Always return a clear error message',
            body: 'Good error replies tell the user what went wrong in plain English instead of failing silently.',
          },
        ],
        mode: 'js',
        starterCode: `// Simulated in-memory Express-style router for learning
const projects = [
  { id: 'proj-1', title: 'Habit Tracker', stage: 'coding' },
];

function handleRequest(method, path, body) {
  if (method === 'GET' && path === '/api/projects') {
    return { status: 200, data: projects };
  }

  if (method === 'POST' && path === '/api/projects') {
    if (!body?.title || body.title.trim().length < 2) {
      return { status: 400, error: 'Title must be at least 2 characters.' };
    }
    const created = {
      id: 'proj-' + (projects.length + 1),
      title: body.title.trim().slice(0, 80),
      stage: 'planning',
    };
    projects.push(created);
    return { status: 201, data: created };
  }

  return { status: 404, error: 'Route not found' };
}

console.log('GET:', JSON.stringify(handleRequest('GET', '/api/projects')));
console.log('POST invalid:', JSON.stringify(handleRequest('POST', '/api/projects', { title: '' })));
console.log('POST valid:', JSON.stringify(handleRequest('POST', '/api/projects', { title: 'Budget App' })));`,
        challenge: {
          prompt: 'Add a DELETE route branch checking method === "DELETE" that removes a project matching body.id (returning 200 or 404).',
          hint: 'Find index with projects.findIndex((p) => p.id === body?.id); splice if >= 0.',
          checkLabel: 'Verify DELETE handler',
          requiredTokens: ["method === 'DELETE'", 'findIndex', '404'],
        },
      },
      {
        id: 'database-modeling',
        trackId: 'backend-data',
        number: '3.2',
        title: 'How Document Databases Organize Data',
        duration: '15 min',
        summary: 'Learn how collections, documents, and subcollections keep data neat and fast as apps grow.',
        objective: 'Design user-scoped document paths so every user’s private data stays cleanly separated.',
        analogy:
          'Picture a filing cabinet. A Collection is a drawer ("users"). A Document is a labeled folder inside it ("uid_abc123"). A Subcollection is a smaller folder tucked inside that user’s drawer ("projects").',
        howItWorks:
          'Instead of cramming every task a user ever creates into one giant file, each item is saved as its own compact JSON-like document at a clear path like /users/{userId}/projects/{projectId}.',
        whyItWorks:
          'Small, well-organized documents load faster, never hit size caps (1 MB in Firestore), and make privacy rules effortless to enforce.',
        keyTerms: [
          { term: 'Collection', meaning: 'A named container holding related documents (like "projects").' },
          { term: 'Document', meaning: 'One record containing labeled fields (like title, stage, notes).' },
          { term: 'Subcollection', meaning: 'A nested list placed inside a parent document so lists can grow safely.' },
        ],
        realAppNote:
          'Stackforge itself stores your notes, setup checks, sandboxes, and projects using this exact /users/{userId}/... layout.',
        concepts: [
          {
            heading: 'Trust the server clock',
            body: 'Always record createdAt and updatedAt using serverTimestamp() so nobody can fake timestamps with a wrong laptop clock.',
          },
          {
            heading: 'Limit what you load',
            body: 'Adding limit(50) ensures your app loads fast even if a user eventually creates thousands of records.',
          },
        ],
        mode: 'config',
        starterCode: `{
  "collectionPath": "/users/{userId}/projects/{projectId}",
  "documentExample": {
    "ownerId": "uid_abc123",
    "title": "Personal Expense Tracker",
    "stage": "coding",
    "stack": "React + TypeScript + Firestore",
    "notes": "Start with manual entry before adding CSV import."
  },
  "subcollectionIdea": "/users/{userId}/projects/{projectId}/tasks/{taskId}",
  "queryPattern": "limit(50) ordered by updatedAt desc"
}`,
        challenge: {
          prompt: 'Add a "createdAt" field and an "updatedAt" field inside documentExample noting they use serverTimestamp().',
          hint: 'Add "createdAt": "serverTimestamp()", "updatedAt": "serverTimestamp()" inside documentExample.',
          checkLabel: 'Verify timestamp fields',
          requiredTokens: ['createdAt', 'updatedAt', 'serverTimestamp'],
        },
      },
      {
        id: 'security-rules-basics',
        trackId: 'backend-data',
        number: '3.3',
        title: 'Why Security Rules Matter (Zero-Trust)',
        duration: '20 min',
        summary: 'Protect user data directly on the database so hiding a button is never your only lock.',
        objective: 'Read and extend a deny-by-default Firestore rule checking authentication, ownership, and data size.',
        analogy:
          'Hiding a "Delete" button on screen is like putting a "Staff Only" paper sign on an unlocked door. A real Security Rule is the actual deadbolt lock that verifies the person’s key before letting them touch anything.',
        howItWorks:
          'Every time a browser tries to read or save data, the database runs your security rules first. Rules start by denying everything (allow read, write: if false;), then explicitly permit only verified owners sending valid fields.',
        whyItWorks:
          'Even if someone opens browser developer tools and crafts a custom request, the database rejects unauthorized reads or oversized junk writes automatically.',
        keyTerms: [
          { term: 'Default Deny', meaning: 'Block all access first, then allow only exact safe actions.' },
          { term: 'request.auth.uid', meaning: 'The verified ID of the currently signed-in user (cannot be faked).' },
          { term: 'Max Size Guard', meaning: 'Limiting text length (e.g. <= 4000 chars) to prevent abuse and excess cost.' },
        ],
        realAppNote:
          'Never launch an app with "test mode" rules (allow read, write: if true) — automated bots regularly scan for open databases.',
        concepts: [
          {
            heading: 'Check both WHO and WHAT',
            body: 'Good rules verify who is asking (uid == userId) AND what they are sending (allowed keys, correct types, safe sizes).',
          },
          {
            heading: 'Readability beats cleverness',
            body: 'Simple, obvious rules are much easier to audit and trust than complicated shortcuts.',
          },
        ],
        mode: 'config',
        starterCode: `rules_version = '2';
service cloud.firestore {
  match /databases/{database}/documents {
    match /{document=**} {
      allow read, write: if false;
    }

    match /users/{userId}/notes/{noteId} {
      allow read: if request.auth != null && request.auth.uid == userId;
      allow create: if request.auth != null
        && request.auth.uid == userId
        && request.resource.data.keys().hasOnly(['ownerId', 'body', 'updatedAt'])
        && request.resource.data.ownerId == request.auth.uid
        && request.resource.data.body is string
        && request.resource.data.body.size() <= 4000;
    }
  }
}`,
        challenge: {
          prompt: 'Add an allow delete rule requiring request.auth != null && request.auth.uid == userId.',
          hint: 'Place allow delete: if request.auth != null && request.auth.uid == userId; inside the notes match block.',
          checkLabel: 'Verify delete protection',
          requiredTokens: ['allow delete:', 'request.auth.uid == userId'],
        },
      },
    ],
  },
  {
    id: 'setup-deploy',
    number: '04',
    title: 'Environment, Git & Deployment',
    subtitle: 'How Real Projects Are Configured & Launched',
    description:
      'Bridge the gap between learning code and actually setting up projects on your own computer. Understand secret files, package.json, Git save points, and launching live.',
    image: trackDeploymentImg,
    imageAlt: 'Minimalist developer workstation prepared for building and deploying applications',
    visualType: 'image',
    lessons: [
      {
        id: 'env-variables',
        trackId: 'setup-deploy',
        number: '4.1',
        title: 'Environment Variables & Keeping Secrets Safe',
        duration: '15 min',
        summary: 'Learn why real apps separate private passwords from public settings using .env files.',
        objective: 'Create a safe .env.example template and spot which settings belong on server vs browser.',
        analogy:
          'An .env file is a locked drawer holding your app’s keys and addresses. .env.example is a blank sticky note telling teammates "put your own key here" without revealing yours.',
        howItWorks:
          'Locally, your app reads secret values from a private .env file listed inside .gitignore (so Git skips it). In production, you paste the real values directly inside your hosting dashboard.',
        whyItWorks:
          'Anything sent to a visitor’s browser (like variables starting with VITE_) can be read by anyone inspecting the page. Private keys must stay strictly on the server.',
        keyTerms: [
          { term: '.env', meaning: 'A private file on your computer holding keys and settings (never uploaded to Git).' },
          { term: '.env.example', meaning: 'A safe template with fake placeholder values committed so others know what to configure.' },
          { term: '.gitignore', meaning: 'A checklist telling Git which files and folders to ignore completely.' },
        ],
        realAppNote:
          'If a real API key ever gets pushed to GitHub by accident, deleting the line is not enough — always revoke/rotate that key immediately.',
        concepts: [
          {
            heading: 'Browser vs. server scope',
            body: 'Only intentionally public settings (like an app display name) get the VITE_ prefix. Passwords and secrets never do.',
          },
          {
            heading: 'Separate test and live settings',
            body: 'Environment variables let the exact same codebase talk to a practice database locally and a real database online.',
          },
        ],
        mode: 'config',
        starterCode: `# .env.example — Safe to commit (no real secrets!)
# Copy to .env locally and fill in real values.

APP_URL="http://localhost:3000"
PORT="3000"

# Server-only secret (never prefix with VITE_)
API_SECRET="replace_with_your_server_secret"

# Public client config (safe to expose in browser bundle)
VITE_APP_NAME="Fieldnotes"`,
        challenge: {
          prompt: 'Add a server-only DATABASE_URL placeholder (without VITE_ prefix) to keep database credentials out of the browser.',
          hint: 'Add DATABASE_URL="postgres://user:pass@localhost:5432/app" below API_SECRET.',
          checkLabel: 'Verify server-only DB var',
          requiredTokens: ['DATABASE_URL=', 'API_SECRET='],
        },
      },
      {
        id: 'package-scripts',
        trackId: 'setup-deploy',
        number: '4.2',
        title: 'Reading package.json & npm Scripts',
        duration: '15 min',
        summary: 'Stop guessing what commands a project uses — learn to read package.json in 30 seconds.',
        objective: 'Understand scripts, dependencies, and devDependencies, and add a typecheck script.',
        analogy:
          'package.json is the instruction manual inside the front cover of a project. "scripts" are the buttons (start, build, test), and "dependencies" are the ingredients it needs to run.',
        howItWorks:
          'When you type npm run dev, npm looks inside "scripts" for the entry named "dev" and executes whatever command sits beside it (like starting Vite on localhost).',
        whyItWorks:
          'Listing dependencies in one standard file lets any computer recreate your exact project environment with one single command: npm install.',
        keyTerms: [
          { term: 'npm', meaning: 'The tool that downloads reusable libraries and runs scripts from package.json.' },
          { term: 'dependencies', meaning: 'Libraries your finished app needs while users run it (like React).' },
          { term: 'devDependencies', meaning: 'Helper tools used only while writing and building code (like TypeScript or Vite).' },
        ],
        realAppNote:
          'Every time you open a new project on GitHub, read package.json first — it immediately reveals how the app runs.',
        concepts: [
          {
            heading: 'dev vs. build vs. preview',
            body: 'dev runs a fast editable copy locally; build packages the optimized final app; preview lets you test that final package before uploading.',
          },
          {
            heading: 'What node_modules is',
            body: 'npm install downloads all dependencies into a folder called node_modules. It is huge, auto-generated, and always ignored by Git.',
          },
        ],
        mode: 'config',
        starterCode: `{
  "name": "my-first-app",
  "private": true,
  "type": "module",
  "scripts": {
    "dev": "vite",
    "build": "vite build",
    "preview": "vite preview"
  },
  "dependencies": {
    "react": "^19.0.0",
    "react-dom": "^19.0.0"
  },
  "devDependencies": {
    "typescript": "^5.8.0",
    "vite": "^6.0.0"
  }
}`,
        challenge: {
          prompt: 'Add a "typecheck": "tsc --noEmit" script inside "scripts" so you can validate types without emitting files.',
          hint: 'Insert "typecheck": "tsc --noEmit" after "build": "vite build", inside scripts.',
          checkLabel: 'Verify typecheck script',
          requiredTokens: ['"typecheck"', 'tsc --noEmit'],
        },
      },
      {
        id: 'git-release-flow',
        trackId: 'setup-deploy',
        number: '4.3',
        title: 'Git Save Points & Launching Safely',
        duration: '15 min',
        summary: 'Use branches, commits, and quick checks so you can always experiment safely and undo mistakes.',
        objective: 'Walk through the standard Git workflow from starting a feature branch to pushing code online.',
        analogy:
          'Think of Git like save slots in a video game. Before trying a risky boss fight (a big code change), you make a branch and save your progress. If it goes sideways, you reload your safe slot in one second.',
        howItWorks:
          'git status shows what changed. git add picks which files belong in your next save point. git commit stamps a labeled snapshot into history. git push backs it up to GitHub or another remote host.',
        whyItWorks:
          'Small, clearly labeled commits make it obvious what changed last Tuesday if a bug pops up later — and let teams work on the same app without overwriting each other.',
        keyTerms: [
          { term: 'Commit', meaning: 'A permanent labeled snapshot of your chosen file changes.' },
          { term: 'Branch', meaning: 'A safe side timeline where you build changes without affecting main.' },
          { term: 'Remote (origin)', meaning: 'The cloud backup copy of your repository (such as on GitHub).' },
        ],
        realAppNote:
          'Always run npm run build right before committing major changes so broken code never lands in your main branch.',
        concepts: [
          {
            heading: 'Write clear commit messages',
            body: 'Short notes like "feat: add checklist" help future-you understand every checkpoint at a glance.',
          },
          {
            heading: 'Check git status often',
            body: 'Running git status takes one second and prevents accidentally committing temporary files or secrets.',
          },
        ],
        mode: 'config',
        starterCode: `# 1. Confirm you are clean and create a feature branch
git status
git checkout -b feat/project-checklist

# 2. Build and type-check before saving
npm run build

# 3. Inspect diff, stage intentional files, and commit
git diff --stat
git add src/components/Checklist.tsx
git commit -m "feat: add interactive project checklist"

# 4. Push branch to remote repository
git push -u origin feat/project-checklist`,
        challenge: {
          prompt: 'Add a "git log -n 3" step at the end to check your recent commit history cleanly.',
          hint: 'Add git log -n 3 on a new line below git push.',
          checkLabel: 'Verify history check step',
          requiredTokens: ['git commit', 'npm run build', 'git log'],
        },
      },
    ],
  },
  {
    id: 'python-sql',
    number: '05',
    title: 'Python & SQL Foundations',
    subtitle: 'AI, Automation & Structured Data',
    description:
      'Now that you know how apps work in JavaScript, see how those exact same ideas look in Python (the language behind AI and automation) and SQL (the language for structured databases).',
    visualType: 'python-sql-diagram',
    lessons: [
      {
        id: 'python-basics',
        trackId: 'python-sql',
        number: '5.1',
        title: 'Python Basics: Variables, Lists & Functions',
        duration: '15 min',
        summary: 'See how Python trades curly braces for clean indentation using the exact concepts you already learned.',
        objective: 'Read and extend a short Python script with variables, a function, and print() output.',
        analogy:
          'Learning a second coding language is like driving a different car. The steering wheel, gas, and brakes (variables, conditions, functions) are identical — only the dashboard switches look slightly different.',
        howItWorks:
          'In Python, you skip const/let and write name = "Alex". Functions start with def instead of function, and indentation (4 spaces) groups code blocks instead of curly braces { }. print() is Python’s version of console.log().',
        whyItWorks:
          'Python reads almost like plain English, which is why scientists, AI engineers, and automation builders adopted it as their shared language.',
        keyTerms: [
          { term: 'Indentation', meaning: 'Leading spaces (usually 4) that tell Python which lines belong inside a function or if-block.' },
          { term: 'def', meaning: 'Python’s keyword to define a reusable function.' },
          { term: 'f-string', meaning: 'A string starting with f"..." so you can drop variables right inside {braces}.' },
          { term: 'print()', meaning: 'Shows output text on screen (just like console.log in JavaScript).' },
        ],
        realAppNote:
          'When you use AI SDKs, data notebooks, or quick file-renaming automation scripts, you will almost always read Python.',
        concepts: [
          {
            heading: 'Same logic, fewer symbols',
            body: 'JavaScript: if (score >= 80) { ... }  vs  Python: if score >= 80: followed by indented lines.',
          },
          {
            heading: 'True and False are capitalized',
            body: 'In Python, booleans are written True and False (with capital first letters).',
          },
        ],
        mode: 'python',
        starterCode: `learner = "Alex"
lessons_done = 12
is_ready_for_ai = True

def make_summary(name, count):
    return f"{name} completed {count} lessons so far."

print(make_summary(learner, lessons_done))
print("Ready to learn prompting?", is_ready_for_ai)`,
        challenge: {
          prompt: 'Add one more print() line mentioning a Python project you want to build (for example print("Next: build a CSV helper")).',
          hint: 'Add print("Next: build a CSV helper") on a new line at the bottom.',
          checkLabel: 'Verify print statement',
          requiredTokens: ['def make_summary', 'print(', 'Next:'],
        },
      },
      {
        id: 'python-automation',
        trackId: 'python-sql',
        number: '5.2',
        title: 'Python Lists, Dictionaries & Automation Loops',
        duration: '15 min',
        summary: 'Use for-loops and dictionaries to process dozens of items in a few readable lines.',
        objective: 'Loop through a list of tasks, skip completed items, and print a clean daily focus summary.',
        analogy:
          'A Python dictionary works like a contact card ("name": "Sam", "role": "Builder"). A for-loop is like going down your grocery list one row at a time and checking each item off.',
        howItWorks:
          'for item in tasks: runs the indented block once for every entry in the list. Inside the loop, an if check decides whether to print or count the item.',
        whyItWorks:
          'Computers shine at repetitive work. Writing a 6-line loop lets you summarize 10 rows or 100,000 rows in the same instant without human typos.',
        keyTerms: [
          { term: 'Dictionary', meaning: 'Key-value pairs inside curly braces — identical to a JavaScript object.' },
          { term: 'for loop', meaning: 'Repeats indented instructions once for every item in a list.' },
          { term: 'if not', meaning: 'Python’s plain-English way to check whether a boolean is False.' },
        ],
        realAppNote:
          'Common real-world Python automations include cleaning CSV spreadsheets, summarizing emails, renaming hundreds of photos, and calling AI APIs in batches.',
        concepts: [
          {
            heading: 'Readability reduces bugs',
            body: 'Notice how Python reads out loud: "for task in tasks: if not task completed: print task title."',
          },
          {
            heading: 'Separate data from loop logic',
            body: 'Keep your sample list neat at the top so you can later swap it for a real file or database query.',
          },
        ],
        mode: 'python',
        starterCode: `tasks = [
    {"title": "Review HTML semantics", "done": True},
    {"title": "Practice Git commit flow", "done": False},
    {"title": "Write first SQL query", "done": False},
]

remaining = 0
for task in tasks:
    if not task["done"]:
        remaining = remaining + 1
        print("To do:", task["title"])

print("Remaining tasks:", remaining)`,
        challenge: {
          prompt: 'Add a fourth task dictionary with "done": False to the tasks list and run again to see remaining update.',
          hint: 'Add {"title": "Practice prompt checklist", "done": False}, inside tasks = [...].',
          checkLabel: 'Verify new task item',
          requiredTokens: ['for task in tasks', 'if not', 'remaining'],
        },
      },
      {
        id: 'sql-essentials',
        trackId: 'python-sql',
        number: '5.3',
        title: 'SQL Essentials: Asking Questions of Data',
        duration: '15 min',
        summary: 'Read and filter structured database tables using SQL — the plain-English query language.',
        objective: 'Write a SELECT query with WHERE and ORDER BY to pull exactly the rows your app needs.',
        analogy:
          'Think of a SQL table like a tidy spreadsheet tab (columns = fields, rows = records). A SQL query is simply telling the spreadsheet assistant: "Show me these columns, only rows matching this filter, sorted highest first."',
        howItWorks:
          'SELECT chooses which columns to return. FROM names the table. WHERE filters rows. ORDER BY sorts them. LIMIT caps how many rows come back so queries stay fast.',
        whyItWorks:
          'SQL lets the database do heavy filtering and sorting directly where the data lives instead of downloading an entire spreadsheet into your browser.',
        keyTerms: [
          { term: 'Table / Row / Column', meaning: 'A spreadsheet-like structure storing uniform records (e.g., users or expenses).' },
          { term: 'SELECT / FROM', meaning: 'Which columns you want and which table to read them from.' },
          { term: 'WHERE', meaning: 'Filters rows matching a condition (like paid = false).' },
          { term: 'LIMIT', meaning: 'Caps the number of returned rows so apps stay fast.' },
        ],
        realAppNote:
          'Even if an app writes code in TypeScript or Python, PostgreSQL and SQLite still speak this exact SQL grammar.',
        concepts: [
          {
            heading: 'Keywords are uppercase by tradition',
            body: 'Writing SELECT, FROM, WHERE in caps helps your eye separate SQL commands from your own table and column names.',
          },
          {
            heading: 'Always filter & limit',
            body: 'On a real table with 500,000 rows, SELECT * without LIMIT can slow your entire app down.',
          },
        ],
        mode: 'sql',
        starterCode: `SELECT title, category, amount
FROM expenses
WHERE paid = false
ORDER BY amount DESC
LIMIT 10;`,
        challenge: {
          prompt: 'Change the WHERE filter to category = \'infra\' or adjust LIMIT to 5 so you practice narrowing query results.',
          hint: "Try WHERE category = 'infra' or change LIMIT 10; to LIMIT 5;.",
          checkLabel: 'Verify SQL filter',
          requiredTokens: ['SELECT', 'FROM expenses', 'WHERE', 'ORDER BY'],
        },
      },
    ],
  },
  {
    id: 'ai-prompting',
    number: '06',
    title: 'Prompting & Verifying Code Chunks',
    subtitle: 'Working Effectively With AI Coding Tools',
    description:
      'Put everything together for the AI era. Learn how to write crisp prompts that return small, reliable code chunks, how to ask for setups and debugging help, and how to review generated code safely.',
    visualType: 'prompting-diagram',
    lessons: [
      {
        id: 'four-part-prompt',
        trackId: 'ai-prompting',
        number: '6.1',
        title: 'The 4-Part Prompt Formula',
        duration: '12 min',
        summary: 'Replace vague requests like "make me an app" with structured prompts that return clean, usable code.',
        objective: 'Transform a vague prompt into a clear 4-part prompt: Context, Goal, Constraints, and Output.',
        analogy:
          'Asking a builder "build me something cool" gets random guesses. Handing them a 4-line brief ("small backyard deck, 10x10ft, cedar wood, sketch first") gets exactly what you need on the first try.',
        howItWorks:
          'Include (1) Context — what app and stack you are using; (2) Goal — the single small job of this chunk; (3) Constraints — rules like "no extra packages, validate empty input, beginner-friendly comments"; (4) Output — "show only this component and briefly explain how it works."',
        whyItWorks:
          'AI fills in missing details by guessing. Supplying concise context and constraints eliminates wrong frameworks, unnecessary dependencies, and tangled code.',
        keyTerms: [
          { term: 'Context', meaning: 'Your current project, language, and existing setup.' },
          { term: 'Constraint', meaning: 'Boundaries such as max length, no extra libraries, or mobile-friendly layout.' },
          { term: 'Code Chunk', meaning: 'One focused piece (a single form, helper, or query) instead of an entire app at once.' },
        ],
        realAppNote:
          'Try the interactive Prompt Builder tab inside Sandbox anytime you want to assemble a clean 4-part prompt in seconds.',
        concepts: [
          {
            heading: 'One chunk per prompt',
            body: 'Small requests produce readable code you can actually understand, test, and undo if something feels wrong.',
          },
          {
            heading: 'Ask for the "why"',
            body: 'Adding "briefly explain why you chose this approach" turns every generated chunk into a mini lesson.',
          },
        ],
        mode: 'config',
        starterCode: `# Vague prompt (usually gives messy, hard-to-use code):
"Make a login and expense app."

# Strong 4-part prompt:
CONTEXT: I am building a beginner React + TypeScript + Tailwind expense tracker.
GOAL: Write one reusable ExpenseForm component that lets a user enter title and amount.
CONSTRAINTS:
- Validate that title is non-empty and amount is greater than 0.
- Show a plain-English error message if invalid.
- Do not install extra libraries.
OUTPUT: Return only the component code plus a 3-bullet explanation of how validation works.`,
        challenge: {
          prompt: 'Add a constraint line mentioning accessibility or mobile screens (like "- Make buttons large and mobile-friendly").',
          hint: 'Add a bullet under CONSTRAINTS mentioning mobile-friendly or accessible labels.',
          checkLabel: 'Verify complete 4-part prompt',
          requiredTokens: ['CONTEXT:', 'GOAL:', 'CONSTRAINTS:', 'OUTPUT:', 'mobile'],
        },
      },
      {
        id: 'chunking-real-app',
        trackId: 'ai-prompting',
        number: '6.2',
        title: 'Breaking a Real App Into Code Chunks',
        duration: '15 min',
        summary: 'Sequence your prompts like a real build plan: data shape → layout → interaction → setup → review.',
        objective: 'Write a 5-step prompt roadmap for building one simple feature without overwhelming yourself.',
        analogy:
          'You would never cook an entire holiday dinner in one single pot. You prep ingredients first (data shape), plate the dish (layout), season it (interactions), and taste-test (error checks).',
        howItWorks:
          'For every real feature, prompt in this exact order: (1) Plain-English data shape; (2) Static UI layout; (3) Click/submit logic; (4) Database save + security rules; (5) Edge cases (empty, loading, error).',
        whyItWorks:
          'If step 3 breaks, you already know steps 1 and 2 work cleanly — saving hours of untangling giant walls of generated code.',
        keyTerms: [
          { term: 'Scaffold', meaning: 'Building the simple non-working frame first before wiring up live logic.' },
          { term: 'Edge Case', meaning: 'Unusual inputs like empty text, huge numbers, or offline Wi-Fi.' },
        ],
        realAppNote:
          'Check off each chunk as it works locally and make a quick Git commit before asking for the next chunk.',
        concepts: [
          {
            heading: 'Test after every single chunk',
            body: 'Never paste three generated files in a row before checking if the first one renders and builds cleanly.',
          },
          {
            heading: 'Keep a single source of truth',
            body: 'Paste your small data type (e.g. Expense) into follow-up prompts so every chunk matches the exact same field names.',
          },
        ],
        mode: 'config',
        starterCode: `# Build sequence for a "Habit Tracker" feature:

Chunk 1 (Data shape):
"Define a simple TypeScript type for a Habit with id, title, completedToday, and streak."

Chunk 2 (Layout):
"Render a clean list of 3 sample habits using that exact type. No click handlers yet."

Chunk 3 (Interaction):
"Add a toggle button so clicking marks a habit done/undone in React state."

Chunk 4 (Persistence):
"Save each toggle to Firestore under /users/{uid}/habits/{habitId} with error handling."

Chunk 5 (Safety check):
"Review this code for missing error states, empty inputs, or security issues."`,
        challenge: {
          prompt: 'Add a "Chunk 6 (Testing):" line asking for 3 quick manual checks to test after building the feature.',
          hint: 'Add Chunk 6 (Testing): "List 3 manual checks I should run on mobile and after page refresh."',
          checkLabel: 'Verify build roadmap',
          requiredTokens: ['Chunk 1', 'Chunk 4', 'Chunk 5', 'Chunk 6'],
        },
      },
      {
        id: 'prompting-setups-errors',
        trackId: 'ai-prompting',
        number: '6.3',
        title: 'Prompting for Setups, Errors & Explanations',
        duration: '12 min',
        summary: 'Ask for the exact info needed when setting up tools or fixing cryptic terminal errors.',
        objective: 'Build a clean debugging prompt containing the goal, exact error message, and relevant code snippet.',
        analogy:
          'Telling a mechanic "my car makes a noise" leads to guessing. Saying "it clicks on cold starts right after changing the battery" solves it quickly.',
        howItWorks:
          'Whenever you hit a setup or code error, paste three things: (1) What you ran or tried to do; (2) The exact error message copied verbatim (never paraphrased); (3) The small file snippet involved.',
        whyItWorks:
          'Asking "Explain the root cause first before giving the fix" ensures you actually learn what went wrong instead of blindly pasting patches.',
        keyTerms: [
          { term: 'Root Cause', meaning: 'The underlying reason an error happened — not just the symptom.' },
          { term: 'Verbatim Error', meaning: 'The exact error text copied word for word, including line numbers.' },
        ],
        realAppNote:
          'Remember: never paste real passwords, .env secrets, or private user data into any prompt!',
        concepts: [
          {
            heading: 'Check the environment too',
            body: 'Mention your OS (Mac/Windows) and Node version when asking setup questions so commands match your machine.',
          },
          {
            heading: 'Scrub secrets before pasting',
            body: 'Replace real API keys or tokens with YOUR_KEY_HERE before sharing any config snippet.',
          },
        ],
        mode: 'config',
        starterCode: `# Debugging / Setup Prompt Template:

WHAT I AM DOING: Setting up a Vite + React + TypeScript project on Mac (Node 20).
COMMAND I RAN: npm run build
EXACT ERROR:
"Cannot find module './components/Header' or its corresponding type declarations."

CODE / FOLDER NOTE: My file is named header.tsx (lowercase h) inside src/components/.

ASK:
1. Explain in plain English why this failed.
2. Give the smallest safe fix (do not rewrite unrelated files).
3. Tell me how to avoid this mistake next time.`,
        challenge: {
          prompt: 'Add a short reminder line noting to remove or mask any real .env secrets before pasting errors.',
          hint: 'Add a line like: NOTE: All secrets and API keys were removed before sharing.',
          checkLabel: 'Verify safe error prompt',
          requiredTokens: ['EXACT ERROR:', 'Explain', 'secrets'],
        },
      },
      {
        id: 'reviewing-generated-code',
        trackId: 'ai-prompting',
        number: '6.4',
        title: 'Reviewing & Trusting Generated Code',
        duration: '15 min',
        summary: 'Use a simple 5-point safety checklist before keeping any code chunk in a real application.',
        objective: 'Spot three real red flags inside a small generated code snippet before shipping it.',
        analogy:
          'Think of AI like a fast junior assistant. It writes drafts quickly, but you are the editor who checks facts, locks the doors, and makes sure nothing important was skipped.',
        howItWorks:
          'Scan every chunk for 5 things: (1) Hardcoded secrets or API keys? (2) Unvalidated user input or raw innerHTML? (3) Missing loading/error handling? (4) Unnecessary huge packages? (5) Do you understand what every function does?',
        whyItWorks:
          'Because you learned fundamentals in Tracks 00–05, you now have the eyes to catch subtle bugs and security leaks that pure copy-pasters miss.',
        keyTerms: [
          { term: 'Hardcoded Secret', meaning: 'A real key or password typed directly inside source code (big security risk).' },
          { term: 'XSS Risk', meaning: 'Inserting untrusted user text directly into innerHTML so scripts can run.' },
          { term: 'Code Review', meaning: 'Reading a draft carefully for safety, clarity, and edge cases before saving.' },
        ],
        realAppNote:
          'You can even paste a chunk back into a fresh prompt with: "Audit this strictly for hardcoded secrets, XSS, missing validation, and unclear names."',
        concepts: [
          {
            heading: 'Look for red flags immediately',
            body: 'Spot real keys ("sk-..."), allow read, write: if true, empty catch blocks, and raw innerHTML with user input.',
          },
          {
            heading: 'Never merge code you cannot summarize',
            body: 'If you cannot explain a function in 1–2 plain sentences, ask for a simpler version or line-by-line walkthrough.',
          },
        ],
        mode: 'config',
        starterCode: `# Review this snippet — it has 3 classic red flags!

const API_KEY = "sk-live-fake-example-key-123"; // Red flag 1: secret in client code!

function showComment(userText) {
  document.querySelector('#comment').innerHTML = userText; // Red flag 2: raw innerHTML!
}

async function saveNote(text) {
  try {
    await sendToServer(text);
  } catch (e) {
    // Red flag 3: silent catch hides errors completely!
  }
}`,
        challenge: {
          prompt: 'Replace the hardcoded secret with process.env.API_KEY and innerHTML with textContent inside the snippet above.',
          hint: 'Change "sk-live-fake-example-key-123" to process.env.API_KEY and .innerHTML to .textContent.',
          checkLabel: 'Verify security fixes',
          requiredTokens: ['process.env.API_KEY', 'textContent'],
        },
      },
    ],
  },
];

export const ALL_LESSONS: Lesson[] = CURRICULUM_TRACKS.flatMap((t) => t.lessons);

