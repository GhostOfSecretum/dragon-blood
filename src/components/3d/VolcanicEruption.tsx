'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function LavaFlow() {
  const materialRef = useRef<THREE.ShaderMaterial>(null);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
    }),
    []
  );

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
    }
  });

  return (
    <mesh position={[0, -0.5, 0]} rotation={[-Math.PI / 6, 0, 0]}>
      <planeGeometry args={[12, 8, 128, 128]} />
      <shaderMaterial
        ref={materialRef}
        uniforms={uniforms}
        transparent
        side={THREE.DoubleSide}
        vertexShader={`
          uniform float uTime;
          varying vec2 vUv;
          varying float vElevation;
          
          float hash(vec2 p) {
            return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
          }
          
          float noise(vec2 p) {
            vec2 i = floor(p);
            vec2 f = fract(p);
            f = f * f * (3.0 - 2.0 * f);
            return mix(
              mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
              mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
              f.y
            );
          }
          
          void main() {
            vUv = uv;
            vec3 pos = position;
            
            float n = noise(uv * 4.0 + uTime * 0.2) * 0.5;
            n += noise(uv * 8.0 + uTime * 0.3) * 0.25;
            n += noise(uv * 16.0 + uTime * 0.5) * 0.125;
            
            // Volcano shape
            float dist = length(uv - 0.5) * 2.0;
            float volcano = max(0.0, 1.0 - dist) * 2.0;
            volcano = pow(volcano, 1.5);
            
            pos.z += volcano + n * volcano;
            vElevation = volcano + n;
            
            gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
          }
        `}
        fragmentShader={`
          uniform float uTime;
          varying vec2 vUv;
          varying float vElevation;
          
          float hash(vec2 p) {
            return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453);
          }
          
          float noise(vec2 p) {
            vec2 i = floor(p);
            vec2 f = fract(p);
            f = f * f * (3.0 - 2.0 * f);
            return mix(
              mix(hash(i), hash(i + vec2(1.0, 0.0)), f.x),
              mix(hash(i + vec2(0.0, 1.0)), hash(i + vec2(1.0, 1.0)), f.x),
              f.y
            );
          }
          
          void main() {
            float n = noise(vUv * 6.0 + uTime * 0.3);
            
            vec3 lavaHot = vec3(1.0, 0.85, 0.0);
            vec3 lavaMed = vec3(1.0, 0.3, 0.0);
            vec3 lavaCold = vec3(0.3, 0.05, 0.0);
            vec3 rock = vec3(0.1, 0.05, 0.02);
            
            float heat = vElevation * 0.5 + n * 0.5;
            heat += sin(uTime * 2.0 + vUv.x * 10.0) * 0.1;
            
            vec3 color = rock;
            color = mix(color, lavaCold, smoothstep(0.2, 0.4, heat));
            color = mix(color, lavaMed, smoothstep(0.4, 0.6, heat));
            color = mix(color, lavaHot, smoothstep(0.7, 0.9, heat));
            
            // Cracks of lava
            float crack = smoothstep(0.48, 0.5, noise(vUv * 20.0 + uTime * 0.1));
            color = mix(color, lavaHot, crack * 0.5);
            
            // Glow
            color += vec3(1.0, 0.4, 0.0) * pow(max(0.0, vElevation - 0.5), 2.0) * 2.0;
            
            float alpha = smoothstep(0.0, 0.1, vElevation) * 0.95;
            
            gl_FragColor = vec4(color, alpha);
          }
        `}
      />
    </mesh>
  );
}

function EruptionParticles() {
  const particlesRef = useRef<THREE.Points>(null);
  const count = 400;

  const [positions, velocities, colors] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const vel = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);

    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const spread = Math.random() * 0.5;
      pos[i * 3] = Math.cos(angle) * spread;
      pos[i * 3 + 1] = Math.random() * 0.5;
      pos[i * 3 + 2] = Math.sin(angle) * spread;

      vel[i * 3] = (Math.random() - 0.5) * 0.03;
      vel[i * 3 + 1] = Math.random() * 0.05 + 0.02;
      vel[i * 3 + 2] = (Math.random() - 0.5) * 0.03;

      const t = Math.random();
      if (t < 0.3) {
        col[i * 3] = 1.0; col[i * 3 + 1] = 0.85; col[i * 3 + 2] = 0.0;
      } else if (t < 0.6) {
        col[i * 3] = 1.0; col[i * 3 + 1] = 0.4; col[i * 3 + 2] = 0.0;
      } else {
        col[i * 3] = 0.9; col[i * 3 + 1] = 0.15; col[i * 3 + 2] = 0.0;
      }
    }
    return [pos, vel, col];
  }, []);

  useFrame((state) => {
    if (!particlesRef.current) return;
    const posArray = particlesRef.current.geometry.attributes.position.array as Float32Array;
    const time = state.clock.elapsedTime;

    for (let i = 0; i < count; i++) {
      posArray[i * 3] += velocities[i * 3] + Math.sin(time + i) * 0.002;
      posArray[i * 3 + 1] += velocities[i * 3 + 1];
      posArray[i * 3 + 2] += velocities[i * 3 + 2];

      velocities[i * 3 + 1] -= 0.0003; // gravity

      if (posArray[i * 3 + 1] < -1 || posArray[i * 3 + 1] > 6) {
        const angle = Math.random() * Math.PI * 2;
        const spread = Math.random() * 0.3;
        posArray[i * 3] = Math.cos(angle) * spread;
        posArray[i * 3 + 1] = 0.5;
        posArray[i * 3 + 2] = Math.sin(angle) * spread;
        velocities[i * 3] = (Math.random() - 0.5) * 0.03;
        velocities[i * 3 + 1] = Math.random() * 0.05 + 0.02;
        velocities[i * 3 + 2] = (Math.random() - 0.5) * 0.03;
      }
    }
    particlesRef.current.geometry.attributes.position.needsUpdate = true;
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.06}
        vertexColors
        transparent
        opacity={0.9}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

function SmokeRing() {
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (ringRef.current) {
      const t = state.clock.elapsedTime;
      ringRef.current.rotation.x = Math.PI / 2;
      ringRef.current.position.y = (t * 0.5) % 5;
      ringRef.current.scale.setScalar(1 + ringRef.current.position.y * 0.5);
      (ringRef.current.material as THREE.MeshBasicMaterial).opacity =
        Math.max(0, 0.3 - ringRef.current.position.y * 0.06);
    }
  });

  return (
    <mesh ref={ringRef}>
      <torusGeometry args={[0.8, 0.05, 8, 32]} />
      <meshBasicMaterial color="#FF6B00" transparent opacity={0.3} />
    </mesh>
  );
}

function Scene() {
  return (
    <group position={[0, -1, 0]}>
      <LavaFlow />
      <EruptionParticles />
      <SmokeRing />
      <ambientLight intensity={0.15} />
      <pointLight position={[0, 2, 0]} intensity={3} color="#FF6B00" distance={10} />
      <pointLight position={[0, 0, 0]} intensity={2} color="#FFB800" distance={8} />
      <pointLight position={[2, 1, 2]} intensity={1} color="#E31E00" distance={6} />
    </group>
  );
}

export default function VolcanicEruption() {
  return (
    <Canvas
      camera={{ position: [0, 2, 5], fov: 55 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: 'transparent' }}
    >
      <Scene />
    </Canvas>
  );
}
