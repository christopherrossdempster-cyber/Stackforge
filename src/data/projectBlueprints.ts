export type ProjectStage = 'planning' | 'coding' | 'setup' | 'deployed';

export interface BlueprintPhase {
  id: string;
  label: string;
  tasks: { id: string; text: string }[];
}

export interface ProjectBlueprint {
  id: string;
  title: string;
  description: string;
  stack: string;
  difficulty: string;
  timeEstimate: string;
  phases: BlueprintPhase[];
}

export const STANDARD_PROJECT_PHASES: BlueprintPhase[] = [
  {
    id: 'planning',
    label: '01. Planning & Architecture',
    tasks: [
      { id: 'plan-problem', text: 'Write a 2-sentence problem statement and target user' },
      { id: 'plan-screens', text: 'Sketch the 3 core screens and primary action on each' },
      { id: 'plan-schema', text: 'List database collections, fields, and max string sizes' },
    ],
  },
  {
    id: 'coding',
    label: '02. Core Coding',
    tasks: [
      { id: 'code-layout', text: 'Build responsive semantic layout and navigation' },
      { id: 'code-forms', text: 'Add create, edit, and delete forms with validation' },
      { id: 'code-states', text: 'Handle loading, empty, and error states cleanly' },
    ],
  },
  {
    id: 'setup',
    label: '03. Environment & Security Setup',
    tasks: [
      { id: 'setup-env', text: 'Verify .env is gitignored and .env.example is committed' },
      { id: 'setup-auth', text: 'Connect authentication and gate user-scoped queries' },
      { id: 'setup-rules', text: 'Write and deploy deny-by-default security rules' },
    ],
  },
  {
    id: 'deployed',
    label: '04. Build & Launch',
    tasks: [
      { id: 'launch-build', text: 'Run typecheck, lint, and npm run build with zero errors' },
      { id: 'launch-smoke', text: 'Smoke-test signed-in persistence after full page refresh' },
      { id: 'launch-mobile', text: 'Verify layout on a narrow mobile screen width' },
    ],
  },
];

export const STARTER_BLUEPRINTS: ProjectBlueprint[] = [
  {
    id: 'expense-tracker',
    title: 'Personal Expense Tracker',
    description: 'Log daily spending by category, compute monthly totals, and sync securely to your account.',
    stack: 'React + TypeScript + Firestore',
    difficulty: 'Beginner-friendly',
    timeEstimate: '1–2 weekends',
    phases: STANDARD_PROJECT_PHASES,
  },
  {
    id: 'habit-log',
    title: 'Daily Habit & Focus Log',
    description: 'Track recurring habits, record short daily reflection notes, and view weekly completion rates.',
    stack: 'React + Tailwind + Firebase Auth',
    difficulty: 'Beginner-friendly',
    timeEstimate: '1 weekend',
    phases: STANDARD_PROJECT_PHASES,
  },
  {
    id: 'recipe-library',
    title: 'Recipe & Meal Planner',
    description: 'Save searchable recipes with ingredients, prep steps, and a generated weekly shopping list.',
    stack: 'React + TypeScript + Express + Firestore',
    difficulty: 'Intermediate',
    timeEstimate: '2–3 weekends',
    phases: STANDARD_PROJECT_PHASES,
  },
  {
    id: 'portfolio-site',
    title: 'Developer Portfolio & Notes',
    description: 'Showcase finished applications with architecture write-ups, live links, and clean contact handling.',
    stack: 'React + Vite + Static Hosting',
    difficulty: 'Beginner-friendly',
    timeEstimate: '1 weekend',
    phases: STANDARD_PROJECT_PHASES,
  },
];
