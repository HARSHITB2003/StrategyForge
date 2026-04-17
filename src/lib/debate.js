import { callAgent, hasApiKey } from './groq';
import { AGENTS, STRATEGIST, ATTACK_PAIRINGS, getAgent } from './agents';
import { FALLBACK_DEBATE } from './examples';

const wait = (ms) => new Promise(r => setTimeout(r, ms));

function genericOpening(agent, problem) {
  return {
    position: `${agent.name} perspective unavailable.`,
    analysis: `The ${agent.name.toLowerCase()} perspective could not be generated in time. Continuing with partial data on: "${problem.slice(0, 80)}${problem.length > 80 ? '…' : ''}".`,
    key_claims: ['Analysis unavailable'],
    confidence: 40,
    initial_recommendation: 'Revisit this agent output manually.'
  };
}

function genericRebuttal() {
  return {
    response_type: 'concede',
    rebuttal: 'Unable to respond in time; conceding conservatively.',
    revised_position: 'Position tentatively conceded pending manual review.',
    concession_detail: 'Auto-concession (response generation failed).',
    updated_confidence: 45
  };
}

export async function runDebate(problem, {
  onPhase,
  onAgentUpdate,
  onAttack,
  onRebuttal,
  onFeed,
  onSynthesis,
  useFallback = false
}) {
  if (useFallback || !hasApiKey()) {
    return runFallback(problem, { onPhase, onAgentUpdate, onAttack, onRebuttal, onFeed, onSynthesis });
  }

  try {
    // PHASE 1 — parallel opening statements
    onPhase?.('round1');
    AGENTS.forEach(a => onAgentUpdate?.(a.id, { status: 'analysing' }));

    const userR1 = (agent) => `The business problem is: "${problem}"

Deliver your opening statement. Analyse this from YOUR perspective and YOUR priorities. Be specific. Take a clear position. Maximum 250 words.

Return JSON:
{
  "position": "Your core argument in one sentence",
  "analysis": "Your full opening statement (250 words max)",
  "key_claims": ["claim1", "claim2", "claim3"],
  "confidence": 0-100,
  "initial_recommendation": "Your recommended action"
}`;

    const r1 = await Promise.all(AGENTS.map(async (agent) => {
      try {
        const res = await callAgent(agent.systemPrompt, userR1(agent), 0.8);
        onAgentUpdate?.(agent.id, { status: 'complete', round1: res });
        onFeed?.({ agentId: agent.id, round: 1, text: res.position || res.analysis });
        return { ...agent, round1: res };
      } catch (e) {
        const fallback = genericOpening(agent, problem);
        onAgentUpdate?.(agent.id, { status: 'error', round1: fallback });
        onFeed?.({ agentId: agent.id, round: 1, text: fallback.position });
        return { ...agent, round1: fallback };
      }
    }));

    // PHASE 2 — sequential cross-examination
    onPhase?.('round2');
    const allPositions = r1.map(a => `${a.id.toUpperCase()} AGENT: ${a.round1.analysis}`).join('\n\n');

    const attacks = [];
    for (const pairing of ATTACK_PAIRINGS) {
      const attacker = r1.find(a => a.id === pairing.attacker);
      const target = r1.find(a => a.id === pairing.target);
      onAgentUpdate?.(attacker.id, { status: 'speaking' });
      onAgentUpdate?.(target.id, { status: 'under_attack' });

      const userR2 = `The business problem: "${problem}"

Here are ALL opening statements from Round 1:
${allPositions}

You are attacking ${target.id.toUpperCase()} AGENT's position. Find the WEAKEST claim in their argument. Challenge it with evidence or logic. Be direct. Be specific. Name the exact claim you are refuting and explain why it is wrong or incomplete.

Return JSON:
{
  "target_agent": "${target.id}",
  "claim_attacked": "The specific claim you are challenging",
  "critique": "Your challenge (200 words max, be sharp and specific)",
  "evidence": "Data or logic supporting your challenge",
  "suggested_correction": "What the target agent should concede or revise",
  "attack_confidence": 0-100
}`;

      let res;
      try {
        res = await callAgent(attacker.systemPrompt, userR2, 0.75);
      } catch (e) {
        res = {
          target_agent: target.id,
          claim_attacked: 'Attack unavailable',
          critique: 'Unable to complete this critique.',
          evidence: '',
          suggested_correction: '',
          attack_confidence: 40
        };
      }
      const attack = { attacker: pairing.attacker, target: pairing.target, ...res };
      attacks.push(attack);
      onAttack?.(attack);
      onFeed?.({ agentId: attacker.id, round: 2, text: res.critique || 'Cross-examination', target: target.id });
      onAgentUpdate?.(attacker.id, { status: 'complete' });
      onAgentUpdate?.(target.id, { status: 'complete' });
      await wait(800);
    }

    // PHASE 3 — sequential rebuttals
    onPhase?.('round3');
    const rebuttals = [];
    for (const attack of attacks) {
      const defender = r1.find(a => a.id === attack.target);
      onAgentUpdate?.(defender.id, { status: 'defending' });

      const userR3 = `The business problem: "${problem}"

Your opening position was: ${defender.round1.analysis}

${attack.attacker.toUpperCase()} AGENT has challenged your position:
"${attack.critique}"

They specifically attacked your claim: "${attack.claim_attacked}"
Their evidence: "${attack.evidence}"

You MUST either:
A) DEFEND: Explain why your original claim stands despite the challenge. Provide counter-evidence.
B) CONCEDE: Acknowledge the challenge has merit and revise your position.

Do NOT hedge. Pick DEFEND or CONCEDE clearly.

Return JSON:
{
  "response_type": "defend" or "concede",
  "rebuttal": "Your defence or concession (200 words max)",
  "revised_position": "Your updated position after this exchange",
  "concession_detail": "What specifically you are conceding (empty string if defending)",
  "updated_confidence": 0-100
}`;

      let res;
      try {
        res = await callAgent(defender.systemPrompt, userR3, 0.7);
      } catch (e) {
        res = genericRebuttal();
      }
      const rebuttal = { defender: attack.target, attacker: attack.attacker, ...res };
      rebuttals.push(rebuttal);
      onRebuttal?.(rebuttal);
      onFeed?.({ agentId: defender.id, round: 3, text: (res.response_type === 'concede' ? 'CONCEDE: ' : 'DEFEND: ') + (res.rebuttal || ''), responseType: res.response_type });
      onAgentUpdate?.(defender.id, { status: 'complete' });
      await wait(800);
    }

    // PHASE 4 — synthesis
    onPhase?.('synthesis');

    const transcript = `
BUSINESS PROBLEM: "${problem}"

=== ROUND 1: OPENING STATEMENTS ===
${r1.map(a => `${a.id.toUpperCase()}: ${a.round1.analysis}\nKey Claims: ${(a.round1.key_claims || []).join(', ')}\nConfidence: ${a.round1.confidence}%`).join('\n\n')}

=== ROUND 2: CROSS-EXAMINATION ===
${attacks.map(a => `${a.attacker.toUpperCase()} attacks ${a.target.toUpperCase()}:\nClaim challenged: "${a.claim_attacked}"\nCritique: ${a.critique}\nEvidence: ${a.evidence}`).join('\n\n')}

=== ROUND 3: REBUTTALS ===
${rebuttals.map(r => `${r.defender.toUpperCase()} ${r.response_type === 'concede' ? 'CONCEDES to' : 'DEFENDS against'} ${r.attacker.toUpperCase()}:\n${r.rebuttal}${r.concession_detail ? '\nConceded: ' + r.concession_detail : ''}\nUpdated confidence: ${r.updated_confidence}%`).join('\n\n')}
`;

    const userSynth = `Here is the complete 3-round debate transcript:
${transcript}

Produce the FINAL STRATEGY. Integrate the strongest surviving arguments. Attribute each recommendation to the agent whose argument won.

Return JSON:
{
  "strategy_title": "One-line strategy name",
  "executive_summary": "3-4 sentence summary",
  "consensus_points": [{"point": "...", "supporting_agents": ["agent1","agent2"]}],
  "resolved_conflicts": [{"conflict": "...", "resolution": "...", "winning_agent": "id", "losing_agent": "id", "reasoning": "..."}],
  "concessions_incorporated": [{"agent": "id", "concession": "...", "impact": "..."}],
  "final_recommendations": [{"recommendation": "...", "attributed_to": "id", "priority": "high|medium|low", "timeline": "..."}],
  "remaining_risks": ["..."],
  "viability_score": 0-100,
  "killer_question": "..."
}`;

    let synthesis;
    try {
      synthesis = await callAgent(STRATEGIST.systemPrompt, userSynth, 0.4);
    } catch (e) {
      synthesis = basicSynthesisFromR1(r1, problem);
    }

    onSynthesis?.(synthesis);
    return {
      problem,
      round1: Object.fromEntries(r1.map(a => [a.id, a.round1])),
      round2: attacks,
      round3: rebuttals,
      synthesis
    };
  } catch (err) {
    console.error('Debate failed, using fallback', err);
    return runFallback(problem, { onPhase, onAgentUpdate, onAttack, onRebuttal, onFeed, onSynthesis });
  }
}

function basicSynthesisFromR1(r1, problem) {
  return {
    strategy_title: 'Partial synthesis (synthesis call failed)',
    executive_summary: `Based on opening statements only. Problem: ${problem.slice(0, 120)}…`,
    consensus_points: [],
    resolved_conflicts: [],
    concessions_incorporated: [],
    final_recommendations: r1.map(a => ({
      recommendation: a.round1.initial_recommendation || a.round1.position,
      attributed_to: a.id,
      priority: 'medium',
      timeline: 'TBD'
    })),
    remaining_risks: ['Synthesis was unavailable; recommendations are un-reconciled'],
    viability_score: 55,
    killer_question: 'Which of these un-reconciled recommendations has the most evidence?'
  };
}

async function runFallback(problem, cbs) {
  const { onPhase, onAgentUpdate, onAttack, onRebuttal, onFeed, onSynthesis } = cbs;
  const f = FALLBACK_DEBATE;

  onPhase?.('round1');
  AGENTS.forEach(a => onAgentUpdate?.(a.id, { status: 'analysing' }));
  await wait(800);
  for (const agent of AGENTS) {
    const r1 = f.round1[agent.id];
    onAgentUpdate?.(agent.id, { status: 'complete', round1: r1 });
    onFeed?.({ agentId: agent.id, round: 1, text: r1.position });
    await wait(450);
  }

  onPhase?.('round2');
  await wait(400);
  for (const a of f.round2) {
    onAgentUpdate?.(a.attacker, { status: 'speaking' });
    onAgentUpdate?.(a.target, { status: 'under_attack' });
    onAttack?.(a);
    onFeed?.({ agentId: a.attacker, round: 2, text: a.critique, target: a.target });
    await wait(900);
    onAgentUpdate?.(a.attacker, { status: 'complete' });
    onAgentUpdate?.(a.target, { status: 'complete' });
  }

  onPhase?.('round3');
  await wait(400);
  for (const r of f.round3) {
    onAgentUpdate?.(r.defender, { status: 'defending' });
    onRebuttal?.(r);
    onFeed?.({ agentId: r.defender, round: 3, text: (r.response_type === 'concede' ? 'CONCEDE: ' : 'DEFEND: ') + r.rebuttal, responseType: r.response_type });
    await wait(900);
    onAgentUpdate?.(r.defender, { status: 'complete' });
  }

  onPhase?.('synthesis');
  await wait(900);
  onSynthesis?.(f.synthesis);
  return f;
}
