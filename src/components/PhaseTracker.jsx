import { motion } from 'framer-motion';

const PHASES = [
  { id: 'round1', label: 'Opening Depositions', num: 'I' },
  { id: 'round2', label: 'Cross-Examination', num: 'II' },
  { id: 'round3', label: 'Rebuttal & Concession', num: 'III' },
  { id: 'synthesis', label: 'Adjudication', num: 'IV' }
];

const ORDER = ['idle', 'round1', 'round2', 'round3', 'synthesis', 'complete'];

export default function PhaseTracker({ phase = 'idle' }) {
  const currentIdx = ORDER.indexOf(phase);

  return (
    <div className="paper-card px-5 py-4">
      <div className="flex items-baseline justify-between mb-3">
        <div className="font-type text-[10px] tracking-[0.25em] uppercase text-[#6B6252]">
          Order of Proceedings
        </div>
        <div className="font-type text-[10px] tracking-[0.25em] uppercase text-[#A7282B]">
          {phase === 'complete' ? 'ADJOURNED' : 'IN SESSION'}
        </div>
      </div>
      <div className="flex items-stretch justify-between gap-2">
        {PHASES.map((p, i) => {
          const phaseIdx = ORDER.indexOf(p.id);
          const isActive = phase === p.id;
          const isComplete = currentIdx > phaseIdx;

          return (
            <div key={p.id} className="flex items-stretch flex-1">
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-2 mb-1">
                  <div
                    className={`font-display font-black text-xl leading-none shrink-0 ${
                      isComplete ? 'text-[#1A1814]' : isActive ? 'text-[#A7282B]' : 'text-[#C6B88E]'
                    }`}
                  >
                    {p.num}
                  </div>
                  {isActive && (
                    <motion.div
                      animate={{ opacity: [1, 0.2, 1] }}
                      transition={{ duration: 1.2, repeat: Infinity }}
                      className="w-1.5 h-1.5 bg-[#A7282B]"
                    />
                  )}
                  {isComplete && (
                    <div className="font-type text-[10px] tracking-widest text-[#1A1814]">✓ FILED</div>
                  )}
                </div>
                <div className={`font-serif text-[13px] leading-tight pr-2 ${
                  isComplete ? 'text-[#1A1814]' :
                  isActive ? 'text-[#1A1814] italic' :
                  'text-[#8B8069]'
                }`}>
                  {p.label}
                </div>
              </div>
              {i < PHASES.length - 1 && (
                <div className="mx-2 w-px bg-[#8B8069] shrink-0 relative overflow-hidden">
                  {isComplete && (
                    <motion.div
                      initial={{ height: 0 }}
                      animate={{ height: '100%' }}
                      className="absolute inset-x-0 top-0 bg-[#1A1814] w-[2px] -left-px"
                    />
                  )}
                </div>
              )}
            </div>
          );
        })}
      </div>
    </div>
  );
}
