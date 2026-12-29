import { useEffect, useMemo, useRef } from 'react';

interface CodePreviewFrameProps {
  html: string;
  css?: string;
  js?: string;
  mode?: 'html' | 'js' | 'config' | 'python' | 'sql';
  runId: number;
  title: string;
  onLog: (entry: { kind: 'log' | 'error'; text: string }) => void;
}

/**
 * Renders learner HTML/CSS/JS inside a strict sandboxed iframe (allow-scripts only,
 * no same-origin access) and streams console output back via postMessage.
 */
export function CodePreviewFrame({
  html,
  css = '',
  js = '',
  mode = 'html',
  runId,
  title,
  onLog,
}: CodePreviewFrameProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);
  const onLogRef = useRef(onLog);
  onLogRef.current = onLog;

  useEffect(() => {
    const handleMessage = (event: MessageEvent) => {
      if (event.source !== iframeRef.current?.contentWindow) return;
      const payload = event.data;
      if (payload && payload.source === 'stackforge-sandbox') {
        onLogRef.current({
          kind: payload.kind === 'error' ? 'error' : 'log',
          text: String(payload.text || ''),
        });
      }
    };
    window.addEventListener('message', handleMessage);
    return () => window.removeEventListener('message', handleMessage);
  }, []);

  const srcDoc = useMemo(() => {
    const safeBridge = `
<script>
  (function() {
    const send = (kind, args) => {
      const text = args.map((item) => {
        if (typeof item === 'string') return item;
        try { return JSON.stringify(item); } catch (_) { return String(item); }
      }).join(' ');
      window.parent.postMessage({ source: 'stackforge-sandbox', kind, text }, '*');
    };
    const origLog = console.log.bind(console);
    console.log = function() {
      send('log', Array.from(arguments));
      origLog.apply(console, arguments);
    };
    const origErr = console.error.bind(console);
    console.error = function() {
      send('error', Array.from(arguments));
      origErr.apply(console, arguments);
    };
    window.addEventListener('error', function(e) {
      send('error', [e.message || 'Runtime error']);
    });
    window.addEventListener('unhandledrejection', function(e) {
      send('error', [e.reason && e.reason.message ? e.reason.message : String(e.reason)]);
    });
  })();
</script>`;

    if (mode === 'js') {
      const escapedRunId = String(runId);
      return `<!doctype html>
<html>
<head>
  <meta charset="UTF-8" />
  <style>
    body { margin: 0; padding: 20px; font-family: "IBM Plex Mono", ui-monospace, monospace; background: #0f172a; color: #cbd5e1; font-size: 13px; line-height: 1.6; }
    .line { padding: 4px 0; border-bottom: 1px solid #1e293b; }
    .err { color: #fca5a5; }
    .hint { color: #64748b; font-size: 12px; margin-bottom: 10px; }
  </style>
  ${safeBridge}
</head>
<body data-run="${escapedRunId}">
  <div class="hint">Console output</div>
  <div id="out"></div>
  <script>
    (function() {
      const out = document.getElementById('out');
      const append = (text, isErr) => {
        const div = document.createElement('div');
        div.className = 'line' + (isErr ? ' err' : '');
        div.textContent = (isErr ? 'Error: ' : '› ') + text;
        out.appendChild(div);
      };
      const prevLog = console.log;
      console.log = function() {
        const args = Array.from(arguments);
        append(args.map((a) => typeof a === 'string' ? a : JSON.stringify(a)).join(' '), false);
        prevLog.apply(console, args);
      };
      const prevErr = console.error;
      console.error = function() {
        const args = Array.from(arguments);
        append(args.map((a) => String(a)).join(' '), true);
        prevErr.apply(console, args);
      };
      try {
        ${html}
      } catch (err) {
        console.error(err.message || String(err));
      }
    })();
  </script>
</body>
</html>`;
    }

    if (mode === 'python') {
      const printLines = html
        .split('\n')
        .map((line) => line.trim())
        .filter((line) => line.startsWith('print(') && line.endsWith(')'))
        .map((line) => line.slice(6, -1));
      const safeOut =
        printLines.length > 0
          ? printLines
              .map((expr) => `› print(${expr})`)
              .join('\n')
              .replace(/&/g, '&amp;')
              .replace(/</g, '&lt;')
              .replace(/>/g, '&gt;')
          : 'Add a print(...) line to see it listed here.';
      return `<!doctype html>
<html>
<head>
  <meta charset="UTF-8" />
  <style>
    body { margin: 0; padding: 20px; font-family: "IBM Plex Mono", ui-monospace, monospace; background: #0f172a; color: #e2e8f0; font-size: 13px; line-height: 1.65; }
    pre { margin: 0; white-space: pre-wrap; word-break: break-word; color: #cbd5e1; }
    .meta { color: #93c5fd; font-size: 12px; margin-bottom: 12px; padding-bottom: 8px; border-bottom: 1px solid #1e293b; }
    .note { color: #64748b; font-size: 11.5px; margin-top: 16px; line-height: 1.5; }
  </style>
</head>
<body data-run="${runId}">
  <div class="meta">Guided Python output preview (detected print statements)</div>
  <pre>${safeOut}</pre>
  <div class="note">To run full Python locally on your computer, save as <strong>script.py</strong> and run <strong>python3 script.py</strong> in your terminal.</div>
</body>
</html>`;
    }

    if (mode === 'sql') {
      const lower = html.toLowerCase();
      const sampleRows = [
        { title: 'Cloud database', category: 'infra', amount: 25, paid: false },
        { title: 'CI build minutes', category: 'infra', amount: 12, paid: false },
        { title: 'Domain renewal', category: 'infra', amount: 14, paid: true },
        { title: 'Design icons', category: 'assets', amount: 19, paid: true },
      ];
      let rows = sampleRows;
      if (lower.includes('paid = false')) rows = rows.filter((r) => !r.paid);
      else if (lower.includes('paid = true')) rows = rows.filter((r) => r.paid);
      if (lower.includes("'infra'")) rows = rows.filter((r) => r.category === 'infra');
      else if (lower.includes("'assets'")) rows = rows.filter((r) => r.category === 'assets');
      if (lower.includes('order by amount desc')) rows = [...rows].sort((a, b) => b.amount - a.amount);
      else if (lower.includes('order by amount asc')) rows = [...rows].sort((a, b) => a.amount - b.amount);
      const limitMatch = lower.match(/limit\s+(\d+)/);
      if (limitMatch) rows = rows.slice(0, Math.max(0, Number(limitMatch[1])));

      const bodyRows = rows
        .map(
          (r) =>
            `<tr><td>${r.title}</td><td>${r.category}</td><td style="text-align:right;font-variant-numeric:tabular-nums;">$${r.amount}</td></tr>`
        )
        .join('');

      return `<!doctype html>
<html>
<head>
  <meta charset="UTF-8" />
  <style>
    body { margin: 0; padding: 20px; font-family: system-ui, sans-serif; background: #ffffff; color: #0f172a; font-size: 13px; }
    .meta { color: #64748b; font-size: 12px; margin-bottom: 12px; }
    table { width: 100%; border-collapse: collapse; }
    th, td { text-align: left; padding: 9px 10px; border-bottom: 1px solid #e2e8f0; }
    th { font-size: 11.5px; color: #475569; background: #f8fafc; font-weight: 600; }
  </style>
</head>
<body data-run="${runId}">
  <div class="meta">Sample table preview · ${rows.length} matching row${rows.length === 1 ? '' : 's'}</div>
  <table>
    <thead><tr><th>title</th><th>category</th><th style="text-align:right;">amount</th></tr></thead>
    <tbody>${bodyRows || '<tr><td colspan="3" style="color:#64748b;">No rows match this filter.</td></tr>'}</tbody>
  </table>
</body>
</html>`;
    }

    if (mode === 'config') {
      const safePreview = html
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;');
      return `<!doctype html>
<html>
<head>
  <meta charset="UTF-8" />
  <style>
    body { margin: 0; padding: 20px; font-family: "IBM Plex Mono", ui-monospace, monospace; background: #0f172a; color: #e2e8f0; font-size: 13px; line-height: 1.65; }
    pre { margin: 0; white-space: pre-wrap; word-break: break-word; }
    .meta { color: #94a3b8; font-size: 12px; margin-bottom: 12px; padding-bottom: 8px; border-bottom: 1px solid #1e293b; }
  </style>
</head>
<body data-run="${runId}">
  <div class="meta">Formatted preview</div>
  <pre>${safePreview}</pre>
</body>
</html>`;
    }

    return `<!doctype html>
<html>
<head>
  <meta charset="UTF-8" />
  <style>${css}</style>
  ${safeBridge}
</head>
<body data-run="${runId}">
  ${html}
  ${js ? `<script>try { ${js} } catch (err) { console.error(err.message || String(err)); }</script>` : ''}
</body>
</html>`;
  }, [css, html, js, mode, runId]);

  return (
    <iframe
      ref={iframeRef}
      key={runId}
      title={title}
      srcDoc={srcDoc}
      sandbox="allow-scripts"
      className="w-full h-full bg-white border-0 block"
    />
  );
}
