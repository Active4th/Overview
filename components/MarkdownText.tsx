import React from 'react';
import { ArrowUpRight, Mail } from 'lucide-react';

interface MarkdownTextProps {
  text: string;
  className?: string;
}

type Token =
  | { type: 'text'; value: string }
  | { type: 'bold'; value: string }
  | { type: 'italic'; value: string }
  | { type: 'code'; value: string }
  | { type: 'link'; label: string; href: string };

function tokenizeInline(input: string): Token[] {
  const tokens: Token[] = [];
  const pattern =
    /(\[[^\]]+\]\([^)]+\)|\*\*[^*]+\*\*|\*[^*]+\*|`[^`]+`)/g;

  let lastIndex = 0;
  let match: RegExpExecArray | null;

  while ((match = pattern.exec(input)) !== null) {
    if (match.index > lastIndex) {
      tokens.push({
        type: 'text',
        value: input.slice(lastIndex, match.index),
      });
    }

    const raw = match[0];
    if (raw.startsWith('[')) {
      const linkMatch = raw.match(/^\[([^\]]+)\]\(([^)]+)\)$/);
      if (linkMatch) {
        tokens.push({
          type: 'link',
          label: linkMatch[1],
          href: linkMatch[2],
        });
      } else {
        tokens.push({ type: 'text', value: raw });
      }
    } else if (raw.startsWith('**')) {
      tokens.push({ type: 'bold', value: raw.slice(2, -2) });
    } else if (raw.startsWith('*')) {
      tokens.push({ type: 'italic', value: raw.slice(1, -1) });
    } else if (raw.startsWith('`')) {
      tokens.push({ type: 'code', value: raw.slice(1, -1) });
    }

    lastIndex = pattern.lastIndex;
  }

  if (lastIndex < input.length) {
    tokens.push({ type: 'text', value: input.slice(lastIndex) });
  }

  return tokens;
}

export function MarkdownText({ text, className }: MarkdownTextProps) {
  const tokens = tokenizeInline(text);

  return (
    <span className={className}>
      {tokens.map((tok, idx) => {
        if (tok.type === 'text') {
          return <React.Fragment key={idx}>{tok.value}</React.Fragment>;
        }
        if (tok.type === 'bold') {
          return (
            <strong key={idx} className="font-semibold text-[#1C1917]">
              {tok.value}
            </strong>
          );
        }
        if (tok.type === 'italic') {
          return (
            <em key={idx} className="italic">
              {tok.value}
            </em>
          );
        }
        if (tok.type === 'code') {
          return (
            <code
              key={idx}
              className="font-mono text-[0.88em] bg-[#F3EFE7] text-[#1B4965] px-1.5 py-0.5 rounded"
            >
              {tok.value}
            </code>
          );
        }
        const isMail = tok.href.startsWith('mailto:');
        return (
          <a
            key={idx}
            href={tok.href}
            {...(isMail
              ? {}
              : { target: '_blank', rel: 'noopener noreferrer' })}
            className="inline-flex items-center gap-1 font-medium text-[#1B4965] underline decoration-[#1B4965]/40 underline-offset-4 hover:text-[#123347] hover:decoration-[#123347] transition-colors focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1B4965] rounded-sm"
          >
            <span>{tok.label}</span>
            {isMail ? (
              <Mail className="w-3.5 h-3.5 shrink-0 opacity-75" aria-hidden="true" />
            ) : (
              <ArrowUpRight className="w-3.5 h-3.5 shrink-0 opacity-75" aria-hidden="true" />
            )}
          </a>
        );
      })}
    </span>
  );
}
