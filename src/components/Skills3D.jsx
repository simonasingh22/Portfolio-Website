import { Canvas } from '@react-three/fiber'
import { Html, OrbitControls, Float } from '@react-three/drei'
import { useMemo, useState } from 'react'
import { profile } from '../data/profile'

export default function Skills3D() {
  return (
    <Canvas camera={{ position: [0, 0, 6], fov: 50 }} dpr={[1, 1.5]}>
      <color attach="background" args={['#081f18']} />
      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 4, 2]} intensity={1.1} />
      <pointLight position={[-3, -3, 2]} intensity={0.7} />

      <SkillsScene />

      <OrbitControls
        enablePan={false}
        enableZoom={false}
        autoRotate
        autoRotateSpeed={0.6}
        rotateSpeed={0.7}
      />
    </Canvas>
  )
}

function SkillsScene() {
  const [hovered, setHovered] = useState(null)

  const orbit = useMemo(() => {
    const all = [...profile.skills.core, ...profile.skills.other]
    const n = Math.min(all.length, 18)
    const items = all.slice(0, n)
    return items.map((label, i) => {
      const a = (i / n) * Math.PI * 2
      const r = 2.35
      const y = (i % 2 === 0 ? 0.7 : -0.7) * 0.55
      return {
        label,
        pos: [Math.cos(a) * r, y, Math.sin(a) * r],
      }
    })
  }, [])

  // Animation intent: Float gives subtle idle motion without manual per-frame loops.
  return (
    <group>
      <Float speed={1.2} rotationIntensity={0.3} floatIntensity={0.6}>
        <mesh>
          <icosahedronGeometry args={[1.25, 1]} />
          <meshStandardMaterial color="#0b3b2a" metalness={0.25} roughness={0.35} />
        </mesh>

        <Html center>
          <div className="select-none rounded-2xl border border-border/70 bg-bg/30 px-4 py-2 text-sm font-semibold text-text backdrop-blur-xl">
            MERN
          </div>
        </Html>
      </Float>

      {orbit.map((it) => (
        <Float
          key={it.label}
          speed={1.6}
          floatIntensity={0.35}
          rotationIntensity={0.15}
        >
          <group position={it.pos}>
            <Html center>
              <button
                onPointerEnter={() => setHovered(it.label)}
                onPointerLeave={() => setHovered(null)}
                className={[
                  'rounded-full border px-3 py-1 text-xs backdrop-blur-xl transition',
                  hovered === it.label
                    ? 'border-accent/70 bg-accent/15 text-text'
                    : 'border-border/70 bg-card/25 text-muted hover:text-text',
                ].join(' ')}
              >
                {it.label}
              </button>
            </Html>
          </group>
        </Float>
      ))}
    </group>
  )
}

