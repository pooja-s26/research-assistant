import React from 'react';

/**
 * Lightweight Markdown renderer — no external deps.
 * Handles: headings, bold, italic, inline code, code blocks,
 * unordered/ordered lists, tables, horizontal rules, links.
 */
export default function MarkdownRenderer({ content, className = '' }) {
  if (!content) return null;

  const lines = content.split('\n');
  const elements = [];
  let i = 0;

  while (i < lines.length) {
    const line = lines[i];

    // Fenced code block
    if (line.startsWith('```')) {
      const lang = line.slice(3).trim();
      const codeLines = [];
      i++;
      while (i < lines.length && !lines[i].startsWith('```')) {
        codeLines.push(lines[i]);
        i++;
      }
      elements.push(
        <pre key={i} className="bg-mantle border border-surface1 rounded-lg p-4 overflow-x-auto my-4">
          <code className="text-sm text-green font-mono">{codeLines.join('\n')}</code>
        </pre>
      );
      i++;
      continue;
    }

    // Table
    if (line.includes('|') && lines[i + 1]?.match(/^\|[\s\-|]+\|$/)) {
      const headers = line.split('|').filter((c) => c.trim());
      i += 2; // skip separator
      const rows = [];
      while (i < lines.length && lines[i].includes('|')) {
        rows.push(lines[i].split('|').filter((c) => c.trim()));
        i++;
      }
      elements.push(
        <div key={i} className="overflow-x-auto my-4">
          <table className="w-full text-sm border-collapse">
            <thead>
              <tr className="bg-surface1">
                {headers.map((h, j) => (
                  <th key={j} className="border border-surface2 px-3 py-2 text-left text-subtext1 font-semibold">
                    {inline(h.trim())}
                  </th>
                ))}
              </tr>
            </thead>
            <tbody>
              {rows.map((row, ri) => (
                <tr key={ri} className="border-b border-surface1 hover:bg-surface0 transition-colors">
                  {row.map((cell, ci) => (
                    <td key={ci} className="border border-surface1 px-3 py-2 text-subtext1">
                      {inline(cell.trim())}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      );
      continue;
    }

    // Headings
    const h4 = line.match(/^####\s+(.*)/);
    const h3 = line.match(/^###\s+(.*)/);
    const h2 = line.match(/^##\s+(.*)/);
    const h1 = line.match(/^#\s+(.*)/);

    if (h1) { elements.push(<h1 key={i} className="text-2xl font-bold text-text mt-6 mb-3">{inline(h1[1])}</h1>); i++; continue; }
    if (h2) { elements.push(<h2 key={i} className="text-xl font-bold text-text mt-5 mb-2 border-b border-surface1 pb-1">{inline(h2[1])}</h2>); i++; continue; }
    if (h3) { elements.push(<h3 key={i} className="text-lg font-semibold text-text mt-4 mb-2">{inline(h3[1])}</h3>); i++; continue; }
    if (h4) { elements.push(<h4 key={i} className="text-base font-semibold text-subtext1 mt-3 mb-1">{inline(h4[1])}</h4>); i++; continue; }

    // Horizontal rule
    if (line.match(/^---+$/) || line.match(/^\*\*\*+$/)) {
      elements.push(<hr key={i} className="border-surface2 my-4" />);
      i++;
      continue;
    }

    // Unordered list
    if (line.match(/^[-*+]\s/)) {
      const items = [];
      while (i < lines.length && lines[i].match(/^[-*+]\s/)) {
        items.push(lines[i].replace(/^[-*+]\s/, ''));
        i++;
      }
      elements.push(
        <ul key={i} className="list-disc list-inside space-y-1 my-2 ml-2 text-subtext1">
          {items.map((item, j) => <li key={j} className="text-sm leading-relaxed">{inline(item)}</li>)}
        </ul>
      );
      continue;
    }

    // Ordered list
    if (line.match(/^\d+\.\s/)) {
      const items = [];
      while (i < lines.length && lines[i].match(/^\d+\.\s/)) {
        items.push(lines[i].replace(/^\d+\.\s/, ''));
        i++;
      }
      elements.push(
        <ol key={i} className="list-decimal list-inside space-y-1 my-2 ml-2 text-subtext1">
          {items.map((item, j) => <li key={j} className="text-sm leading-relaxed">{inline(item)}</li>)}
        </ol>
      );
      continue;
    }

    // Blank line
    if (line.trim() === '') {
      i++;
      continue;
    }

    // Paragraph
    elements.push(
      <p key={i} className="text-sm text-subtext1 leading-relaxed my-1.5">
        {inline(line)}
      </p>
    );
    i++;
  }

  return <div className={`markdown-content ${className}`}>{elements}</div>;
}

/**
 * Process inline markdown: bold, italic, inline code, links
 */
function inline(text) {
  if (!text) return '';

  const parts = [];
  let remaining = text;
  let key = 0;

  const patterns = [
    { regex: /\*\*([^*]+)\*\*/, render: (m) => <strong key={key++} className="font-semibold text-text">{m[1]}</strong> },
    { regex: /\*([^*]+)\*/, render: (m) => <em key={key++} className="italic">{m[1]}</em> },
    { regex: /`([^`]+)`/, render: (m) => <code key={key++} className="bg-surface1 text-peach px-1 py-0.5 rounded text-xs font-mono">{m[1]}</code> },
    { regex: /\[([^\]]+)\]\(([^)]+)\)/, render: (m) => <a key={key++} href={m[2]} target="_blank" rel="noreferrer" className="text-mauve hover:underline">{m[1]}</a> },
  ];

  while (remaining) {
    let earliest = null;
    let earliestPattern = null;

    for (const p of patterns) {
      const match = remaining.match(p.regex);
      if (match && (earliest === null || match.index < earliest.index)) {
        earliest = match;
        earliestPattern = p;
      }
    }

    if (!earliest) {
      parts.push(remaining);
      break;
    }

    if (earliest.index > 0) {
      parts.push(remaining.slice(0, earliest.index));
    }
    parts.push(earliestPattern.render(earliest));
    remaining = remaining.slice(earliest.index + earliest[0].length);
  }

  return parts;
}
