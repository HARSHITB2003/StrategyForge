import { useCallback, useMemo, useRef, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import WarRoom3D from './components/WarRoom3D';
import PhaseTracker from './components/PhaseTracker';
import ConsensusMeter from './components/ConsensusMeter';
import AgentCards from './components/AgentCards';
import DebateFeed from './components/DebateFeed';
import AttackMap from './components/AttackMap';
import ConcessionTracker from './components/ConcessionTracker';
import SynthesisReport from './components/SynthesisReport';
import FAQ from './components/FAQ';
import Footer from './components/Footer';
import { runDebate } from './lib/debate';
import { hasApiKey } from './lib/groq';
import { AGENTS } from './lib/agents';
import { AlertCircle } from 'lucide-react';

export default function App() {
  const [problem, setProblem] = useState('');
  const [phase, setPhase] = useState('idle');
  const [running, setRunning] = useState(false);
  const [agentStates, setAgentStates] = useState({});
  const [attacks, setAttacks] = useState([]);
  const [rebuttals, setRebuttals] = useState([]);
  const [feed, setFeed] = useState([]);
  const [synthesis, setSynthesis] = useState(null);
  const [connections, setConnections] = useState([]);
  const reportRef = useRef(null);

  const consensus = useMemo(() => computeConsensus({ phase, agentStates, rebuttals, synthesis }), [phase, agentStates, rebuttals, synthesis]);

  const attacksByAttacker = useMemo(
    () => Object.fromEntries(attacks.map(a => [a.attacker, a])),
    [attacks]
  );
  const rebuttalsByAgent = useMemo(
    () => Object.fromEntries(rebuttals.map(r => [r.defender, r])),
    [rebuttals]
  );

  const handleStart = useCallback(async () => {
    if (!problem.trim() || running) return;

    setRunning(true);
    setPhase('round1');
    setAgentStates({});
    setAttacks([]);
    setRebuttals([]);
    setFeed([]);
    setSynthesis(null);
    setConnections([]);

    const pushFeed = (entry) => setFeed(prev => [...prev, { ...entry, ts: Date.now() }]);

    try {
      await runDebate(problem.trim(), {
        onPhase: (p) => setPhase(p),
        onAgentUpdate: (id, patch) => {
          setAgentStates(prev => ({ ...prev, [id]: { ...(prev[id] || {}), ...patch } }));
        },
        onAttack: (a) => {
          setAttacks(prev => [...prev, a]);
          setConnections(prev => [...prev, { from: a.attacker, to: a.target, type: 'disagree' }]);
        },
        onRebuttal: (r) => {
          setRebuttals(prev => [...prev, r]);
          if (r.response_type === 'concede') {
            setConnections(prev => [...prev, { from: r.defender, to: r.attacker, type: 'concede' }]);
          }
        },
        onFeed: pushFeed,
        onSynthesis: (s) => {
          setSynthesis(s);
          setPhase('complete');
          setConnections([
            ...AGENTS.map(a => ({ from: a.id, to: 'strategist', type: 'agree' }))
          ]);
          setTimeout(() => {
            reportRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
          }, 500);
        }
      });
    } catch (err) {
      console.error(err);
    } finally {
      setRunning(false);
    }
  }, [problem, running]);

  const handleReset = useCallback(() => {
    setProblem('');
    setPhase('idle');
    setAgentStates({});
    setAttacks([]);
    setRebuttals([]);
    setFeed([]);
    setSynthesis(null);
    setConnections([]);
    setRunning(false);
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, []);

  const isActive = phase !== 'idle';

  return (
    <div className="min-h-screen bg-[#EFE8D9] text-[#1A1814] relative overflow-x-hidden">
      <Navigation phase={phase} running={running} />

      <Hero
        value={problem}
        onChange={setProblem}
        onStart={handleStart}
        disabled={running}
        collapsed={isActive}
      />

      {!hasApiKey() && !isActive && (
        <div className="max-w-[1280px] mx-auto -mt-6 mb-6 px-6">
          <div className="paper-card-subtle p-4 flex items-start gap-3" style={{ borderColor: '#A7282B' }}>
            <AlertCircle className="w-5 h-5 shrink-0 mt-0.5 text-[#A7282B]" />
            <div>
              <div className="font-display font-black uppercase text-sm tracking-widest text-[#A7282B]">Demonstration Mode</div>
              <div className="font-serif text-[14px] text-[#1A1814] mt-1">
                No Groq key detected. The pre-composed SaaS brief will play through the full proceedings. Add <code className="font-type text-[#A7282B]">VITE_GROQ_API_KEY</code> to <code className="font-type text-[#A7282B]">.env.local</code> for live counsel.
              </div>
            </div>
          </div>
        </div>
      )}

      <AnimatePresence>
        {isActive && (
          <motion.section
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative pt-8 pb-16 px-4 sm:px-6"
          >
            <div className="max-w-[1280px] mx-auto">
              {/* Top row: phase tracker + consensus meter */}
              <div className="grid grid-cols-1 lg:grid-cols-[1fr_auto] gap-4 mb-4">
                <PhaseTracker phase={phase} />
                <ConsensusMeter value={consensus} />
              </div>

              {/* Problem restated */}
              <div className="paper-card px-5 py-4 mb-4">
                <div className="font-type text-[10px] tracking-[0.25em] uppercase text-[#6B6252] mb-1">The Matter Before the Chamber</div>
                <div className="font-serif italic text-[16px] text-[#1A1814]">&ldquo;{problem}&rdquo;</div>
              </div>

              {/* Main grid: War Room + Feed */}
              <div className="grid grid-cols-1 xl:grid-cols-[1fr_400px] gap-4 mb-4">
                <div className="paper-card overflow-hidden relative bg-[#E6DCC3]">
                  <div className="px-4 py-2 border-b border-dashed border-[#8B8069] flex items-center justify-between">
                    <div className="font-display font-black uppercase text-[13px] tracking-tight text-[#1A1814]">Fig. II · The Chamber Diagram</div>
                    <div className="font-type text-[9px] tracking-[0.22em] uppercase text-[#A7282B]">live plot</div>
                  </div>
                  <div className="h-[420px] sm:h-[520px] w-full relative">
                    <WarRoom3D agentStates={agentStates} connections={connections} phase={phase} />
                  </div>
                </div>
                <DebateFeed entries={feed} />
              </div>

              {/* Agent cards */}
              <div className="mb-4">
                <AgentCards
                  agentStates={agentStates}
                  rebuttalsByAgent={rebuttalsByAgent}
                  attacksByAttacker={attacksByAttacker}
                />
              </div>

              {/* Attack map + concession tracker */}
              {(attacks.length > 0 || rebuttals.length > 0) && (
                <div className="grid grid-cols-1 md:grid-cols-2 gap-4 mb-4">
                  <AttackMap attacks={attacks} />
                  <ConcessionTracker rebuttals={rebuttals} />
                </div>
              )}

              {/* Synthesis report */}
              <div ref={reportRef}>
                <SynthesisReport synthesis={synthesis} onReset={handleReset} />
              </div>
            </div>
          </motion.section>
        )}
      </AnimatePresence>

      <FAQ />
      <Footer />
    </div>
  );
}

function computeConsensus({ phase, agentStates, rebuttals, synthesis }) {
  if (synthesis?.viability_score) {
    // Bias toward the synthesis viability as the end-state consensus
    return Math.max(50, Math.min(85, 45 + synthesis.viability_score * 0.35));
  }

  const r1Complete = Object.values(agentStates).filter(s => s.round1).length;
  if (r1Complete === 0) return 0;

  let base = 18 + (r1Complete / 5) * 10; // ~18-28 after R1

  if (phase === 'round2' || phase === 'round3' || phase === 'synthesis') {
    base += 5;
  }

  // Each concession pushes consensus up ~5, each defence contributes ~1
  for (const r of rebuttals) {
    base += r.response_type === 'concede' ? 6 : 1.5;
  }

  return Math.max(0, Math.min(95, Math.round(base)));
}
