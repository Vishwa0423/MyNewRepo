import type { Asset, AgentInsights } from '@/types';
import { fmtDate } from './lifecycle';

export function buildReasoning(a: Asset): AgentInsights {
  const days = a._days;

  if (!a.inUse) {
    return {
      issue: `${a.ciName} appears inactive and is a candidate for controlled retirement.`,
      reason: `The CI is not actively used, making retirement the lowest-risk and lowest-cost option. EOS date (${fmtDate(a.eosDate)}) still governs governance obligations, but operational necessity is limited. Decommissioning reduces unnecessary vulnerability surface.`,
      path: 'Recommended path: retire through controlled decommissioning after dependency validation and service owner sign-off.',
      steps: [
        'Validate remaining service or reporting dependencies',
        'Confirm retirement approval with owner group and business service owner',
        'Create decommission task and archive supporting configuration evidence',
        'Update CMDB lifecycle status and mark the asset as retired',
        'Recalculate service-level compliance after retirement',
      ],
    };
  }

  if (days < 0) {
    const absDays = Math.abs(days);
    const depsNote = a.deps.length > 0
      ? ` It has ${a.deps.length} downstream dependencies (${a.deps.slice(0, 2).join(', ')}${a.deps.length > 2 ? ', …' : ''}) amplifying blast radius.`
      : '';
    return {
      issue: `${a.ciName} is ${absDays} days past its End of Support date and operating without vendor support.`,
      reason: `This ${a.criticality.toLowerCase()} asset serving "${a.service}" has exceeded its EOS boundary while remaining in active use.${depsNote} Continued operation risks security incidents, unresolvable defects, and audit exceptions. Compliance status: ${a.compliance}.`,
      path: `Recommended path: initiate expedited upgrade to the next supported release. If version gap prevents in-place upgrade, execute migration with parallel-run validation. Target: ${a.product.split(' ')[0]} latest stable.`,
      steps: [
        `Open critical remediation backlog item for ${a.ownerGroup}`,
        'Draft emergency change record for supported target version',
        a.deps.length
          ? `Sequence dependency testing: ${a.deps.join(', ')}`
          : 'No major dependencies — proceed directly to upgrade validation',
        'Validate upgrade in non-production and schedule implementation window',
        'Update compliance status and capture evidence after successful cutover',
        'Notify CISO and change manager of post-EOS status for risk acceptance or escalation',
      ],
    };
  }

  if (days <= 90) {
    return {
      issue: `${a.ciName} reaches End of Support in ${days} days — critical threshold breached.`,
      reason: `With fewer than 90 days remaining, this ${a.criticality.toLowerCase()} asset has entered the critical planning window. The service "${a.service}" depends on this CI, and its ${a.deps.length} dependency/ies require compatibility validation before any upgrade. Without action, the asset will operate unsupported on ${fmtDate(a.eosDate)}.`,
      path: `Recommended path: begin immediate upgrade planning to next supported ${a.product.split(' ')[0]} version. Prioritize change approval and dependency freeze.`,
      steps: [
        `Assign dedicated remediation owner within ${a.ownerGroup}`,
        "Draft urgent change record and link to this CI's risk record",
        a.deps.length
          ? `Freeze and test compatibility for: ${a.deps.join(', ')}`
          : 'Confirm no hidden dependencies in service topology',
        'Validate upgrade in staging environment with production data subset',
        'Execute during next available change window with rollback plan',
        'Obtain post-implementation compliance sign-off',
      ],
    };
  }

  if (days <= 180) {
    return {
      issue: `${a.ciName} will reach End of Support in ${days} days — within the high-risk planning threshold.`,
      reason: `The asset is within the 180-day high-risk window for a ${a.criticality.toLowerCase()} service. Acting now avoids last-minute change congestion and preserves time for dependency testing and approval governance across all ${a.deps.length} dependency/ies.`,
      path: 'Recommended path: structured upgrade to the next supported version. Migration only if technical constraints or dependency gaps block the standard path.',
      steps: [
        `Confirm target supported version of ${a.product} and assign remediation owner`,
        `Assess ${a.deps.length} downstream dependencies for compatibility impact`,
        'Create draft normal change and remediation task in ITSM',
        `Notify ${a.ownerGroup} and service owner with proposed timeline`,
        'Track completion and re-evaluate lifecycle compliance post-change',
      ],
    };
  }

  if (days <= 365) {
    return {
      issue: `${a.ciName} will reach End of Support in ${days} days — entering the planning horizon.`,
      reason: `The CI is in the medium-risk planning window. While no immediate action is required, pre-staging upgrade planning now ensures the organization avoids the high-risk window. Compliance status is currently ${a.compliance}.`,
      path: 'Recommended path: pre-stage upgrade planning in the normal lifecycle window. No emergency action required.',
      steps: [
        'Include in next quarterly lifecycle planning review',
        `Identify target version and estimate upgrade effort for ${a.product}`,
        'Assign provisional owner and draft a readiness checklist',
        'Review dependency compatibility early to unblock future upgrade',
        'Monitor for security advisories against current version',
      ],
    };
  }

  return {
    issue: `${a.ciName} is supported with ${days} days remaining. No immediate action required.`,
    reason: `The CI is in a healthy lifecycle state. Compliance status: ${a.compliance}. Recommended posture is continuous monitoring and pre-emptive planning for the future upgrade cycle.`,
    path: 'Recommended path: continue monitoring. Pre-stage upgrade planning 180 days before EOS.',
    steps: [
      'Maintain CMDB accuracy for version and owner data',
      'Review lifecycle status in the next planning window',
      'Pre-assess target version compatibility before threshold entry',
    ],
  };
}

export const AGENT_THINKING_STEPS = [
  'Observing asset metadata and dependency graph…',
  'Assessing lifecycle risk and computing score…',
  'Generating explainable reasoning and remediation plan…',
  'Drafting action records…',
];

export const AGENT_TOTAL_DELAY_MS = 2700;
