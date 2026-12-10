// The answer as it streams: its light Markdown drawn as paragraphs, headings, lists, code blocks and dividers,
// with the cyan caret at the end of the text while more is coming. Only the links the conversation's guards
// allow are drawn, and those to other sites open in a new tab. A safe answer that replaced what a guard
// stopped is marked, for the site's styles.

import { useMemo } from 'react';
import type { ReactNode } from 'react';
import { answerBlocks, keepAllowedLinks, onSite } from './answerMarkdown.ts';
import type { AnswerBlock, InlineRun } from './answerMarkdown.ts';
import { AnswerCode } from './AnswerCode.tsx';

function Run({ run }: { run: InlineRun }) {
  switch (run.kind) {
    case 'strong':
      return <strong><Runs runs={run.runs} caret={null} /></strong>;
    case 'em':
      return <em><Runs runs={run.runs} caret={null} /></em>;
    case 'code':
      return <code>{run.text}</code>;
    case 'link': {
      const external = !onSite(run.href);
      return (
        <a href={run.href} target={external ? '_blank' : undefined} rel={external ? 'noreferrer' : undefined}>
          <Runs runs={run.runs} caret={null} />
        </a>
      );
    }
    default:
      return <>{run.text}</>;
  }
}

function Runs({ runs, caret }: { runs: InlineRun[]; caret: ReactNode }) {
  return <>{runs.map((run, index) => <Run key={index} run={run} />)}{caret}</>;
}

const RTL_LETTER = /\p{Script=Hebrew}|\p{Script=Arabic}/u;
const LETTER = /\p{L}/u;

function runText(runs: InlineRun[]): string {
  return runs.map((run) => (run.kind === 'text' || run.kind === 'code' ? run.text : runText(run.runs))).join('');
}

// The first strong letter of an item: Hebrew or Arabic reads right to left, any other letter left to right.
// A number or a mark decides nothing.
function itemDirection(runs: InlineRun[]): 'ltr' | 'rtl' | undefined {
  for (const character of runText(runs)) {
    if (RTL_LETTER.test(character)) {
      return 'rtl';
    }
    if (LETTER.test(character)) {
      return 'ltr';
    }
  }
  return undefined;
}

// One direction for the whole list when every item that has a letter agrees. A mixed list, a Latin name
// beside a Hebrew one, leaves the direction to the module, so the numbers stay in one column.
function listDirection(items: InlineRun[][]): 'ltr' | 'rtl' | undefined {
  const directions = items.flatMap((runs) => {
    const direction = itemDirection(runs);
    return direction ? [direction] : [];
  });
  const [first] = directions;
  return first && directions.every((direction) => direction === first) ? first : undefined;
}

function Block({ block, caret }: { block: AnswerBlock; caret: ReactNode }) {
  if (block.kind === 'code') {
    return <AnswerCode language={block.language} text={block.text} caret={caret} />;
  }
  if (block.kind === 'rule') {
    return <><hr />{caret}</>;
  }
  if (block.kind === 'list') {
    // The list has one direction, so its numbers or bullets stay in one column. An item's words sit in a
    // bdi, so a Latin name inside a Hebrew list still reads left to right without moving that column.
    const items = block.items.map((runs, index) => (
      <li key={index}>
        <bdi><Runs runs={runs} caret={index === block.items.length - 1 ? caret : null} /></bdi>
      </li>
    ));
    const dir = listDirection(block.items);
    return block.ordered ? <ol dir={dir} start={block.start}>{items}</ol> : <ul dir={dir}>{items}</ul>;
  }
  const className = block.kind === 'heading' ? 'aic-answer-heading' : undefined;
  return <p className={className}><Runs runs={block.runs} caret={caret} /></p>;
}

export interface AnswerTextProps {
  text: string;
  streaming: boolean;
  linkAllowed: (href: string) => boolean;
  blocked?: boolean;
}

export function AnswerText({ text, streaming, linkAllowed, blocked }: AnswerTextProps) {
  const blocks = useMemo(
    () => keepAllowedLinks(answerBlocks(text, streaming), linkAllowed),
    [text, streaming, linkAllowed],
  );
  if (blocks.length === 0) {
    return null;
  }
  const caret = streaming ? <span className="aic-caret" aria-hidden="true" /> : null;
  return (
    <div className="aic-answer" data-blocked={blocked || undefined}>
      {blocks.map((block, index) => (
        <Block key={index} block={block} caret={index === blocks.length - 1 ? caret : null} />
      ))}
    </div>
  );
}
