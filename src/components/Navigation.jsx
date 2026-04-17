import { useEffect, useState } from 'react';

const phaseLabel = {
  idle: 'FILE OPEN · AWAITING BRIEF',
  round1: 'ROUND I — OPENING DEPOSITIONS',
  round2: 'ROUND II — CROSS-EXAMINATION',
  round3: 'ROUND III — REBUTTAL & CONCESSION',
  synthesis: 'DELIBERATION IN CHAMBERS',
  complete: 'VERDICT DELIVERED'
};

export default function Navigation({ phase = 'idle', running = false }) {
  const [elapsed, setElapsed] = useState(0);
  const [now, setNow] = useState(() => new Date());

  useEffect(() => {
    const tick = setInterval(() => setNow(new Date()), 30000);
    return () => clearInterval(tick);
  }, []);

  useEffect(() => {
    if (!running) return;
    setElapsed(0);
    const start = Date.now();
    const id = setInterval(() => setElapsed(Math.floor((Date.now() - start) / 1000)), 500);
    return () => clearInterval(id);
  }, [running]);

  const mm = String(Math.floor(elapsed / 60)).padStart(2, '0');
  const ss = String(elapsed % 60).padStart(2, '0');

  const dateStr = now.toLocaleDateString('en-GB', {
    weekday: 'long', year: 'numeric', month: 'long', day: 'numeric'
  }).toUpperCase();

  return (
    <header className="relative z-50 bg-[#EFE8D9] pt-5 pb-0">
      <div className="max-w-[1280px] mx-auto px-6">
        {/* top info strip */}
        <div className="flex items-center justify-between font-type text-[10px] tracking-[0.22em] uppercase text-[#3A352B]">
          <div>VOL. I · ISSUE NO. 001 · EST. 2026</div>
          <div className="hidden sm:block">{dateStr}</div>
          <div className="tnum">ELAPSED <span className="text-[#1A1814]">{mm}:{ss}</span></div>
        </div>

        <hr className="rule-thin mt-2" />

        {/* masthead */}
        <div className="py-3 sm:py-4 text-center">
          <div className="font-display font-black uppercase tracking-[0.02em] leading-none text-[#1A1814] text-[clamp(2.4rem,7vw,5.4rem)]">
            The Strategic Brief
          </div>
          <div className="font-serif italic text-[#3A352B] text-sm sm:text-base mt-1">
            &mdash; A Chronicle of Adversarial Counsel &mdash;
          </div>
        </div>

        <div className="masthead-rule" />

        {/* phase strip */}
        <div className="flex items-center justify-between py-2 text-[11px] font-type uppercase tracking-[0.2em]">
          <div className="flex items-center gap-2">
            <span className="inline-block w-1.5 h-1.5 rounded-full bg-[#A7282B]" style={{ animation: running ? 'typewriter-caret 1s infinite' : 'none' }} />
            <span className="text-[#1A1814]">{phaseLabel[phase] || phase}</span>
          </div>
          <div className="hidden md:flex items-center gap-3 text-[#6B6252]">
            <span>CASE №. {String(Math.floor((Date.now() / 1000) % 99999)).padStart(5, '0')}</span>
            <span>·</span>
            <span>FIVE COUNSEL · ONE ADJUDICATOR</span>
          </div>
        </div>

        <hr className="rule" />
      </div>
    </header>
  );
}
