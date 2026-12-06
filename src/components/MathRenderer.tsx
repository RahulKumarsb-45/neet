'use client';

import React, { useMemo } from 'react';
import katex from 'katex';

interface MathBlockProps {
  latex: string;
  displayMode?: boolean;
  className?: string;
}

export function MathBlock({ latex, displayMode = true, className = '' }: MathBlockProps) {
  const html = useMemo(() => {
    try {
      const rendered = katex.renderToString(latex, {
        displayMode,
        throwOnError: false,
        strict: false,
        trust: false,
      });
      // Insert zero-width <wbr /> at KaTeX top-level .katex-base boundaries so wide equations wrap neatly instead of scrolling
      return displayMode
        ? rendered.replaceAll('</span><span class="katex-base">', '</span><wbr /><span class="katex-base">')
        : rendered;
    } catch {
      return latex;
    }
  }, [latex, displayMode]);

  return (
    <span
      className={className}
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}

interface RichMathTextProps {
  text: string;
  className?: string;
}

/**
 * Renders prose containing inline `$...$` and display `$$...$$` KaTeX expressions cleanly.
 */
export function RichMathText({ text, className = '' }: RichMathTextProps) {
  const parts = useMemo(() => {
    const tokens: Array<{ type: 'text' | 'inline' | 'display'; value: string }> = [];
    // Split on $$...$$ or $...$
    const regex = /(\$\$[\s\S]+?\$\$|\$(?:\\.|[^$\n])+?\$)/g;
    let lastIndex = 0;
    let match: RegExpExecArray | null;

    while ((match = regex.exec(text)) !== null) {
      if (match.index > lastIndex) {
        tokens.push({ type: 'text', value: text.slice(lastIndex, match.index) });
      }
      const raw = match[0];
      if (raw.startsWith('$$') && raw.endsWith('$$')) {
        tokens.push({ type: 'display', value: raw.slice(2, -2).trim() });
      } else {
        tokens.push({ type: 'inline', value: raw.slice(1, -1).trim() });
      }
      lastIndex = regex.lastIndex;
    }

    if (lastIndex < text.length) {
      tokens.push({ type: 'text', value: text.slice(lastIndex) });
    }
    return tokens;
  }, [text]);

  return (
    <span className={className}>
      {parts.map((part, idx) => {
        if (part.type === 'text') {
          return <React.Fragment key={idx}>{part.value}</React.Fragment>;
        }
        return (
          <MathBlock
            key={idx}
            latex={part.value}
            displayMode={part.type === 'display'}
            className={part.type === 'display' ? 'block my-1.5' : 'inline-block align-middle mx-0.5'}
          />
        );
      })}
    </span>
  );
}
