import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';

const FAQS = [
  { q: 'How does the debate work?', a: 'Five agents of opposing priorities draft independent depositions (Round I), then each challenges the weakest claim of an assigned rival (Round II). Each challenged agent must defend or concede (Round III). A sixth, neutral hand — the Chief Adjudicator — reads the full record and delivers a verdict that incorporates only what survived challenge.' },
  { q: 'Why adversarial counsel?', a: 'Debate architectures have been shown in recent multi-agent research to outperform consensus-seeking systems on complex decisions. Structured disagreement stress-tests the reasoning. Claims that survive cross-examination are more reliable than claims that were never challenged.' },
  { q: 'Is this real intelligence?', a: 'Yes. Each of the five counsel is a separate call to Llama 3.3 70B via Groq. A full brief uses roughly fifteen despatches across four proceedings. Each agent holds a distinct system prompt — personality, priorities, reasoning style.' },
  { q: 'Who set all this in motion?', a: 'The Strategic Brief was composed by Harshit Baldota as Day 21 of a thirty-day challenge — an exercise in adversarial multi-agent orchestration.' }
];

export default function FAQ() {
  const [open, setOpen] = useState(0);
  return (
    <section className="py-20 px-6 bg-[#E6DCC3] border-t-4 border-double border-[#1A1814]">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-10">
          <div className="divider-dots mb-3">Notes & Inquiries</div>
          <h2 className="font-display font-black text-3xl sm:text-5xl text-[#1A1814]">
            Questions <em className="font-serif font-normal italic">of the reader</em>
          </h2>
        </div>
        <div className="space-y-4">
          {FAQS.map((item, i) => (
            <div key={i} className="paper-card">
              <button
                onClick={() => setOpen(open === i ? -1 : i)}
                className="w-full flex items-baseline gap-4 p-5 text-left hover:bg-[#E6DCC3]/40"
              >
                <span className="font-display font-black text-2xl text-[#A7282B] tnum">
                  {String(i + 1).padStart(2, '0')}
                </span>
                <span className="flex-1 font-display font-bold text-[#1A1814] text-lg">{item.q}</span>
                <span className={`font-type text-[#6B6252] transition-transform ${open === i ? 'rotate-90' : ''}`}>▸</span>
              </button>
              <AnimatePresence initial={false}>
                {open === i && (
                  <motion.div
                    initial={{ height: 0, opacity: 0 }}
                    animate={{ height: 'auto', opacity: 1 }}
                    exit={{ height: 0, opacity: 0 }}
                    className="overflow-hidden"
                  >
                    <div className="px-5 pb-5 pl-14 font-serif text-[15.5px] leading-[1.65] text-[#1A1814] border-t border-dotted border-[#8B8069] pt-4">
                      {item.a}
                    </div>
                  </motion.div>
                )}
              </AnimatePresence>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
