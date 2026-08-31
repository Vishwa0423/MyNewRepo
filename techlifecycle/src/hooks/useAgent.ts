import { useState, useCallback, useRef } from 'react';
import type { Asset, AgentInsights, AgentState, AuditLevel } from '@/types';
import { buildReasoning, AGENT_THINKING_STEPS, AGENT_TOTAL_DELAY_MS } from '@/utils/agent';

interface UseAgentOptions {
  onAudit: (text: string, level: AuditLevel, assetId: string | null) => void;
}

export function useAgent({ onAudit }: UseAgentOptions) {
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [agentState, setAgentState] = useState<AgentState>('idle');
  const [thinkingMsg, setThinkingMsg] = useState('');
  const [insights, setInsights] = useState<AgentInsights | null>(null);
  const [actionsEnabled, setActionsEnabled] = useState(false);
  const [assetActions, setAssetActions] = useState<Record<string, Record<string, boolean>>>({});
  const timerRefs = useRef<ReturnType<typeof setTimeout>[]>([]);

  const selectAsset = useCallback((id: string) => {
    timerRefs.current.forEach(clearTimeout);
    setSelectedId(id);
    setAgentState('idle');
    setInsights(null);
    setActionsEnabled(false);
    setThinkingMsg('');
  }, []);

  const runAgent = useCallback(
    (asset: Asset) => {
      timerRefs.current.forEach(clearTimeout);
      setAgentState('thinking');
      setActionsEnabled(false);
      setInsights(null);

      // Stage thinking messages
      const stepMs = Math.floor(AGENT_TOTAL_DELAY_MS / AGENT_THINKING_STEPS.length);
      AGENT_THINKING_STEPS.forEach((msg, i) => {
        const t = setTimeout(() => setThinkingMsg(msg), i * stepMs);
        timerRefs.current.push(t);
      });

      const finalTimer = setTimeout(() => {
        const rec = buildReasoning(asset);
        setInsights(rec);
        setAgentState('done');
        setActionsEnabled(true);

        // Auto-draft actions
        const existing = assetActions[asset.id] ?? {};
        const updated = { ...existing };

        if (!updated.task) {
          updated.task = true;
          onAudit(`Draft remediation task generated for ${asset.ownerGroup} — linked to ${asset.ciName}.`, 'info', asset.id);
        }
        if (!updated.notify) {
          updated.notify = true;
          onAudit(`Stakeholder notification prepared for CI owner group and service owner of "${asset.service}".`, 'info', asset.id);
        }
        if ((asset._risk === 'Critical' || asset._risk === 'High') && !updated.change) {
          updated.change = true;
          const lvl: AuditLevel = asset._risk === 'Critical' ? 'crit' : 'high';
          onAudit(`Draft change record created and linked to "${asset.service}" — risk level: ${asset._risk}.`, lvl, asset.id);
        }

        const summaryLevel: AuditLevel = asset._risk === 'Critical' ? 'crit' : asset._risk === 'High' ? 'high' : 'info';
        onAudit(
          `Agent analyzed ${asset.ciName} (${asset.product} ${asset.version}). Risk: ${asset._risk}. Days to EOS: ${asset._days}. Remediation plan generated.`,
          summaryLevel,
          asset.id
        );

        setAssetActions((prev) => ({ ...prev, [asset.id]: updated }));
      }, AGENT_TOTAL_DELAY_MS);

      timerRefs.current.push(finalTimer);
    },
    [assetActions, onAudit]
  );

  const doAction = useCallback(
    (type: string, asset: Asset) => {
      const msgs: Record<string, string> = {
        change: `Change draft finalized for ${asset.ciName}: remediation scope, dependency sequencing, and rollback plan added.`,
        task: `Remediation task assigned to ${asset.ownerGroup} with phased execution checkpoints for ${asset.ciName}.`,
        notify: `Owner notification issued to ${asset.ownerGroup} and service owner for "${asset.service}" — includes EOL remediation path and target timeline.`,
        compliance: `Compliance status updated for ${asset.ciName} to "${asset._days < 0 || asset._risk === 'Critical' ? 'In Remediation' : 'Under Review'}" with audit evidence captured.`,
      };
      const levels: Record<string, AuditLevel> = {
        change: 'high',
        task: 'info',
        notify: 'info',
        compliance: 'ok',
      };
      onAudit(msgs[type] ?? '', levels[type] ?? 'info', asset.id);
      setAssetActions((prev) => ({
        ...prev,
        [asset.id]: { ...(prev[asset.id] ?? {}), [type]: true },
      }));
    },
    [onAudit]
  );

  return {
    selectedId, selectAsset,
    agentState, thinkingMsg,
    insights, actionsEnabled,
    runAgent, doAction,
  };
}
