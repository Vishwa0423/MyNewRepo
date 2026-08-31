import React from 'react';
import type { AgentState } from '@/types';

interface Props {
  state: AgentState;
}

const LABELS: Record<AgentState, string> = {
  idle: 'Ready',
  thinking: 'Analyzing…',
  done: 'Analysis complete',
};

const DOT_CLASS: Record<AgentState, string> = {
  idle: 'ready',
  thinking: 'thinking',
  done: 'done',
};

export function AgentStatusPill({ state }: Props) {
  return (
    <div className="agent-pill">
      <div className={`status-dot ${DOT_CLASS[state]}`} />
      <span>{LABELS[state]}</span>
    </div>
  );
}
