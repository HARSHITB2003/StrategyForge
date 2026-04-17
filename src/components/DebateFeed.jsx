import { motion, AnimatePresence } from 'framer-motion';
import { useEffect, useRef, useState } from 'react';
import { getAgent } from '../lib/agents';

function formatTime(ts) {
  const d = new Date(ts);
  return `${String(d.getHours()).padStart(2,'0')}:${String(d.getMinutes()).padStart(2,'0')}:${String(d.getSeconds()).padStart(2,'0')}`;
}

const ROUND_NAME = {
  1: 'deposes',
  2: 'challenges',
  3: 'responds'
};

export default function DebateFeed({ entries = [] }) {
  const scrollRef = useRef(null);
  const [expanded, setExpanded] = useState(new Set());

  useEffect(() => {
    if (scrollRef.current) scrollRef.current.scrollTop = scrollRef.current.scrollHeight;
  }, [entries.length]);

  const toggle = (i) => {
    setExpanded(prev => {
      const n = new Set(prev);
      if (n.has(i)) n.delete(i); else n.add(i);
      return n;
    });
  };

  return (
    <div className="paper-card overflow-hidden flex flex-col h-full">
      <div className="px-5 py-3 border-b-2 border-double border-[#1A1814] flex items-center justify-between bg-[#E6DCC3]">
        <div>
          <div className="font-display font-black uppercase text-[15px] tracking-tight text-[#1A1814]">
            Court Transcript
          </div>
          <div className="font-type text-[9px] tracking-[0.22em] uppercase text-[#6B6252]">
            verbatim · in chambers · {entries.length} entries
          </div>
        </div>
        <div className="font-type text-[10px] tracking-widest text-[#A7282B]">— ON RECORD —</div>
      </div>

      <div ref={scrollRef} className="flex-1 overflow-y-auto p-5 space-y-4 min-h-[320px] max-h-[560px] legal-lines">
        <AnimatePresence initial={false}>
          {entries.length === 0 && (
            <motion.div key="empty" className="text-center py-12 text-[#8B8069] font-serif italic">
              — the chamber is silent —
            </motion.div>
          )}
          {entries.map((e, i) => {
            const agent = getAgent(e.agentId);
            if (!agent) return null;
            const target = e.target ? getAgent(e.target) : null;
            const isExpanded = expanded.has(i);
            return (
              <motion.button
                key={i}
                layout
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.3 }}
                onClick={() => toggle(i)}
                className="w-full text-left block group"
              >
                <div className="flex items-baseline gap-2 mb-0.5">
                  <span className="font-type text-[10px] text-[#6B6252] tnum">[{formatTime(e.ts)}]</span>
                  <span className="font-display font-black uppercase text-[13px] tracking-wide" style={{ color: agent.color }}>
                    {agent.name}
                  </span>
                  <span className="font-serif italic text-[12px] text-[#3A352B]">
                    {ROUND_NAME[e.round] || 'speaks'}
                  </span>
                  {target && (
                    <>
                      <span className="font-serif italic text-[12px] text-[#3A352B]">counsel for</span>
                      <span className="font-display font-black uppercase text-[11px]" style={{ color: target.color }}>
                        {target.name}
                      </span>
                    </>
                  )}
                  {e.responseType && (
                    <span
                      className="font-type text-[9px] tracking-[0.2em] uppercase ml-auto"
                      style={{ color: e.responseType === 'concede' ? '#A67B2A' : '#3A6B3E' }}
                    >
                      [{e.responseType}]
                    </span>
                  )}
                </div>
                <p
                  className={`font-serif text-[14.5px] leading-[1.55] text-[#1A1814] pl-8 border-l-2 ${isExpanded ? '' : 'line-clamp-3'}`}
                  style={{ borderColor: agent.color }}
                >
                  <span className="italic">&ldquo;</span>{e.text}<span className="italic">&rdquo;</span>
                </p>
                {!isExpanded && (
                  <div className="pl-8 font-type text-[9px] text-[#8B8069] opacity-0 group-hover:opacity-100 mt-1 tracking-widest">
                    ⤷ click to expand
                  </div>
                )}
              </motion.button>
            );
          })}
        </AnimatePresence>
      </div>
    </div>
  );
}
