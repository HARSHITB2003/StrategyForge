import { motion, AnimatePresence } from 'framer-motion';
import { AGENTS } from '../lib/agents';

const STATUS_LABEL = {
  idle: 'At rest',
  analysing: 'Drafting deposition',
  speaking: 'In deposition',
  under_attack: 'Under cross-examination',
  defending: 'Delivering rebuttal',
  complete: 'Counsel rested',
  error: 'Unavailable'
};

export default function AgentCards({ agentStates = {}, rebuttalsByAgent = {}, attacksByAttacker = {} }) {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
      {AGENTS.map((agent, idx) => {
        const state = agentStates[agent.id] || {};
        const status = state.status || 'idle';
        const round1 = state.round1;
        const Icon = agent.icon;
        const confidence = round1?.confidence || 0;

        const attack = attacksByAttacker[agent.id];
        const rebuttal = rebuttalsByAgent[agent.id];
        const underAttack = status === 'under_attack';
        const active = status === 'analysing' || status === 'speaking' || status === 'defending';

        return (
          <motion.div
            key={agent.id}
            layout
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: idx * 0.05 }}
            className="paper-card relative"
            style={{
              transform: `rotate(${[-0.3, 0.2, -0.15, 0.25, -0.2][idx]}deg)`
            }}
          >
            {/* colored seal strip at top */}
            <div className="h-1.5" style={{ backgroundColor: agent.color }} />

            {/* header */}
            <div className="px-4 pt-3 pb-2 border-b border-dashed border-[#8B8069]">
              <div className="flex items-center justify-between mb-1">
                <div className="font-type text-[9px] tracking-[0.22em] uppercase text-[#6B6252]">
                  {agent.codename}
                </div>
                <div className="font-type text-[9px] tracking-widest text-[#A7282B] tnum">
                  №{String(idx + 1).padStart(3, '0')}
                </div>
              </div>
              <div className="flex items-center gap-2">
                <div
                  className="w-9 h-9 flex items-center justify-center border border-[#1A1814]"
                  style={{ backgroundColor: agent.colorSoft, color: agent.color }}
                >
                  <Icon className="w-5 h-5" strokeWidth={1.5} />
                </div>
                <div className="min-w-0">
                  <div className="font-display font-black text-base uppercase tracking-tight leading-none text-[#1A1814]">
                    {agent.name}
                  </div>
                  <div className="font-serif italic text-[11px] text-[#3A352B] leading-tight truncate mt-0.5">
                    {agent.tagline}
                  </div>
                </div>
              </div>
            </div>

            {underAttack && (
              <motion.div
                initial={{ opacity: 0, scale: 2, rotate: -15 }}
                animate={{ opacity: 0.9, scale: 1, rotate: -8 }}
                className="absolute top-10 right-2 stamp"
                style={{ borderColor: '#A7282B', color: '#A7282B' }}
              >
                CROSSED
              </motion.div>
            )}
            {rebuttal?.response_type === 'concede' && (
              <motion.div
                initial={{ opacity: 0, scale: 2 }}
                animate={{ opacity: 0.9, scale: 1 }}
                className="absolute top-10 right-2 stamp"
                style={{ borderColor: '#A67B2A', color: '#A67B2A' }}
              >
                CONCEDED
              </motion.div>
            )}
            {rebuttal?.response_type === 'defend' && (
              <motion.div
                initial={{ opacity: 0, scale: 2 }}
                animate={{ opacity: 0.9, scale: 1 }}
                className="absolute top-10 right-2 stamp"
                style={{ borderColor: '#3A6B3E', color: '#3A6B3E' }}
              >
                DEFENDED
              </motion.div>
            )}

            {/* body */}
            <div className="px-4 py-3">
              <div className="flex items-center gap-2 mb-2">
                <span
                  className="w-1.5 h-1.5 rounded-full"
                  style={{
                    backgroundColor: active ? agent.color : '#8B8069',
                    animation: active ? 'typewriter-caret 1.2s infinite' : 'none'
                  }}
                />
                <span className="font-type text-[10px] tracking-[0.2em] uppercase text-[#1A1814]">
                  {STATUS_LABEL[status]}
                </span>
              </div>

              <div className="min-h-[96px] font-serif text-[13.5px] leading-[1.5] text-[#1A1814]">
                <AnimatePresence mode="wait">
                  {rebuttal && (
                    <motion.div key="r3" className="fade-ink">
                      <div className={`font-type text-[9px] tracking-[0.25em] uppercase mb-1`}
                        style={{ color: rebuttal.response_type === 'concede' ? '#A67B2A' : '#3A6B3E' }}>
                        {rebuttal.response_type === 'concede' ? '— Conceded —' : '— Defended —'}
                      </div>
                      <p className="line-clamp-4 italic">&ldquo;{rebuttal.rebuttal}&rdquo;</p>
                    </motion.div>
                  )}
                  {!rebuttal && attack && (
                    <motion.div key="r2" className="fade-ink">
                      <div className="font-type text-[9px] tracking-[0.25em] uppercase mb-1 text-[#A7282B]">
                        — Challenging {attack.target} —
                      </div>
                      <p className="line-clamp-4 italic">&ldquo;{attack.critique}&rdquo;</p>
                    </motion.div>
                  )}
                  {!rebuttal && !attack && round1 && (
                    <motion.div key="r1" className="fade-ink">
                      <div className="font-type text-[9px] tracking-[0.25em] uppercase mb-1" style={{ color: agent.color }}>
                        — Opening Deposition —
                      </div>
                      <p className="line-clamp-5">{round1.analysis}</p>
                    </motion.div>
                  )}
                  {!round1 && status === 'analysing' && (
                    <motion.div key="loading" className="text-[#6B6252] italic">
                      Drafting deposition<span className="caret" />
                    </motion.div>
                  )}
                  {!round1 && status === 'idle' && (
                    <motion.div key="idle" className="text-[#8B8069] italic">
                      Awaiting instruction&hellip;
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>

              <hr className="rule-thin my-3" />

              <div className="flex items-center justify-between">
                <span className="font-type text-[9px] tracking-[0.22em] uppercase text-[#6B6252]">Conviction</span>
                <span className="font-type text-[10px] tnum" style={{ color: agent.color }}>{confidence}%</span>
              </div>
              <div className="h-[3px] bg-[#DACFB3] mt-1 relative">
                <motion.div
                  initial={{ width: 0 }}
                  animate={{ width: `${confidence}%` }}
                  transition={{ duration: 0.7 }}
                  className="absolute inset-y-0 left-0"
                  style={{ backgroundColor: agent.color }}
                />
              </div>
            </div>
          </motion.div>
        );
      })}
    </div>
  );
}
