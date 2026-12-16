import React from 'react';

/**
 * A read-only code block: file path, copy button, line numbers and light TSX highlighting.
 * The highlighter is a small tokenizer, not a full parser: comments, strings, keywords,
 * JSX tag names and numbers get a colour, everything else stays plain.
 */

const TOKEN = /(\/\*[\s\S]*?\*\/|\/\/[^\n]*|\{\/\*[\s\S]*?\*\/\})|(`(?:\\.|[^`\\])*`|"(?:\\.|[^"\\\n])*")|\b(import|from|export|const|let|var|return|if|else|interface|type|default|function|new|typeof|as|true|false|null|undefined)\b|(<\/?[A-Za-z][\w.]*)|\b(\d+(?:\.\d+)?)\b/g;

const COLOURS = ['text-neutral-500 italic', 'text-emerald-300', 'text-sky-400', 'text-blue-300', 'text-amber-300'];

const highlight = (code: string): React.ReactNode[] => {
  const out: React.ReactNode[] = [];
  let last = 0;
  let k = 0;
  for (const m of code.matchAll(TOKEN)) {
    const at = m.index ?? 0;
    if (at > last) out.push(code.slice(last, at));
    const group = m.slice(1).findIndex(Boolean);
    out.push(<span key={k++} className={COLOURS[group]}>{m[0]}</span>);
    last = at + m[0].length;
  }
  if (last < code.length) out.push(code.slice(last));
  return out;
};

export const CodeBlock: React.FC<{ path: string; source: string }> = ({ path, source }) => {
  const code = source.replace(/\s+$/, '');
  const lines = code.split('\n').length;
  const [copied, setCopied] = React.useState(false);
  const nodes = React.useMemo(() => highlight(code), [code]);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      /* clipboard blocked: the visitor can still select the text */
    }
  };

  return (
    <figure className="keep-dark min-w-0 max-w-full rounded-2xl border border-line bg-[#07090d] overflow-hidden">
      <figcaption className="flex items-center justify-between gap-3 pl-4 pr-2 py-1.5 border-b border-line">
        <span className="mono text-sm text-neutral-300 truncate">{path}</span>
        <span className="flex items-center gap-3 shrink-0">
          <span className="text-sm text-muted">{lines} lines</span>
          <button
            type="button"
            onClick={copy}
            className="min-h-11 px-4 rounded-full border border-line text-sm font-semibold text-ink hover:border-accent/50 transition-colors"
          >
            <span aria-live="polite">{copied ? 'Copied' : 'Copy'}</span>
          </button>
        </span>
      </figcaption>
      <div className="max-h-[70dvh] overflow-auto overscroll-contain">
        <pre className="flex text-[0.8125rem] leading-6 mono">
          <span className="select-none text-right text-neutral-600 pl-4 pr-4 border-r border-line sticky left-0 bg-[#07090d]" aria-hidden="true">
            {Array.from({ length: lines }, (_, i) => <span key={i} className="block">{i + 1}</span>)}
          </span>
          <code className="block pl-4 pr-6 text-neutral-200 whitespace-pre">{nodes}</code>
        </pre>
      </div>
    </figure>
  );
};
