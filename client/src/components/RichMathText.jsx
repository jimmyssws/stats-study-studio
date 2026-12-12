import React from 'react';
import katex from 'katex';

function renderInlineSegments(text) {
  // Split inline LaTeX ($...$), bold (**...**), and inline code (`...`)
  const parts = [];
  const regex = /(\$[^$\n]+\$|\*\*[^*\n]+\*\*|`[^`\n]+`)/g;
  let lastIndex = 0;
  let match;
  let key = 0;

  while ((match = regex.exec(text)) !== null) {
    if (match.index > lastIndex) {
      parts.push(text.slice(lastIndex, match.index));
    }
    const token = match[0];
    if (token.startsWith('$') && token.endsWith('$')) {
      const expr = token.slice(1, -1);
      try {
        const html = katex.renderToString(expr, {
          displayMode: false,
          throwOnError: false
        });
        parts.push(
          <span
            key={key++}
            className="inline-block align-middle mx-0.5"
            dangerouslySetInnerHTML={{ __html: html }}
          />
        );
      } catch {
        parts.push(<code key={key++} className="font-mono text-xs">{expr}</code>);
      }
    } else if (token.startsWith('**') && token.endsWith('**')) {
      parts.push(
        <strong key={key++} className="font-semibold text-[#191919]">
          {token.slice(2, -2)}
        </strong>
      );
    } else if (token.startsWith('`') && token.endsWith('`')) {
      parts.push(
        <code
          key={key++}
          className="font-mono text-[11px] bg-[#f0f0ed] text-[#191919] px-1.5 py-0.5 rounded"
        >
          {token.slice(1, -1)}
        </code>
      );
    }
    lastIndex = regex.lastIndex;
  }

  if (lastIndex < text.length) {
    parts.push(text.slice(lastIndex));
  }
  return parts;
}

export default function RichMathText({ text }) {
  if (!text) return null;

  // Split by display math blocks $$...$$
  const blocks = text.split(/(\$\$[\s\S]*?\$\$)/g);

  return (
    <div className="space-y-2 text-xs sm:text-[13px] text-[#2a2a2a] leading-relaxed">
      {blocks.map((block, bIdx) => {
        if (!block) return null;

        if (block.startsWith('$$') && block.endsWith('$$')) {
          const expr = block.slice(2, -2).trim();
          try {
            const html = katex.renderToString(expr, {
              displayMode: true,
              throwOnError: false
            });
            return (
              <div
                key={bIdx}
                className="my-2 px-3 py-2.5 rounded-lg bg-[#fbfbfa] border border-[#e8e8e5] overflow-x-auto"
                dangerouslySetInnerHTML={{ __html: html }}
              />
            );
          } catch {
            return (
              <pre key={bIdx} className="font-mono text-xs bg-[#fbfbfa] p-2 rounded">
                {expr}
              </pre>
            );
          }
        }

        // Process non-display lines
        const lines = block.split('\n');
        return (
          <div key={bIdx} className="space-y-1">
            {lines.map((line, lIdx) => {
              const trimmed = line.trim();
              if (!trimmed) return <div key={lIdx} className="h-1" />;
              if (trimmed === '---') {
                return <hr key={lIdx} className="my-2.5 border-[#e8e8e5]" />;
              }
              if (trimmed.startsWith('### ')) {
                return (
                  <h4
                    key={lIdx}
                    className="font-bold text-xs sm:text-sm text-[#191919] pt-2 pb-0.5 border-b border-[#f0f0ed]"
                  >
                    {renderInlineSegments(trimmed.slice(4))}
                  </h4>
                );
              }
              if (trimmed.startsWith('- ')) {
                return (
                  <div key={lIdx} className="flex items-start gap-2 pl-1.5">
                    <span className="text-[#737373] select-none mt-0.5">•</span>
                    <div className="flex-1">{renderInlineSegments(trimmed.slice(2))}</div>
                  </div>
                );
              }
              return <div key={lIdx}>{renderInlineSegments(line)}</div>;
            })}
          </div>
        );
      })}
    </div>
  );
}
