'use client';

import { useRef, useState, type ReactNode } from 'react';

export function CodeBlock({ children }: { children: ReactNode }) {
  const blockRef = useRef<HTMLPreElement>(null);
  const [copied, setCopied] = useState(false);

  async function copyCode() {
    const code = blockRef.current?.querySelector('code')?.innerText;
    if (!code || !navigator.clipboard) return;
    try {
      await navigator.clipboard.writeText(code);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 1800);
    } catch {
      setCopied(false);
    }
  }

  return (
    <div className="code-block-shell">
      <button className="code-copy" type="button" onClick={copyCode}>
        {copied ? 'Copied' : 'Copy code'}
      </button>
      <pre ref={blockRef}>{children}</pre>
    </div>
  );
}
