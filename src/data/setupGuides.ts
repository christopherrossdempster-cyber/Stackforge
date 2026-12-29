export interface CommandToken {
  part: string;
  meaning: string;
}

export interface SetupStep {
  id: string;
  groupId: string;
  title: string;
  summary: string;
  command?: string;
  commandLabel?: string;
  whyItMatters: string;
  pitfall: string;
  tokens?: CommandToken[];
}

export interface SetupGroup {
  id: string;
  number: string;
  title: string;
  duration: string;
  description: string;
  steps: SetupStep[];
}

export const SETUP_GUIDES: SetupGroup[] = [
  {
    id: 'local-machine',
    number: '01',
    title: 'Local Machine & Tooling',
    duration: '15 min',
    description: 'Set up a clean, reliable laptop environment for modern JavaScript and TypeScript development.',
    steps: [
      {
        id: 'install-node-lts',
        groupId: 'local-machine',
        title: 'Install Node.js LTS via nvm',
        summary: 'Use Node Version Manager (nvm) instead of a one-off installer so you can switch versions per project.',
        command: 'nvm install --lts && nvm use --lts && node -v',
        commandLabel: 'Install and activate Node LTS',
        whyItMatters: 'Different projects require different Node versions. LTS (Long-Term Support) avoids breaking experimental changes.',
        pitfall: 'Avoid installing Node globally with sudo — it causes npm permission errors later.',
        tokens: [
          { part: 'nvm', meaning: 'Node Version Manager CLI tool.' },
          { part: 'install --lts', meaning: 'Downloads the latest stable Long-Term Support release.' },
          { part: '&&', meaning: 'Runs the next command only if the previous one succeeded.' },
          { part: 'node -v', meaning: 'Prints the active Node.js version to verify setup.' },
        ],
      },
      {
        id: 'configure-git-identity',
        groupId: 'local-machine',
        title: 'Configure Git name, email & default branch',
        summary: 'Set your identity once globally so every commit is attributed cleanly and branches default to main.',
        command: 'git config --global init.defaultBranch main && git config --global user.name "Your Name"',
        commandLabel: 'Set global Git defaults',
        whyItMatters: 'Git tracks author metadata on every commit. Using main matches GitHub and CI platform defaults.',
        pitfall: 'Make sure user.email matches the email verified on your GitHub account so commits link to your profile.',
        tokens: [
          { part: 'git config', meaning: 'Reads or writes Git configuration options.' },
          { part: '--global', meaning: 'Applies to every repository under your OS user account.' },
          { part: 'init.defaultBranch main', meaning: 'Names the first branch "main" on every new repo.' },
        ],
      },
      {
        id: 'configure-editor',
        groupId: 'local-machine',
        title: 'Install core VS Code extensions',
        summary: 'Add formatting, linting, and Tailwind IntelliSense so your editor catches bugs as you type.',
        command: 'code --install-extension dbaeumer.vscode-eslint esbenp.prettier-vscode bradlc.vscode-tailwindcss',
        commandLabel: 'Install recommended extensions',
        whyItMatters: 'Format-on-save eliminates style arguments and instant lint underlines catch missing imports before runtime.',
        pitfall: 'Do not install five overlapping formatters — stick to Prettier for formatting and ESLint for logic checks.',
      },
      {
        id: 'create-ssh-key',
        groupId: 'local-machine',
        title: 'Set up SSH authentication for GitHub',
        summary: 'Generate an Ed25519 SSH key so you can push and pull without typing passwords.',
        command: 'ssh-keygen -t ed25519 -C "you@example.com"',
        commandLabel: 'Generate modern SSH key',
        whyItMatters: 'Password authentication over HTTPS is deprecated on major Git hosts. SSH keys are faster and safer.',
        pitfall: 'Only paste the public key (~/.ssh/id_ed25519.pub) into GitHub — never share the private key file.',
        tokens: [
          { part: 'ssh-keygen', meaning: 'Creates a public/private cryptographic key pair.' },
          { part: '-t ed25519', meaning: 'Selects the modern, compact Ed25519 algorithm.' },
          { part: '-C "..."', meaning: 'Adds a human-readable label comment to the key.' },
        ],
      },
    ],
  },
  {
    id: 'project-bootstrap',
    number: '02',
    title: 'React + TypeScript Project Setup',
    duration: '20 min',
    description: 'Scaffold a clean production-ready web app from an empty folder to a running local server.',
    steps: [
      {
        id: 'scaffold-vite-app',
        groupId: 'project-bootstrap',
        title: 'Create a Vite + React + TypeScript project',
        summary: 'Use Vite for fast startup, clean ES modules, and straightforward production bundling.',
        command: 'npm create vite@latest my-app -- --template react-ts',
        commandLabel: 'Scaffold React + TypeScript app',
        whyItMatters: 'Vite separates instant local dev serving from optimized Rollup production builds.',
        pitfall: 'Notice the double dash (--) before --template — without it, npm swallows the flag instead of passing it to Vite.',
        tokens: [
          { part: 'npm create vite@latest', meaning: 'Runs the latest official Vite project generator.' },
          { part: 'my-app', meaning: 'Folder name that will be created.' },
          { part: '--', meaning: 'Passes remaining flags straight to the generator.' },
          { part: '--template react-ts', meaning: 'Uses the React + TypeScript starter layout.' },
        ],
      },
      {
        id: 'install-tailwind-icons',
        groupId: 'project-bootstrap',
        title: 'Install dependencies & Tailwind CSS',
        summary: 'Install node_modules and add Tailwind v4 plus Lucide icons for crisp UI styling.',
        command: 'npm install && npm install tailwindcss @tailwindcss/vite lucide-react',
        commandLabel: 'Install Tailwind and icons',
        whyItMatters: 'Installing packages once updates both package.json and package-lock.json so builds stay reproducible.',
        pitfall: 'Never commit the node_modules/ directory to Git — it can hold tens of thousands of files.',
      },
      {
        id: 'init-gitignore-env',
        groupId: 'project-bootstrap',
        title: 'Verify .gitignore and create .env.example',
        summary: 'Ensure secrets, build output, and local dependencies are ignored from your very first commit.',
        command: 'printf "node_modules\\ndist\\n.env\\n.env.local\\n" > .gitignore',
        commandLabel: 'Write safe .gitignore defaults',
        whyItMatters: 'Catching .env in .gitignore on day one prevents accidentally leaking API keys into commit history.',
        pitfall: 'Deleting a secret in a second commit does NOT remove it from Git history — always rotate leaked keys.',
      },
      {
        id: 'first-git-commit',
        groupId: 'project-bootstrap',
        title: 'Make your baseline Git commit',
        summary: 'Record the clean working starter state before adding custom features.',
        command: 'git init && git add . && git commit -m "chore: initial vite react-ts setup"',
        commandLabel: 'Commit baseline project',
        whyItMatters: 'A clean initial commit gives you an instant diff baseline and makes reverting broken experiments effortless.',
        pitfall: 'Run git status before git add . to double-check no temporary downloads or secret files slipped in.',
      },
    ],
  },
  {
    id: 'backend-security',
    number: '03',
    title: 'Database, Auth & Security Setup',
    duration: '20 min',
    description: 'Prepare persistent data, verified sign-in, and database-enforced rules before real users arrive.',
    steps: [
      {
        id: 'design-collection-schema',
        groupId: 'backend-security',
        title: 'Document your data schema first',
        summary: 'Write down every collection path, required field, type, and maximum length before coding UI forms.',
        whyItMatters: 'Matching TypeScript interfaces, form limits, and database rules to one blueprint prevents mismatches.',
        pitfall: 'Storing unbounded arrays inside one document eventually hits the 1 MB limit and drives up write costs.',
      },
      {
        id: 'enable-auth-provider',
        groupId: 'backend-security',
        title: 'Enable verified authentication (Google Sign-In)',
        summary: 'Configure a managed auth provider so you never have to hash, salt, or store user passwords yourself.',
        whyItMatters: 'Managed auth handles token rotation, verified email flags, and OAuth consent safely out of the box.',
        pitfall: 'Remember to add your local preview and production domains to the provider Authorized Domains allowlist.',
      },
      {
        id: 'write-deny-first-rules',
        groupId: 'backend-security',
        title: 'Write deny-by-default security rules',
        summary: 'Start with allow read, write: if false; and explicitly grant access only to verified document owners.',
        command: 'firebase deploy --only firestore:rules',
        commandLabel: 'Deploy updated security rules',
        whyItMatters: 'Every browser client can be inspected or modified. Security rules enforce privacy directly on the database.',
        pitfall: 'Never ship test-mode rules (allow read, write: if true) to a live URL — bots actively scan for open databases.',
        tokens: [
          { part: 'firebase deploy', meaning: 'Uploads project configuration to your Firebase backend.' },
          { part: '--only firestore:rules', meaning: 'Deploys security rules without touching hosting or functions.' },
        ],
      },
      {
        id: 'bound-queries-errors',
        groupId: 'backend-security',
        title: 'Add query limits & structured error handling',
        summary: 'Bound every collection query with limit() and wrap reads/writes in clear error handlers.',
        whyItMatters: 'Unbounded listeners consume free-tier quotas quickly, and silent catch blocks hide permission denials.',
        pitfall: 'Always return the unsubscribe function from React useEffect hooks to stop duplicate listeners.',
      },
    ],
  },
  {
    id: 'production-launch',
    number: '04',
    title: 'Production Build & Deployment',
    duration: '15 min',
    description: 'Verify, bundle, configure environment secrets, and smoke-test your live application.',
    steps: [
      {
        id: 'run-typecheck-build',
        groupId: 'production-launch',
        title: 'Run type checking, lint & production build',
        summary: 'Compile your TypeScript and bundle assets locally before pushing to production.',
        command: 'npx tsc --noEmit && npm run lint && npm run build',
        commandLabel: 'Run pre-launch verification',
        whyItMatters: 'Dev servers often forgive unused imports or type warnings that fail strict production builds.',
        pitfall: 'Check that image assets resolve with root-relative paths or ES imports inside the dist/ build output.',
        tokens: [
          { part: 'npx tsc --noEmit', meaning: 'Type-checks the entire codebase without creating JS files.' },
          { part: 'npm run lint', meaning: 'Checks syntax, unused variables, and rule violations.' },
          { part: 'npm run build', meaning: 'Outputs optimized static bundles into dist/.' },
        ],
      },
      {
        id: 'preview-dist-locally',
        groupId: 'production-launch',
        title: 'Smoke-test the compiled dist/ build',
        summary: 'Serve the production bundle locally to verify routing, fonts, and interactive forms.',
        command: 'npm run preview',
        commandLabel: 'Serve production bundle locally',
        whyItMatters: 'Minification and tree-shaking behave differently than development mode. Testing preview catches surprises.',
        pitfall: 'For SPAs with client routes, configure your host to fall back unknown paths to index.html.',
      },
      {
        id: 'configure-prod-env',
        groupId: 'production-launch',
        title: 'Set environment variables in your host console',
        summary: 'Enter production secrets and public URLs in your cloud dashboard — never inside the repository.',
        whyItMatters: 'Separating staging and production environment vars lets you test safely without touching real user data.',
        pitfall: 'Remember to trigger a fresh build or restart after changing client-side VITE_* environment variables.',
      },
      {
        id: 'post-launch-smoke',
        groupId: 'production-launch',
        title: 'Verify sign-in, persistence & mobile view',
        summary: 'Open the live HTTPS URL in a fresh private window and walk through one complete user flow.',
        whyItMatters: 'Testing signed-out, signed-in, refresh persistence, and mobile layout confirms the real user experience.',
        pitfall: 'Check the browser console for any 404 assets or CORS errors on first load.',
      },
    ],
  },
  {
    id: 'github-pages-free',
    number: '05',
    title: 'Free Hosting: GitHub Pages',
    duration: '12 min',
    description: 'Publish simple apps completely free with no credit card — and keep user progress directly on their device using localStorage.',
    steps: [
      {
        id: 'set-relative-base',
        groupId: 'github-pages-free',
        title: 'Use relative paths for GitHub Pages URLs',
        summary: 'GitHub Pages hosts project sites at yourname.github.io/repo-name/, so Vite needs base: "./" and imported images.',
        command: "base: './'  // inside vite.config.ts",
        commandLabel: 'Vite config setting',
        whyItMatters: 'Without relative paths, the browser looks for files at the wrong root address and images or scripts show 404 errors.',
        pitfall: 'Avoid hardcoded strings starting with /src/assets/... — ES-import images instead so Vite bundles them automatically.',
      },
      {
        id: 'use-localstorage-simple',
        groupId: 'github-pages-free',
        title: 'Save progress locally with localStorage',
        summary: 'For personal apps and offline tools, browser localStorage saves data with zero database, zero sign-in, and zero billing.',
        command: "localStorage.setItem('my_app', JSON.stringify(data));",
        commandLabel: 'Save JSON in the browser',
        whyItMatters: 'It lets you ship working apps fast while keeping each visitor’s data private on their own device.',
        pitfall: 'localStorage stays per-browser and does not auto-sync between phone and laptop — always add Export/Import JSON backup buttons for important data.',
        tokens: [
          { part: 'localStorage', meaning: 'Built-in browser storage that stays saved even after closing the tab.' },
          { part: 'setItem(key, val)', meaning: 'Stores text under a chosen name (key) inside the browser.' },
          { part: 'JSON.stringify()', meaning: 'Converts JavaScript objects into plain text so localStorage can store them.' },
        ],
      },
      {
        id: 'enable-pages-actions',
        groupId: 'github-pages-free',
        title: 'Enable GitHub Pages via GitHub Actions',
        summary: 'In your GitHub repo, open Settings → Pages → Build and deployment → Source and select "GitHub Actions".',
        whyItMatters: 'The included .github/workflows/deploy.yml automatically builds dist/ and publishes your latest code every time you push to main.',
        pitfall: 'If the workflow fails on permissions, double-check Settings → Actions → General → Workflow permissions is set cleanly.',
      },
      {
        id: 'verify-live-pages-link',
        groupId: 'github-pages-free',
        title: 'Open your live HTTPS link and test saving',
        summary: 'Wait about 60 seconds after your push, open the Actions URL, save a note or check a box, and refresh the page.',
        whyItMatters: 'Confirming images load, tabs switch, and progress survives a refresh proves your free static deployment is healthy.',
        pitfall: 'If an old version appears right after deploying, do a hard refresh (Cmd + Shift + R or Ctrl + Shift + R).',
      },
    ],
  },
];

export const ALL_SETUP_STEPS: SetupStep[] = SETUP_GUIDES.flatMap((g) => g.steps);
