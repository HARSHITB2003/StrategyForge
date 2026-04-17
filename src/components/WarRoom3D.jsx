import { useMemo, useRef } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import { OrbitControls, Text, Line } from '@react-three/drei';
import * as THREE from 'three';
import { AGENTS } from '../lib/agents';

const PENTAGON_RADIUS = 3.6;

function pentagonPosition(i, r = PENTAGON_RADIUS, total = 5) {
  const angle = (i / total) * Math.PI * 2 - Math.PI / 2;
  return [Math.cos(angle) * r, 0.6, Math.sin(angle) * r];
}

function HolographicTable() {
  const ringRef = useRef();
  const sweepRef = useRef();

  useFrame(({ clock }) => {
    if (ringRef.current) {
      ringRef.current.rotation.z = clock.elapsedTime * 0.1;
    }
    if (sweepRef.current) {
      sweepRef.current.rotation.y = clock.elapsedTime * 0.8;
      const pulse = 0.4 + 0.3 * Math.sin(clock.elapsedTime * 1.5);
      sweepRef.current.material.opacity = pulse;
    }
  });

  const gridLines = useMemo(() => {
    const lines = [];
    // concentric circles
    for (let r = 1; r <= 5; r++) {
      const points = [];
      for (let i = 0; i <= 64; i++) {
        const a = (i / 64) * Math.PI * 2;
        points.push(new THREE.Vector3(Math.cos(a) * r, 0.06, Math.sin(a) * r));
      }
      lines.push(points);
    }
    // radial spokes
    for (let i = 0; i < 12; i++) {
      const a = (i / 12) * Math.PI * 2;
      lines.push([
        new THREE.Vector3(0, 0.06, 0),
        new THREE.Vector3(Math.cos(a) * 5, 0.06, Math.sin(a) * 5)
      ]);
    }
    return lines;
  }, []);

  return (
    <group>
      <mesh position={[0, 0, 0]} receiveShadow>
        <cylinderGeometry args={[5, 5, 0.1, 64]} />
        <meshStandardMaterial color="#3A352B" metalness={0.1} roughness={0.95} />
      </mesh>

      {gridLines.map((pts, i) => (
        <Line key={i} points={pts} color="#A7282B" lineWidth={1} transparent opacity={0.18} />
      ))}

      <mesh position={[0, 0.05, 0]} ref={ringRef}>
        <ringGeometry args={[4.92, 5.05, 96]} />
        <meshBasicMaterial color="#A7282B" side={THREE.DoubleSide} transparent opacity={0.5} />
      </mesh>

      {/* radar sweep */}
      <mesh ref={sweepRef} position={[0, 0.07, 0]} rotation={[-Math.PI / 2, 0, 0]}>
        <ringGeometry args={[0.4, 5, 48, 1, 0, Math.PI / 4]} />
        <meshBasicMaterial color="#A7282B" transparent opacity={0.2} side={THREE.DoubleSide} />
      </mesh>
    </group>
  );
}

function AgentNode({ agent, position, status = 'idle', round1Done }) {
  const sphereRef = useRef();
  const ringRef = useRef();
  const groupRef = useRef();

  useFrame(({ clock }) => {
    if (!sphereRef.current) return;
    const t = clock.elapsedTime;
    // bob
    sphereRef.current.position.y = Math.sin(t * 1.6 + position[0]) * 0.08;

    let targetScale = 1;
    if (status === 'speaking' || status === 'analysing') targetScale = 1.45;
    else if (status === 'under_attack') targetScale = 1.1 + Math.sin(t * 30) * 0.08;
    else if (status === 'defending') targetScale = 1.2;
    else if (round1Done) targetScale = 1.05;

    const s = sphereRef.current.scale.x;
    const next = s + (targetScale - s) * 0.1;
    sphereRef.current.scale.setScalar(next);

    if (ringRef.current) {
      ringRef.current.rotation.z = t * (status === 'speaking' ? 2.2 : 0.6);
    }
  });

  const emissiveIntensity =
    status === 'speaking' || status === 'analysing' ? 2.2 :
    status === 'under_attack' ? 1.8 :
    status === 'defending' ? 1.6 :
    round1Done ? 1.2 : 0.7;

  const flickerColor =
    status === 'under_attack' ? '#FF3366' :
    status === 'concede' ? '#FFB020' :
    agent.color;

  return (
    <group position={position} ref={groupRef}>
      {/* base disc */}
      <mesh rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.25, 0]}>
        <circleGeometry args={[0.7, 48]} />
        <meshBasicMaterial color={agent.color} transparent opacity={0.12} />
      </mesh>

      {/* rotating ring */}
      <mesh ref={ringRef} rotation={[-Math.PI / 2, 0, 0]} position={[0, -0.23, 0]}>
        <ringGeometry args={[0.68, 0.78, 48]} />
        <meshBasicMaterial color={agent.color} transparent opacity={0.55} side={THREE.DoubleSide} />
      </mesh>

      {/* main sphere */}
      <mesh ref={sphereRef}>
        <sphereGeometry args={[0.38, 32, 32]} />
        <meshStandardMaterial
          color={flickerColor}
          emissive={flickerColor}
          emissiveIntensity={emissiveIntensity}
          metalness={0.3}
          roughness={0.2}
        />
      </mesh>

      {/* energy beam upward when speaking */}
      {(status === 'speaking' || status === 'analysing') && (
        <mesh position={[0, 1.4, 0]}>
          <cylinderGeometry args={[0.03, 0.08, 2.6, 8]} />
          <meshBasicMaterial color={agent.color} transparent opacity={0.55} />
        </mesh>
      )}

      {/* label */}
      <Text
        position={[0, 0.95, 0]}
        fontSize={0.22}
        color={agent.color}
        anchorX="center"
        anchorY="middle"
        outlineWidth={0.01}
        outlineColor="#000"
      >
        {agent.name}
      </Text>
    </group>
  );
}

function DebateLine({ from, to, type }) {
  const ref = useRef();
  const color =
    type === 'agree' ? '#A7282B' :
    type === 'concede' ? '#FFB020' :
    '#FF3366';

  const points = useMemo(() => {
    const start = new THREE.Vector3(...from);
    const end = new THREE.Vector3(...to);
    const mid = start.clone().lerp(end, 0.5);
    mid.y = 1.6;
    const curve = new THREE.QuadraticBezierCurve3(start, mid, end);
    return curve.getPoints(24);
  }, [from, to]);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.elapsedTime;
    ref.current.material.opacity = 0.55 + 0.25 * Math.sin(t * 3);
  });

  return (
    <>
      <Line ref={ref} points={points} color={color} lineWidth={2.5} transparent opacity={0.7} />
      <ParticlesOnPath points={points} color={color} />
    </>
  );
}

function ParticlesOnPath({ points, color }) {
  const ref = useRef();
  const count = 5;
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.elapsedTime;
    const positions = ref.current.geometry.attributes.position;
    for (let i = 0; i < count; i++) {
      const progress = ((t * 0.4 + i / count) % 1);
      const idx = Math.min(points.length - 1, Math.floor(progress * (points.length - 1)));
      const p = points[idx];
      positions.setXYZ(i, p.x, p.y, p.z);
    }
    positions.needsUpdate = true;
  });

  const initial = useMemo(() => {
    const arr = new Float32Array(count * 3);
    for (let i = 0; i < count; i++) {
      const p = points[0];
      arr[i * 3] = p.x; arr[i * 3 + 1] = p.y; arr[i * 3 + 2] = p.z;
    }
    return arr;
  }, [points]);

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={initial} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color={color} size={0.12} transparent opacity={0.9} />
    </points>
  );
}

function CenterHologram({ phase }) {
  const ref = useRef();
  useFrame(({ clock }) => {
    if (!ref.current) return;
    const t = clock.elapsedTime;
    ref.current.rotation.y = t * 0.35;
    ref.current.rotation.x = t * 0.15;

    // Pulse between rounds
    const basePulse = phase === 'synthesis' ? 1.35 : 1;
    const pulse = basePulse + 0.05 * Math.sin(t * 2);
    ref.current.scale.setScalar(pulse);
  });

  const color = phase === 'synthesis' ? '#FFFFFF' : '#A7282B';

  return (
    <group ref={ref} position={[0, 1.2, 0]}>
      <mesh>
        <icosahedronGeometry args={[1.15, 0]} />
        <meshBasicMaterial color={color} wireframe transparent opacity={0.75} />
      </mesh>
      <mesh>
        <icosahedronGeometry args={[1.1, 0]} />
        <meshStandardMaterial color={color} transparent opacity={0.05} emissive={color} emissiveIntensity={0.6} />
      </mesh>
    </group>
  );
}

function HoloParticles() {
  const ref = useRef();
  const count = 80;
  const data = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const velocities = new Float32Array(count);
    for (let i = 0; i < count; i++) {
      const r = Math.random() * 4.7;
      const a = Math.random() * Math.PI * 2;
      pos[i * 3] = Math.cos(a) * r;
      pos[i * 3 + 1] = Math.random() * 2.5;
      pos[i * 3 + 2] = Math.sin(a) * r;
      velocities[i] = 0.3 + Math.random() * 0.5;
    }
    return { pos, velocities };
  }, []);

  useFrame(({ clock }) => {
    if (!ref.current) return;
    const positions = ref.current.geometry.attributes.position;
    const dt = 0.016;
    for (let i = 0; i < count; i++) {
      let y = positions.getY(i);
      y += data.velocities[i] * dt;
      if (y > 3.5) y = 0.1;
      positions.setY(i, y);
    }
    positions.needsUpdate = true;
  });

  return (
    <points ref={ref}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" count={count} array={data.pos} itemSize={3} />
      </bufferGeometry>
      <pointsMaterial color="#A7282B" size={0.04} transparent opacity={0.6} />
    </points>
  );
}

export default function WarRoom3D({ agentStates = {}, connections = [], phase = 'idle', compact = false }) {
  const cameraPos = compact ? [0, 6, 9] : [0, 7, 11];

  return (
    <Canvas
      camera={{ position: cameraPos, fov: 50 }}
      style={{ width: '100%', height: '100%', background: 'transparent' }}
      dpr={[1, 1.8]}
    >
      <ambientLight intensity={0.6} />
      <pointLight position={[0, 6, 0]} intensity={0.8} color="#F5E6C7" />
      <pointLight position={[6, 3, 0]} intensity={0.25} color="#A67B2A" />
      <pointLight position={[-6, 3, 0]} intensity={0.25} color="#8B8069" />

      <HolographicTable />
      <CenterHologram phase={phase} />

      {AGENTS.map((agent, i) => (
        <AgentNode
          key={agent.id}
          agent={agent}
          position={pentagonPosition(i)}
          status={agentStates[agent.id]?.status || 'idle'}
          round1Done={Boolean(agentStates[agent.id]?.round1)}
        />
      ))}

      {connections.map((c, i) => {
        const fromIdx = AGENTS.findIndex(a => a.id === c.from);
        const toIdx = AGENTS.findIndex(a => a.id === c.to);
        if (fromIdx < 0 || toIdx < 0) return null;
        return (
          <DebateLine
            key={`${c.from}-${c.to}-${i}`}
            from={pentagonPosition(fromIdx)}
            to={pentagonPosition(toIdx)}
            type={c.type}
          />
        );
      })}

      <HoloParticles />

      <gridHelper args={[40, 40, '#6B6252', '#6B6252']} position={[0, -0.6, 0]} />

      <OrbitControls
        enableZoom={false}
        enablePan={false}
        autoRotate
        autoRotateSpeed={0.35}
        maxPolarAngle={Math.PI / 2.3}
        minPolarAngle={Math.PI / 4}
      />
    </Canvas>
  );
}
