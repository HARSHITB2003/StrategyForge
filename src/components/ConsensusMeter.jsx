import { motion, useSpring, useTransform } from 'framer-motion';
import { useEffect } from 'react';

export default function ConsensusMeter({ value = 0 }) {
  const mv = useSpring(0, { stiffness: 60, damping: 20 });
  useEffect(() => { mv.set(value); }, [value, mv]);
  // needle rotation from -90 (0%) to +90 (100%)
  const rotation = useTransform(mv, (v) => -90 + (v / 100) * 180);
  const display = useTransform(mv, (v) => Math.round(v));

  const label =
    value < 25 ? 'HIGH CONFLICT' :
    value < 50 ? 'DIVERGING' :
    value < 75 ? 'CONVERGING' :
    'ALIGNED';

  return (
    <div className="paper-card px-5 py-4 flex items-center gap-4">
      <div className="relative w-[118px] h-[70px] shrink-0">
        <svg viewBox="0 0 120 72" className="w-full h-full">
          {/* outer arc */}
          <path d="M 10 65 A 50 50 0 0 1 110 65" fill="none" stroke="#1A1814" strokeWidth="1" />
          <path d="M 14 65 A 46 46 0 0 1 106 65" fill="none" stroke="#C6B88E" strokeWidth="10" />
          {/* tick marks */}
          {[0, 0.25, 0.5, 0.75, 1].map((t, i) => {
            const a = Math.PI * (1 - t);
            const x1 = 60 + Math.cos(a) * 44;
            const y1 = 65 - Math.sin(a) * 44;
            const x2 = 60 + Math.cos(a) * 50;
            const y2 = 65 - Math.sin(a) * 50;
            return <line key={i} x1={x1} y1={y1} x2={x2} y2={y2} stroke="#1A1814" strokeWidth="1.2" />;
          })}
          {/* needle */}
          <motion.line
            x1="60" y1="65" x2="60" y2="22"
            stroke="#A7282B" strokeWidth="2" strokeLinecap="round"
            style={{ rotate: rotation, originX: '60px', originY: '65px' }}
          />
          <circle cx="60" cy="65" r="3" fill="#1A1814" />
        </svg>
      </div>
      <div className="min-w-0">
        <div className="font-type text-[10px] tracking-[0.25em] text-[#6B6252]">CONSENSUS INDEX</div>
        <div className="flex items-baseline gap-2 mt-0.5">
          <motion.span className="font-display font-black text-3xl text-[#1A1814] tnum">{display}</motion.span>
          <span className="font-serif text-sm text-[#6B6252]">/ 100</span>
        </div>
        <div className="font-type text-[10px] tracking-[0.2em] text-[#A7282B] mt-0.5">{label}</div>
      </div>
    </div>
  );
}
