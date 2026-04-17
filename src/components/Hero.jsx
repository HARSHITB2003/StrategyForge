import { motion } from 'framer-motion';
import { EXAMPLE_PROBLEMS } from '../lib/examples';
import { AGENTS } from '../lib/agents';
import { ArrowRight } from 'lucide-react';

export default function Hero({ value, onChange, onStart, disabled, collapsed }) {
  if (collapsed) return null;

  return (
    <section className="relative pt-10 pb-20 px-6">
      <div className="max-w-[1280px] mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-[1.4fr_1fr] gap-10 lg:gap-14">
          {/* LEFT — editorial headline & lede */}
          <div>
            <div className="font-type text-[11px] tracking-[0.3em] uppercase text-[#A7282B] mb-4">
              FEATURE · ARTIFICIAL DELIBERATION
            </div>

            <h1 className="font-display font-black leading-[0.92] text-[clamp(2.4rem,6vw,4.8rem)] text-[#1A1814] tracking-tight">
              Five Counsel.<br />
              Three Rounds.<br />
              <span className="italic font-serif font-normal">One surviving strategy.</span>
            </h1>

            <hr className="rule mt-7 mb-7" />

            <p className="drop-cap font-serif text-[17px] leading-[1.6] text-[#1A1814]">
              Submit any strategic question to a chamber of five disagreeing minds.
              They take positions. They challenge each other's weakest claims. They defend,
              they concede, they revise. What survives the cross-examination is adjudicated
              by a sixth, neutral hand &mdash; and returned to you as a brief of verdicts,
              concessions, and one question that must still be answered.
            </p>

            <div className="mt-6 flex flex-wrap gap-x-5 gap-y-2 font-type text-[11px] uppercase tracking-[0.2em] text-[#6B6252]">
              <span>≈ 15 despatches</span>
              <span className="text-[#8B8069]">·</span>
              <span>4 proceedings</span>
              <span className="text-[#8B8069]">·</span>
              <span>≈ 60 seconds</span>
              <span className="text-[#8B8069]">·</span>
              <span>llama 3.3 / 70b</span>
            </div>

            {/* counsel roster */}
            <div className="mt-10">
              <div className="divider-dots mb-4">The Standing Counsel</div>
              <ul className="grid grid-cols-2 sm:grid-cols-3 gap-x-4 gap-y-3">
                {AGENTS.map((a) => (
                  <li key={a.id} className="flex items-start gap-3 border-l-2 pl-3" style={{ borderColor: a.color }}>
                    <div className="font-type text-[10px] tracking-widest uppercase" style={{ color: a.color }}>
                      {a.codename}
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="font-display font-bold text-sm text-[#1A1814] uppercase tracking-tight">{a.name}</div>
                      <div className="font-serif italic text-[12px] text-[#3A352B]">{a.tagline}</div>
                    </div>
                  </li>
                ))}
              </ul>
            </div>
          </div>

          {/* RIGHT — "File a Brief" form styled as an intake slip */}
          <motion.div
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="lg:col-divider"
          >
            <div className="paper-card p-6 relative" style={{ transform: 'rotate(0.2deg)' }}>
              <div className="absolute -top-3 left-4 bg-[#EFE8D9] px-2 font-type text-[10px] tracking-[0.25em] uppercase text-[#A7282B]">
                № 001 / INTAKE SLIP
              </div>
              <div className="absolute top-4 right-4 stamp animate-stamp">
                Confidential
              </div>

              <div className="mt-2 mb-5">
                <div className="font-type text-[10px] uppercase tracking-widest text-[#6B6252]">To: The Five Counsel</div>
                <div className="font-type text-[10px] uppercase tracking-widest text-[#6B6252]">Re: A matter requiring deliberation</div>
              </div>

              <label className="block font-type text-[11px] tracking-[0.22em] uppercase text-[#1A1814] mb-2">
                State the matter
              </label>
              <div className="relative">
                <textarea
                  value={value}
                  onChange={(e) => onChange(e.target.value)}
                  placeholder="We have a B2B SaaS with 200 paying customers. Growth is 8% MoM. Fourteen months of runway. Series A, profitability, or enterprise pivot…"
                  className="legal-lines w-full bg-transparent border border-[#1A1814] px-4 py-3 h-[180px] text-[#1A1814] placeholder:text-[#8B8069] font-serif resize-none focus:outline-none focus:ring-0"
                  style={{ fontSize: 16, lineHeight: '32px' }}
                />
              </div>

              <button
                onClick={onStart}
                disabled={disabled || !value.trim()}
                className="group w-full mt-5 h-14 bg-[#1A1814] text-[#EFE8D9] font-type text-[13px] tracking-[0.35em] uppercase transition-all disabled:opacity-30 disabled:cursor-not-allowed hover:bg-[#A7282B] flex items-center justify-center gap-3 border-2 border-[#1A1814]"
              >
                <span>File the Brief</span>
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-1" />
              </button>

              <div className="mt-6">
                <div className="divider-dots mb-3">Prior Cases on File</div>
                <div className="space-y-1.5">
                  {EXAMPLE_PROBLEMS.map((ex, i) => (
                    <button
                      key={ex.id}
                      onClick={() => onChange(ex.problem)}
                      className="w-full flex items-baseline gap-3 text-left py-1 border-b border-dotted border-[#8B8069] hover:border-[#1A1814] group"
                    >
                      <span className="font-type text-[10px] tracking-widest text-[#6B6252] group-hover:text-[#A7282B] shrink-0 tnum">
                        {String(i + 1).padStart(2, '0')}
                      </span>
                      <span className="font-serif text-[14px] text-[#1A1814] italic">{ex.label}</span>
                      <span className="ml-auto font-type text-[10px] tracking-widest text-[#A7282B] opacity-0 group-hover:opacity-100 transition-opacity">→ LOAD</span>
                    </button>
                  ))}
                </div>
              </div>

              <hr className="rule-thin mt-6 mb-3" />
              <div className="flex items-center justify-between font-type text-[10px] tracking-widest uppercase text-[#6B6252]">
                <div>SIGNED &mdash; THE FORGE</div>
                <div className="italic">pro bono</div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
