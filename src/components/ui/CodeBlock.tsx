import React from 'react';

interface CodeBlockProps {
  code: string;
  language?: 'csharp' | 'sql';
  className?: string;
}

const CSHARP_KEYWORDS = new Set([
  'public',
  'private',
  'protected',
  'internal',
  'sealed',
  'class',
  'interface',
  'async',
  'await',
  'var',
  'using',
  'return',
  'new',
  'readonly',
  'const',
  'string',
  'if',
  'true',
  'false',
  'null',
  'Task',
  'IActionResult',
  'CancellationToken',
  'Guid',
  'void',
]);

const SQL_KEYWORDS = new Set([
  'CREATE',
  'OR',
  'ALTER',
  'PROCEDURE',
  'AS',
  'BEGIN',
  'END',
  'SET',
  'NOCOUNT',
  'ON',
  'SELECT',
  'FROM',
  'WHERE',
  'AND',
  'IS',
  'NULL',
  'EXISTS',
  'ORDER',
  'BY',
  'DESC',
  'ASC',
  'OFFSET',
  'ROWS',
  'FETCH',
  'NEXT',
  'ONLY',
  'INT',
  'WITH',
  'NOLOCK',
  'EXEC',
]);

function renderHighlightedLine(line: string, language: 'csharp' | 'sql'): React.ReactNode {
  const trimmed = line.trimStart();
  if (
    (language === 'csharp' && trimmed.startsWith('//')) ||
    (language === 'sql' && trimmed.startsWith('--'))
  ) {
    return <span className="text-slate-500 italic">{line}</span>;
  }

  const tokens = line.split(/(\s+|[()[\]{}.,:;=<>&|+-]+|"[^"]*"|'[^']*')/g);
  const keywordSet = language === 'sql' ? SQL_KEYWORDS : CSHARP_KEYWORDS;

  return tokens.map((token, idx) => {
    if (!token) return null;

    if (
      (token.startsWith('"') && token.endsWith('"')) ||
      (token.startsWith("'") && token.endsWith("'"))
    ) {
      return (
        <span key={idx} className="text-emerald-300">
          {token}
        </span>
      );
    }

    if (token.startsWith('[') && token.endsWith(']')) {
      return (
        <span key={idx} className="text-amber-300">
          {token}
        </span>
      );
    }

    if (keywordSet.has(token)) {
      return (
        <span key={idx} className="text-sky-300 font-medium">
          {token}
        </span>
      );
    }

    if (/^\d+$/.test(token)) {
      return (
        <span key={idx} className="text-amber-300">
          {token}
        </span>
      );
    }

    if (token.startsWith('@') || token.startsWith('_')) {
      return (
        <span key={idx} className="text-indigo-300">
          {token}
        </span>
      );
    }

    if (/^[A-Z][A-Za-z0-9_]*$/.test(token)) {
      return (
        <span key={idx} className="text-cyan-200">
          {token}
        </span>
      );
    }

    return (
      <span key={idx} className="text-slate-200">
        {token}
      </span>
    );
  });
}

export const CodeBlock: React.FC<CodeBlockProps> = ({
  code,
  language = 'csharp',
  className = '',
}) => {
  const lines = code.split('\n');

  return (
    <div
      className={`code-scrollbar overflow-auto rounded-xl border border-slate-700/70 bg-[#090F1D] text-slate-200 shadow-inner ${className}`}
    >
      <pre className="p-4 font-mono text-[0.78rem] leading-[1.6] sm:text-[0.82rem]">
        <code>
          {lines.map((line, index) => (
            <div key={index} className="flex min-w-max">
              <span
                aria-hidden="true"
                className="mr-4 inline-block w-5 select-none text-right text-slate-600"
              >
                {index + 1}
              </span>
              <span className="whitespace-pre">
                {renderHighlightedLine(line, language)}
              </span>
            </div>
          ))}
        </code>
      </pre>
    </div>
  );
};
