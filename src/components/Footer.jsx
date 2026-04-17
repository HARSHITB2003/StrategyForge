export default function Footer() {
  return (
    <footer className="bg-[#1A1814] text-[#EFE8D9] py-12 px-6">
      <div className="max-w-5xl mx-auto">
        <div className="font-display font-black uppercase text-3xl sm:text-4xl tracking-tight mb-2">
          The Strategic Brief
        </div>
        <div className="font-serif italic text-[#C6B88E] text-sm mb-8">
          &mdash; Decisions forged in deliberation &mdash;
        </div>
        <hr className="border-[#6B6252] mb-6" />
        <div className="flex flex-col sm:flex-row justify-between gap-3 font-type text-[10px] tracking-[0.25em] uppercase text-[#C6B88E]">
          <div>Composed by Harshit Baldota</div>
          <div>Day 21 · #30DaysChallenge</div>
          <div>MMXXVI · Printed in the terminal</div>
        </div>
      </div>
    </footer>
  );
}
