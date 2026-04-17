import { motion, AnimatePresence } from 'framer-motion';
import { getAgent } from '../lib/agents';

export default function ConcessionTracker({ rebuttals = [] }) {
  const conceded = rebuttals.filter(r => r.response_type === 'concede').length;
  const defended = rebuttals.filter(r => r.response_type === 'defend').length;

  return (
    <div className="paper-card p-5">
      <div className="flex items-baseline justify-between mb-2">
        <div className="font-display font-black uppercase text-[15px] tracking-tight text-[#1A1814]">
          Ledger of Concessions
        </div>
        <div className="font-type text-[9px] tracking-[0.2em] uppercase text-[#6B6252]">Tab. II</div>
      </div>
      <hr className="rule-thin mb-3" />
      <div className="flex gap-4 mb-3 font-type text-[10px] tracking-widest uppercase">
        <div><span className="text-[#A67B2A] tnum">{conceded}</span> <span className="text-[#6B6252]">Conceded</span></div>
        <div><span className="text-[#3A6B3E] tnum">{defended}</span> <span className="text-[#6B6252]">Defended</span></div>
      </div>
      {rebuttals.length === 0 ? (
        <div className="font-serif italic text-[#8B8069] text-center py-6">— the ledger remains open —</div>
      ) : (
        <ul>
          <AnimatePresence initial={false}>
            {rebuttals.map((r, i) => {
              const agent = getAgent(r.defender);
              const ceded = r.response_type === 'concede';
              return (
                <motion.li
                  key={`${r.defender}-${i}`}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: i * 0.06 }}
                  className="flex items-baseline gap-3 py-2 border-b border-dotted border-[#8B8069]"
                >
                  <span className="font-type text-[10px] tracking-widest text-[#6B6252] tnum shrink-0">
                    {String(i + 1).padStart(2, '0')}.
                  </span>
                  <span className="font-display font-black uppercase text-[12px] tracking-tight shrink-0"
                    style={{ color: agent?.color }}>
                    {agent?.name}
                  </span>
                  <span className="font-serif italic text-[12px] text-[#3A352B] shrink-0">
                    {ceded ? 'concedes:' : 'holds the line:'}
                  </span>
                  <span className="font-serif text-[13px] text-[#1A1814] flex-1 min-w-0 truncate">
                    {ceded ? (r.concession_detail || r.rebuttal) : (r.revised_position || r.rebuttal)}
                  </span>
                  <span
                    className="font-type text-[9px] tracking-widest uppercase shrink-0"
                    style={{ color: ceded ? '#A67B2A' : '#3A6B3E' }}
                  >
                    {ceded ? '✕' : '✓'}
                  </span>
                </motion.li>
              );
            })}
          </AnimatePresence>
        </ul>
      )}
    </div>
  );
}
