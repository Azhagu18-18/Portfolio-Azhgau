import React, { useEffect, useMemo, useRef } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import { Float } from '@react-three/drei';
import * as THREE from 'three';
import TechIcon from './TechIcon.jsx';
import { portfolio } from '../data/portfolio.js';

function createSoftParticleTexture() {
  const size = 64;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d');
  const gradient = ctx.createRadialGradient(
    size / 2,
    size / 2,
    0,
    size / 2,
    size / 2,
    size / 2
  );
  gradient.addColorStop(0, 'rgba(245, 248, 255, 0.96)');
  gradient.addColorStop(0.35, 'rgba(150, 140, 255, 0.58)');
  gradient.addColorStop(1, 'rgba(124, 92, 252, 0)');
  ctx.fillStyle = gradient;
  ctx.fillRect(0, 0, size, size);
  const texture = new THREE.CanvasTexture(canvas);
  texture.needsUpdate = true;
  return texture;
}

function ParticleField({ count, reducedMotion, mouseRef }) {
  const pointsRef = useRef(null);

  const { geometry, texture } = useMemo(() => {
    const positions = new Float32Array(count * 3);
    const colors = new Float32Array(count * 3);

    const colorIndigo = new THREE.Color('#7C5CFC');
    const colorCyan = new THREE.Color('#22D3EE');
    const colorWhite = new THREE.Color('#F1F5FF');

    // Deterministic pseudo-random seed for stable composition
    let seed = 42;
    const rand = () => {
      seed = (seed * 16807) % 2147483647;
      return (seed - 1) / 2147483646;
    };

    for (let i = 0; i < count; i += 1) {
      const u = rand();
      const v = rand();
      const theta = 2 * Math.PI * u;
      const phi = Math.acos(2 * v - 1);
      const radius = 2.6 + rand() * 3.1;

      positions[i * 3] = radius * Math.sin(phi) * Math.cos(theta);
      positions[i * 3 + 1] = radius * Math.sin(phi) * Math.sin(theta) * 0.86;
      positions[i * 3 + 2] = radius * Math.cos(phi);

      const pick = rand();
      const color = pick < 0.48 ? colorIndigo : pick < 0.84 ? colorCyan : colorWhite;
      colors[i * 3] = color.r;
      colors[i * 3 + 1] = color.g;
      colors[i * 3 + 2] = color.b;
    }

    const geo = new THREE.BufferGeometry();
    geo.setAttribute('position', new THREE.BufferAttribute(positions, 3));
    geo.setAttribute('color', new THREE.BufferAttribute(colors, 3));

    return { geometry: geo, texture: createSoftParticleTexture() };
  }, [count]);

  useEffect(() => {
    return () => {
      geometry.dispose();
      texture.dispose();
    };
  }, [geometry, texture]);

  useFrame((state, delta) => {
    if (!pointsRef.current || reducedMotion) return;
    const dt = Math.min(delta, 0.05);
    pointsRef.current.rotation.y += dt * 0.045;
    pointsRef.current.rotation.x = THREE.MathUtils.lerp(
      pointsRef.current.rotation.x,
      mouseRef.current.y * 0.16,
      0.03
    );
    pointsRef.current.rotation.z = THREE.MathUtils.lerp(
      pointsRef.current.rotation.z,
      -mouseRef.current.x * 0.08,
      0.03
    );
    pointsRef.current.position.y = Math.sin(state.clock.elapsedTime * 0.35) * 0.08;
  });

  return (
    <points ref={pointsRef} geometry={geometry}>
      <pointsMaterial
        map={texture}
        size={0.14}
        sizeAttenuation
        transparent
        opacity={0.74}
        vertexColors
        depthWrite={false}
        blending={THREE.AdditiveBlending}
      />
    </points>
  );
}

/**
 * Projects 3D orbit coordinates directly onto sibling DOM badge refs.
 * Avoids mounting nested React roots inside Canvas (prevents React 19 unmount warnings).
 */
function IcosahedronCore({
  isMobile,
  reducedMotion,
  mouseRef,
  orbitItems,
  badgeRefs,
}) {
  const { camera, size } = useThree();
  const rigRef = useRef(null);
  const outerRef = useRef(null);
  const innerRef = useRef(null);
  const ringARef = useRef(null);
  const ringBRef = useRef(null);

  const worldVec = useMemo(() => new THREE.Vector3(), []);
  const rigMatrix = useMemo(() => new THREE.Matrix4(), []);
  const scale = isMobile ? 0.8 : 1;

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const elapsed = state.clock.elapsedTime;

    if (rigRef.current) {
      const targetX = reducedMotion ? 0 : mouseRef.current.y * 0.24;
      const targetY = reducedMotion ? 0 : mouseRef.current.x * 0.28;
      rigRef.current.rotation.x = THREE.MathUtils.lerp(
        rigRef.current.rotation.x,
        targetX,
        0.045
      );
      rigRef.current.rotation.y = THREE.MathUtils.lerp(
        rigRef.current.rotation.y,
        targetY,
        0.045
      );
      rigRef.current.updateMatrixWorld();
      rigMatrix.copy(rigRef.current.matrixWorld);
    }

    if (!reducedMotion) {
      if (outerRef.current) {
        outerRef.current.rotation.y += dt * 0.24;
        outerRef.current.rotation.x += dt * 0.09;
      }
      if (innerRef.current) {
        innerRef.current.rotation.y -= dt * 0.18;
        innerRef.current.rotation.z += dt * 0.11;
      }
      if (ringARef.current) {
        ringARef.current.rotation.z += dt * 0.14;
      }
      if (ringBRef.current) {
        ringBRef.current.rotation.z -= dt * 0.1;
      }
    }

    // Project each orbiting tech logo from local 3D space into screen pixels
    const t = reducedMotion ? 0 : elapsed * 0.24;
    orbitItems.forEach((item, index) => {
      const el = badgeRefs.current[index];
      if (!el) return;

      const radius = isMobile ? item.radius * 0.72 : item.radius;
      const baseY = isMobile ? item.yOffset * 0.74 : item.yOffset;
      const angle = item.angle + t;

      worldVec.set(
        Math.cos(angle) * radius,
        baseY + (reducedMotion ? 0 : Math.sin(elapsed * 0.65 + index) * 0.14),
        Math.sin(angle) * radius * 0.72
      );
      worldVec.applyMatrix4(rigMatrix);

      const depthZ = worldVec.z;
      worldVec.project(camera);

      const screenX = (worldVec.x * 0.5 + 0.5) * size.width;
      const screenY = (-worldVec.y * 0.5 + 0.5) * size.height;

      const depthNorm = THREE.MathUtils.clamp((depthZ + radius) / (radius * 2), 0, 1);
      const badgeScale = 0.76 + depthNorm * 0.3;
      const opacity = 0.44 + depthNorm * 0.56;
      const zIndex = depthZ >= 0 ? 4 : 1;

      el.style.transform = `translate3d(${screenX.toFixed(1)}px, ${screenY.toFixed(
        1
      )}px, 0) translate(-50%, -50%) scale(${badgeScale.toFixed(3)})`;
      el.style.opacity = opacity.toFixed(3);
      el.style.zIndex = String(zIndex);
    });
  });

  return (
    <group ref={rigRef} scale={scale}>
      <Float
        speed={reducedMotion ? 0 : 1.15}
        rotationIntensity={reducedMotion ? 0 : 0.12}
        floatIntensity={reducedMotion ? 0 : 0.24}
      >
        {/* Main wireframe icosahedron core */}
        <mesh ref={outerRef}>
          <icosahedronGeometry args={[1.48, 1]} />
          <meshBasicMaterial
            color="#7C5CFC"
            wireframe
            transparent
            opacity={0.82}
          />
        </mesh>

        {/* Inner translucent faceted core */}
        <mesh ref={innerRef}>
          <icosahedronGeometry args={[0.92, 0]} />
          <meshStandardMaterial
            color="#121629"
            emissive="#22D3EE"
            emissiveIntensity={0.42}
            roughness={0.26}
            metalness={0.78}
            transparent
            opacity={0.72}
            flatShading
          />
        </mesh>

        {/* Delicate wireframe halo over inner core */}
        <mesh scale={0.96}>
          <icosahedronGeometry args={[1.0, 0]} />
          <meshBasicMaterial
            color="#22D3EE"
            wireframe
            transparent
            opacity={0.48}
          />
        </mesh>

        {/* Subtle orbital rings */}
        <mesh ref={ringARef} rotation={[1.28, 0.25, 0]}>
          <torusGeometry args={[2.08, 0.009, 12, 96]} />
          <meshBasicMaterial color="#7C5CFC" transparent opacity={0.42} />
        </mesh>

        <mesh ref={ringBRef} rotation={[1.75, -0.58, 0.3]}>
          <torusGeometry args={[2.32, 0.007, 12, 96]} />
          <meshBasicMaterial color="#22D3EE" transparent opacity={0.34} />
        </mesh>
      </Float>
    </group>
  );
}

export default function HeroScene({ isMobile, reducedMotion, onContextLost }) {
  const mouseRef = useRef({ x: 0, y: 0 });
  const badgeRefs = useRef([]);

  useEffect(() => {
    if (reducedMotion || typeof window === 'undefined') return;

    const handlePointerMove = (event) => {
      const x = (event.clientX / window.innerWidth) * 2 - 1;
      const y = (event.clientY / window.innerHeight) * 2 - 1;
      mouseRef.current.x = THREE.MathUtils.clamp(x, -1, 1);
      mouseRef.current.y = THREE.MathUtils.clamp(y, -1, 1);
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    return () => window.removeEventListener('pointermove', handlePointerMove);
  }, [reducedMotion]);

  const particleCount = isMobile ? 140 : 380;
  const orbitItems = isMobile
    ? portfolio.heroOrbitIcons.slice(0, 4)
    : portfolio.heroOrbitIcons;

  return (
    <div className="hero-canvas-shell">
      <div className="hero-canvas-layer">
        <Canvas
          dpr={[1, isMobile ? 1.5 : 2]}
          camera={{ position: [0, 0, isMobile ? 6.8 : 6.2], fov: 44 }}
          gl={{ antialias: true, alpha: true, powerPreference: 'high-performance' }}
          onCreated={({ gl }) => {
            const canvas = gl.domElement;
            const handleLost = (e) => {
              e.preventDefault();
              if (onContextLost) onContextLost();
            };
            canvas.addEventListener('webglcontextlost', handleLost, false);
          }}
          role="img"
          aria-label="Interactive 3D wireframe icosahedron core surrounded by floating technology logos and particles"
        >
          <ambientLight intensity={0.72} />
          <pointLight position={[5, 4, 5]} intensity={2.1} color="#7C5CFC" />
          <pointLight position={[-5, -3, 3]} intensity={1.45} color="#22D3EE" />

          <ParticleField
            count={particleCount}
            reducedMotion={reducedMotion}
            mouseRef={mouseRef}
          />
          <IcosahedronCore
            isMobile={isMobile}
            reducedMotion={reducedMotion}
            mouseRef={mouseRef}
            orbitItems={orbitItems}
            badgeRefs={badgeRefs}
          />
        </Canvas>
      </div>

      {/* Projected 3D-tracked tech logo overlay (zero nested React roots) */}
      <div className="orbit-overlay" aria-hidden="true">
        {orbitItems.map((item, idx) => (
          <div
            key={item.iconKey}
            ref={(el) => {
              badgeRefs.current[idx] = el;
            }}
            className="orbit-chip orbit-chip-projected"
            title={item.name}
          >
            <TechIcon iconKey={item.iconKey} style={{ color: item.color }} />
          </div>
        ))}
      </div>
    </div>
  );
}
