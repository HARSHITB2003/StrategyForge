import { motion, AnimatePresence } from 'framer-motion';
import { AGENTS, getAgent } from '../lib/agents';

const SIZE = 240;
const R = 92;

function pos(i, total = 5) {
  const angle = (i / total) * Math.PI * 2 - Math.PI / 2;
  return { x: SIZE / 2 + Math.cos(angle) * R, y: SIZE / 2 + Math.sin(angle) * R };
}

export default function AttackMap({ attacks = [] }) {
  const positions = AGENTS.map((a, i) => ({ ...a, ...pos(i) }));

  return (
    <div className="paper-card p-5">
      <div className="flex items-baseline justify-between mb-2">
        <div className="font-display font-black uppercase text-[15px] tracking-tight text-[#1A1814]">
          Web of Cross-Examination
        </div>
        <div className="font-type text-[9px] tracking-[0.2em] uppercase text-[#A7282B]">
          Fig. I
        </div>
      </div>
      <hr className="rule-thin mb-3" />
      <div className="flex items-center justify-center">
        <svg width={SIZE} height={SIZE} viewBox={`0 0 ${SIZE} ${SIZE}`}>
          <defs>
            <marker id="arrowhead" markerWidth="6" markerHeight="6" refX="5" refY="3" orient="auto">
              <path d="M0,0 L0,6 L5,3 z" fill="#A7282B" />
            </marker>
          </defs>
          <circle cx={SIZE/2} cy={SIZE/2} r={R + 14} stroke="#8B8069" strokeWidth="1" fill="none" strokeDasharray="3 3" />
          <circle cx={SIZE/2} cy={SIZE/2} r={R - 10} stroke="#C6B88E" strokeWidth="0.8" fill="none" />

          <AnimatePresence>
            {attacks.map((a, i) => {
              const from = positions.find(p => p.id === a.attacker);
              const to = positions.find(p => p.id === a.target);
              if (!from || !to) return null;
              return (
                <motion.line
                  key={`${a.attacker}-${a.target}-${i}`}
                  x1={from.x} y1={from.y}
                  x2={from.x} y2={from.y}
                  stroke="#A7282B"
                  strokeWidth="1.25"
                  strokeDasharray="4 3"
                  markerEnd="url(#arrowhead)"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 0.85, x2: to.x, y2: to.y }}
                  transition={{ duration: 0.8, delay: i * 0.12 }}
                />
              );
            })}
          </AnimatePresence>

          {positions.map((p) => (
            <g key={p.id}>
              <circle cx={p.x} cy={p.y} r="16" fill="#EFE8D9" stroke={p.color} strokeWidth="1.5" />
              <text x={p.x} y={p.y + 4} textAnchor="middle" fontSize="10" fontFamily="Fraunces" fontWeight="900" fill={p.color}>
                {p.name.charAt(0)}
              </text>
              <text x={p.x} y={p.y + 32} textAnchor="middle" fontSize="9" fontFamily="Special Elite" fill="#1A1814">
                {p.name}
              </text>
            </g>
          ))}
        </svg>
      </div>
      <div className="mt-2 font-serif italic text-[12px] text-[#3A352B] text-center">
        Each arrow marks a formal challenge entered on the record.
      </div>
    </div>
  );
}
