import { motion } from 'framer-motion';
import { RotateCcw } from 'lucide-react';
import { getAgent } from '../lib/agents';

function ViabilityGauge({ score = 0 }) {
  const radius = 62;
  const circ = 2 * Math.PI * radius;
  const offset = circ - (score / 100) * circ;
  return (
    <div className="relative w-[180px] h-[180px] shrink-0">
      <svg viewBox="0 0 150 150" className="-rotate-90 w-full h-full">
        <circle cx="75" cy="75" r={radius} stroke="#C6B88E" strokeWidth="8" fill="none" />
        <motion.circle
          cx="75" cy="75" r={radius}
          stroke="#A7282B"
          strokeWidth="8"
          strokeLinecap="butt"
          fill="none"
          strokeDasharray={circ}
          initial={{ strokeDashoffset: circ }}
          animate={{ strokeDashoffset: offset }}
          transition={{ duration: 1.8, ease: 'easeOut' }}
        />
      </svg>
      <div className="absolute inset-0 flex flex-col items-center justify-center">
        <div className="font-display font-black text-5xl text-[#1A1814] tnum">{score}</div>
        <div className="font-type text-[10px] tracking-[0.25em] text-[#6B6252]">VIABILITY · C</div>
      </div>
    </div>
  );
}

function AgentName({ id }) {
  const a = getAgent(id);
  if (!a) return null;
  return (
    <span className="inline-flex items-baseline gap-1.5 font-type text-[10px] tracking-[0.2em] uppercase" style={{ color: a.color }}>
      <span className="w-1.5 h-1.5 inline-block" style={{ backgroundColor: a.color }} />
      {a.name}
    </span>
  );
}

function PriorityTag({ p }) {
  const m = (p || 'medium').toLowerCase();
  const color = m === 'high' ? '#A7282B' : m === 'low' ? '#3A6B3E' : '#B4752A';
  return (
    <span className="stamp-box font-type text-[9px] tracking-[0.22em] uppercase" style={{ color }}>
      {m}
    </span>
  );
}

export default function SynthesisReport({ synthesis, onReset }) {
  if (!synthesis) return null;

  return (
    <motion.section
      initial={{ opacity: 0, y: 40 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className="paper-card overflow-hidden mt-8 relative"
    >
      {/* top double rule banner */}
      <div className="border-b-4 border-double border-[#1A1814] bg-[#E6DCC3] px-6 sm:px-10 py-5">
        <div className="flex items-baseline justify-between font-type text-[10px] tracking-[0.3em] uppercase text-[#6B6252] mb-2">
          <span>BRIEF № 001 / FINAL</span>
          <span className="text-[#A7282B]">— VERDICT DELIVERED —</span>
        </div>
        <div className="font-display font-black uppercase text-xs tracking-[0.4em] text-[#A7282B] mb-1">
          Judgment of the Chief Adjudicator
        </div>
        <h2 className="font-display font-black text-[clamp(1.6rem,3.4vw,2.8rem)] leading-[1.02] text-[#1A1814]">
          {synthesis.strategy_title}
        </h2>
      </div>

      {/* executive summary + gauge */}
      <div className="px-6 sm:px-10 py-8 border-b border-[#1A1814] bg-[#EFE8D9] flex flex-col lg:flex-row gap-8 items-start relative">
        <div className="absolute top-6 right-10 stamp animate-stamp hidden sm:inline-flex"
          style={{ color: '#1F3A5F', borderColor: '#1F3A5F' }}>
          Filed of Record
        </div>
        <div className="flex-1">
          <div className="divider-dots mb-3">Executive Summary</div>
          <p className="drop-cap font-serif text-[16px] leading-[1.65] text-[#1A1814]">
            {synthesis.executive_summary}
          </p>
        </div>
        <ViabilityGauge score={synthesis.viability_score || 0} />
      </div>

      <div className="p-6 sm:p-10 grid grid-cols-1 md:grid-cols-2 gap-x-10 gap-y-10">
        {/* CONSENSUS */}
        {synthesis.consensus_points?.length > 0 && (
          <section>
            <div className="divider-dots mb-3">I. Points of Consensus</div>
            <ol className="space-y-4">
              {synthesis.consensus_points.map((p, i) => (
                <li key={i}>
                  <div className="flex items-baseline gap-2 mb-1">
                    <span className="font-display font-black text-xl text-[#1A1814] tnum">{i + 1}.</span>
                    <p className="font-serif text-[15px] leading-snug text-[#1A1814]">{p.point}</p>
                  </div>
                  <div className="pl-7 flex flex-wrap gap-3">
                    {(p.supporting_agents || []).map(id => <AgentName key={id} id={id} />)}
                  </div>
                </li>
              ))}
            </ol>
          </section>
        )}

        {/* RESOLVED CONFLICTS */}
        {synthesis.resolved_conflicts?.length > 0 && (
          <section>
            <div className="divider-dots mb-3">II. Resolved Disputes</div>
            <ol className="space-y-4">
              {synthesis.resolved_conflicts.map((c, i) => {
                const winner = getAgent(c.winning_agent);
                const loser = getAgent(c.losing_agent);
                return (
                  <li key={i} className="pb-3 border-b border-dotted border-[#8B8069]">
                    <div className="font-type text-[9px] tracking-widest uppercase text-[#6B6252] mb-0.5">Dispute</div>
                    <p className="font-serif italic text-[14px] text-[#1A1814]">{c.conflict}</p>
                    <div className="font-type text-[9px] tracking-widest uppercase text-[#6B6252] mt-2 mb-0.5">Resolution</div>
                    <p className="font-serif text-[14px] text-[#1A1814]">{c.resolution}</p>
                    <div className="mt-2 flex flex-wrap items-center gap-3 text-[11px]">
                      {winner && (
                        <span className="font-type text-[10px] tracking-widest uppercase" style={{ color: winner.color }}>
                          ⚖ Prevailed: <strong>{winner.name}</strong>
                        </span>
                      )}
                      {loser && (
                        <span className="font-type text-[10px] tracking-widest uppercase text-[#8B8069] line-through">
                          {loser.name}
                        </span>
                      )}
                    </div>
                    {c.reasoning && (
                      <p className="mt-2 font-serif italic text-[13px] text-[#3A352B] border-l-2 border-[#1A1814] pl-3">
                        {c.reasoning}
                      </p>
                    )}
                  </li>
                );
              })}
            </ol>
          </section>
        )}

        {/* CONCESSIONS */}
        {synthesis.concessions_incorporated?.length > 0 && (
          <section>
            <div className="divider-dots mb-3">III. Concessions of Counsel</div>
            <ul className="space-y-3">
              {synthesis.concessions_incorporated.map((c, i) => (
                <li key={i} className="pb-3 border-b border-dotted border-[#8B8069]">
                  <div className="flex items-baseline gap-2 mb-1">
                    <AgentName id={c.agent} />
                  </div>
                  <p className="font-serif italic text-[14px] text-[#1A1814] mb-1">&ldquo;{c.concession}&rdquo;</p>
                  <p className="font-serif text-[13px] text-[#3A352B]">
                    <span className="font-type text-[9px] tracking-widest uppercase text-[#A67B2A] mr-1">Effect:</span>
                    {c.impact}
                  </p>
                </li>
              ))}
            </ul>
          </section>
        )}

        {/* RECOMMENDATIONS — full width */}
        {synthesis.final_recommendations?.length > 0 && (
          <section className="md:col-span-2">
            <div className="divider-dots mb-4">IV. The Orders of the Brief</div>
            <ol className="space-y-4">
              {synthesis.final_recommendations.map((rec, i) => {
                const a = getAgent(rec.attributed_to);
                return (
                  <motion.li
                    key={i}
                    initial={{ opacity: 0, x: -8 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: i * 0.07 }}
                    className="flex gap-5 pb-4 border-b border-[#1A1814]"
                  >
                    <div className="font-display font-black text-4xl leading-none text-[#1A1814] tnum shrink-0 w-10 text-right">
                      {String(i + 1).padStart(2, '0')}
                    </div>
                    <div className="flex-1 min-w-0">
                      <p className="font-serif text-[16px] leading-[1.5] text-[#1A1814]">{rec.recommendation}</p>
                      <div className="mt-2 flex flex-wrap items-center gap-3">
                        {a && (
                          <span className="font-type text-[10px] tracking-widest uppercase" style={{ color: a.color }}>
                            Per {a.name}
                          </span>
                        )}
                        <PriorityTag p={rec.priority} />
                        {rec.timeline && (
                          <span className="font-serif italic text-[12px] text-[#3A352B]">
                            by {rec.timeline}
                          </span>
                        )}
                      </div>
                    </div>
                  </motion.li>
                );
              })}
            </ol>
          </section>
        )}

        {/* KILLER QUESTION */}
        {synthesis.killer_question && (
          <section className="md:col-span-2">
            <div className="paper-card-subtle p-6 relative" style={{ borderColor: '#A7282B' }}>
              <div className="absolute -top-3 left-5 bg-[#EFE8D9] px-2 font-type text-[10px] tracking-[0.25em] uppercase text-[#A7282B]">
                The Remaining Question
              </div>
              <p className="font-display italic text-[22px] leading-[1.25] text-[#1A1814]">
                &ldquo;{synthesis.killer_question}&rdquo;
              </p>
              <div className="mt-3 font-type text-[10px] tracking-widest uppercase text-[#6B6252]">
                — Entered as a standing matter —
              </div>
            </div>
          </section>
        )}

        {/* REMAINING RISKS */}
        {synthesis.remaining_risks?.length > 0 && (
          <section className="md:col-span-2">
            <div className="divider-dots mb-3">V. Matters Unresolved</div>
            <ul className="space-y-2">
              {synthesis.remaining_risks.map((r, i) => (
                <li key={i} className="flex items-baseline gap-3 font-serif text-[14px] text-[#1A1814]">
                  <span className="font-type text-[10px] tracking-widest text-[#A7282B] shrink-0">⚠</span>
                  <span>{r}</span>
                </li>
              ))}
            </ul>
          </section>
        )}
      </div>

      {/* footer */}
      <div className="px-6 sm:px-10 py-6 border-t-4 border-double border-[#1A1814] bg-[#E6DCC3] flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <div className="font-display italic text-[#1A1814] text-lg">&mdash; Signed in chambers &mdash;</div>
          <div className="font-type text-[10px] tracking-[0.22em] uppercase text-[#6B6252] mt-1">
            The Chief Adjudicator · on behalf of the Five Counsel
          </div>
        </div>
        <button
          onClick={onReset}
          className="flex items-center gap-2 px-5 py-3 bg-[#1A1814] hover:bg-[#A7282B] text-[#EFE8D9] font-type text-[11px] tracking-[0.3em] uppercase border-2 border-[#1A1814] transition-colors"
        >
          <RotateCcw className="w-3.5 h-3.5" />
          File a New Brief
        </button>
      </div>
    </motion.section>
  );
}
