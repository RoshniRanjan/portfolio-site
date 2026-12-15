import { useMemo, useRef } from "react";
import { Canvas, useFrame } from "@react-three/fiber";

/**
 * A sparse, slow-drifting point cloud with faint connecting lines,
 * evoking a scatter of model predictions settling into structure.
 * Reacts very slightly to pointer position. Kept deliberately quiet -
 * the point is ambient texture, not a centerpiece.
 */
function Field({ count = 140 }) {
  const pointsRef = useRef();
  const groupRef = useRef();
  const mouse = useRef({ x: 0, y: 0 });

  const { positions, lineSegments } = useMemo(() => {
    const pts = [];
    for (let i = 0; i < count; i++) {
      pts.push([
        (Math.random() - 0.5) * 9,
        (Math.random() - 0.5) * 5,
        (Math.random() - 0.5) * 4,
      ]);
    }
    const positions = new Float32Array(pts.flat());

    // connect points that happen to sit close together, sparingly
    const segs = [];
    const maxDist = 1.15;
    let linkCount = 0;
    for (let i = 0; i < pts.length && linkCount < 70; i++) {
      for (let j = i + 1; j < pts.length && linkCount < 70; j++) {
        const dx = pts[i][0] - pts[j][0];
        const dy = pts[i][1] - pts[j][1];
        const dz = pts[i][2] - pts[j][2];
        const d = Math.sqrt(dx * dx + dy * dy + dz * dz);
        if (d < maxDist) {
          segs.push(...pts[i], ...pts[j]);
          linkCount++;
        }
      }
    }
    return { positions, lineSegments: new Float32Array(segs) };
  }, [count]);

  useFrame((state, delta) => {
    if (groupRef.current) {
      groupRef.current.rotation.y += delta * 0.035;
      groupRef.current.rotation.x +=
        (mouse.current.y * 0.08 - groupRef.current.rotation.x) * 0.02;
      groupRef.current.rotation.y +=
        (mouse.current.x * 0.05) * 0.002;
    }
    mouse.current.x = state.pointer.x;
    mouse.current.y = state.pointer.y;
  });

  return (
    <group ref={groupRef}>
      <points ref={pointsRef}>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={positions.length / 3}
            array={positions}
            itemSize={3}
          />
        </bufferGeometry>
        <pointsMaterial size={0.045} color="#2f4858" transparent opacity={0.55} />
      </points>
      <lineSegments>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            count={lineSegments.length / 3}
            array={lineSegments}
            itemSize={3}
          />
        </bufferGeometry>
        <lineBasicMaterial color="#2f4858" transparent opacity={0.12} />
      </lineSegments>
    </group>
  );
}

export default function ParticleField({ className = "" }) {
  return (
    <div className={className} aria-hidden="true">
      <Canvas
        dpr={[1, 1.5]}
        camera={{ position: [0, 0, 6], fov: 45 }}
        gl={{ alpha: true, antialias: true }}
      >
        <Field />
      </Canvas>
    </div>
  );
}
