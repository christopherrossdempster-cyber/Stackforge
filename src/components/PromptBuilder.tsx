import { Check, Copy } from 'lucide-react';
import { useMemo, useState } from 'react';

interface PromptRecipe {
  id: string;
  label: string;
  context: string;
  goal: string;
  constraints: string;
  output: string;
}

const PROMPT_RECIPES: PromptRecipe[] = [
  {
    id: 'ui-component',
    label: 'UI Component',
    context: 'I am building a React + TypeScript + Tailwind web app.',
    goal: 'Create one clean form component for adding a new item (title and amount).',
    constraints:
      '- Validate non-empty title and positive number.\n- Show plain-English error messages.\n- Make buttons mobile-friendly.\n- Do not install extra packages.',
    output: 'Return only this component file, followed by 3 bullets explaining how state and validation work.',
  },
  {
    id: 'python-script',
    label: 'Python Script',
    context: 'I am an absolute beginner running Python 3 on my laptop.',
    goal: 'Write a short script that reads a list of tasks and prints only the incomplete ones with a count.',
    constraints:
      '- Use plain Python standard library only.\n- Add short beginner-friendly comments.\n- Keep the function small and easy to read.',
    output: 'Return the runnable script, an example of what it prints, and a 2-sentence explanation of the loop.',
  },
  {
    id: 'sql-query',
    label: 'SQL Query',
    context: 'I have a PostgreSQL table called expenses with columns: id, title, category, amount, paid, created_at.',
    goal: 'Write a query to show unpaid expenses sorted from largest amount to smallest.',
    constraints:
      '- Return only title, category, and amount.\n- Limit results to 10 rows for speed.\n- Avoid destructive commands.',
    output: 'Return the SQL query and explain each clause (SELECT, FROM, WHERE, ORDER BY, LIMIT) in plain English.',
  },
  {
    id: 'debug-error',
    label: 'Fix an Error',
    context: 'I am running Vite + React + TypeScript locally (Node 20). I ran npm run build.',
    goal: 'Find the root cause of this exact error: [PASTE VERBATIM ERROR HERE]',
    constraints:
      '- All real passwords and .env secrets have been removed.\n- Suggest the smallest safe fix without rewriting unrelated files.',
    output: 'First explain in plain English why it happened, then show the exact change to make and how to prevent it.',
  },
  {
    id: 'setup-help',
    label: 'Setup & Config',
    context: 'I am setting up a new full-stack web app on my computer for the first time.',
    goal: 'Walk me through creating .env, .env.example, and .gitignore safely.',
    constraints:
      '- Explain which values are safe for the browser vs server-only.\n- Do not include real secrets.',
    output: 'Give step-by-step numbered commands and explain what each command flag does.',
  },
  {
    id: 'safety-review',
    label: 'Review Generated Code',
    context: 'I am reviewing a small code chunk before adding it to my real project.',
    goal: 'Audit this snippet for bugs, security risks, and confusing code: [PASTE CODE SNIPPET HERE]',
    constraints:
      '- Check for hardcoded secrets, raw innerHTML, missing validation, and silent catch blocks.',
    output: 'List any risks by severity in plain English, then provide the cleaned-up version.',
  },
];

export function PromptBuilder() {
  const initial = PROMPT_RECIPES[0];
  const [selectedId, setSelectedId] = useState(initial.id);
  const [context, setContext] = useState(initial.context);
  const [goal, setGoal] = useState(initial.goal);
  const [constraints, setConstraints] = useState(initial.constraints);
  const [output, setOutput] = useState(initial.output);
  const [copied, setCopied] = useState(false);

  const loadRecipe = (recipe: PromptRecipe) => {
    setSelectedId(recipe.id);
    setContext(recipe.context);
    setGoal(recipe.goal);
    setConstraints(recipe.constraints);
    setOutput(recipe.output);
    setCopied(false);
  };

  const assembledPrompt = useMemo(() => {
    const parts = [
      `CONTEXT:\n${context.trim() || '[Describe your app and tech stack]'}`,
      `GOAL:\n${goal.trim() || '[Describe the single code chunk you need]'}`,
      `CONSTRAINTS:\n${constraints.trim() || '- Keep it simple and beginner-friendly.'}`,
      `OUTPUT:\n${output.trim() || 'Return only this chunk plus a short plain-English explanation.'}`,
    ];
    return parts.join('\n\n');
  }, [constraints, context, goal, output]);

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(assembledPrompt);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  };

  return (
    <div className="space-y-6">
      {/* Recipe selector */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-xs font-medium text-slate-500 mr-1">Start from a recipe:</span>
        {PROMPT_RECIPES.map((recipe) => (
          <button
            key={recipe.id}
            type="button"
            onClick={() => loadRecipe(recipe)}
            className={`px-3 py-1.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
              selectedId === recipe.id
                ? 'bg-slate-900 text-white border-slate-900'
                : 'bg-white text-slate-700 border-slate-200 hover:bg-slate-50'
            }`}
          >
            {recipe.label}
          </button>
        ))}
      </div>

      {/* Split Builder + Output */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
        {/* Inputs */}
        <div className="lg:col-span-6 bg-white border border-slate-200 rounded-xl p-6 space-y-5">
          <div>
            <h2 className="text-lg font-bold text-slate-900">Build a 4-part prompt</h2>
            <p className="text-sm text-slate-600 mt-1">
              Filling in these four boxes prevents vague guesses and keeps code chunks small, safe,
              and easy to understand.
            </p>
          </div>

          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-slate-900">
              1. Context — What are you building &amp; using?
            </span>
            <textarea
              value={context}
              onChange={(e) => setContext(e.target.value)}
              rows={2}
              className="w-full p-3 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white resize-y"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-slate-900">
              2. Goal — What single chunk do you need?
            </span>
            <textarea
              value={goal}
              onChange={(e) => setGoal(e.target.value)}
              rows={2}
              className="w-full p-3 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white resize-y"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-slate-900">
              3. Constraints — Rules, validation &amp; limits
            </span>
            <textarea
              value={constraints}
              onChange={(e) => setConstraints(e.target.value)}
              rows={4}
              className="w-full p-3 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white resize-y"
            />
          </label>

          <label className="block space-y-1.5">
            <span className="text-xs font-semibold text-slate-900">
              4. Output — How should it answer you?
            </span>
            <textarea
              value={output}
              onChange={(e) => setOutput(e.target.value)}
              rows={2}
              className="w-full p-3 text-sm bg-slate-50 border border-slate-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-600 focus:bg-white resize-y"
            />
          </label>
        </div>

        {/* Assembled Copyable Prompt */}
        <div className="lg:col-span-6 space-y-4">
          <div className="rounded-xl overflow-hidden border border-slate-800 bg-[#0F172A]">
            <div className="flex items-center justify-between px-4 py-3 bg-[#162033] border-b border-[#24324B]">
              <span className="text-xs font-medium text-slate-300">
                Ready-to-copy prompt
              </span>
              <button
                type="button"
                onClick={handleCopy}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-[#2563EB] rounded-md transition-colors cursor-pointer"
              >
                {copied ? (
                  <>
                    <Check className="w-3.5 h-3.5" />
                    Copied prompt
                  </>
                ) : (
                  <>
                    <Copy className="w-3.5 h-3.5" />
                    Copy prompt
                  </>
                )}
              </button>
            </div>
            <pre className="p-5 text-[13px] font-mono text-slate-100 whitespace-pre-wrap leading-relaxed min-h-[260px]">
              {assembledPrompt}
            </pre>
          </div>

          <div className="bg-white border border-slate-200 rounded-xl p-5 space-y-2.5">
            <h3 className="text-sm font-bold text-slate-900">
              Before pasting the code chunk you get back
            </h3>
            <ul className="space-y-1.5 text-sm text-slate-600">
              <li>1. Make sure no real passwords or API keys are hardcoded.</li>
              <li>2. Test the single chunk immediately before asking for the next one.</li>
              <li>3. Confirm you can explain in 1 sentence what the code does.</li>
              <li>4. Save a clean Git commit once it works.</li>
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
