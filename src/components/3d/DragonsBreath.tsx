'use client';

import { useRef, useMemo } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';

function FireParticles() {
  const particlesRef = useRef<THREE.Points>(null);
  const count = 500;

  const [positions, colors, sizes] = useMemo(() => {
    const pos = new Float32Array(count * 3);
    const col = new Float32Array(count * 3);
    const siz = new Float32Array(count);
    
    for (let i = 0; i < count; i++) {
      const angle = Math.random() * Math.PI * 2;
      const radius = Math.random() * 2;
      pos[i * 3] = Math.cos(angle) * radius;
      pos[i * 3 + 1] = Math.random() * 6 - 2;
      pos[i * 3 + 2] = Math.sin(angle) * radius + (Math.random() - 0.5) * 2;

      const t = Math.random();
      if (t < 0.33) {
        col[i * 3] = 1.0; col[i * 3 + 1] = 0.72; col[i * 3 + 2] = 0.0;
      } else if (t < 0.66) {
        col[i * 3] = 1.0; col[i * 3 + 1] = 0.42; col[i * 3 + 2] = 0.0;
      } else {
        col[i * 3] = 0.89; col[i * 3 + 1] = 0.12; col[i * 3 + 2] = 0.0;
      }

      siz[i] = Math.random() * 0.15 + 0.02;
    }
    return [pos, col, siz];
  }, []);

  useFrame((state) => {
    if (!particlesRef.current) return;
    const time = state.clock.elapsedTime;
    const posArray = particlesRef.current.geometry.attributes.position.array as Float32Array;
    const sizeArray = particlesRef.current.geometry.attributes.size.array as Float32Array;

    for (let i = 0; i < count; i++) {
      posArray[i * 3 + 1] += 0.015 + Math.sin(time + i) * 0.005;
      posArray[i * 3] += Math.sin(time * 2 + i * 0.5) * 0.003;
      posArray[i * 3 + 2] += Math.cos(time * 1.5 + i * 0.3) * 0.002;

      sizeArray[i] = (Math.sin(time * 3 + i) * 0.5 + 0.5) * 0.12 + 0.02;

      if (posArray[i * 3 + 1] > 5) {
        posArray[i * 3 + 1] = -3;
        const angle = Math.random() * Math.PI * 2;
        const radius = Math.random() * 1.5;
        posArray[i * 3] = Math.cos(angle) * radius;
        posArray[i * 3 + 2] = Math.sin(angle) * radius;
      }
    }
    particlesRef.current.geometry.attributes.position.needsUpdate = true;
    particlesRef.current.geometry.attributes.size.needsUpdate = true;
    particlesRef.current.rotation.y = time * 0.1;
  });

  return (
    <points ref={particlesRef}>
      <bufferGeometry>
        <bufferAttribute attach="attributes-position" args={[positions, 3]} />
        <bufferAttribute attach="attributes-color" args={[colors, 3]} />
        <bufferAttribute attach="attributes-size" args={[sizes, 1]} />
      </bufferGeometry>
      <pointsMaterial
        size={0.1}
        vertexColors
        transparent
        opacity={0.8}
        sizeAttenuation
        blending={THREE.AdditiveBlending}
        depthWrite={false}
      />
    </points>
  );
}

function EmberRing() {
  const ringRef = useRef<THREE.Mesh>(null);

  useFrame((state) => {
    if (ringRef.current) {
      ringRef.current.rotation.z = state.clock.elapsedTime * 0.2;
      ringRef.current.rotation.x = Math.sin(state.clock.elapsedTime * 0.3) * 0.2;
    }
  });

  return (
    <mesh ref={ringRef} position={[0, 0, 0]}>
      <torusGeometry args={[2.5, 0.03, 16, 100]} />
      <meshBasicMaterial color="#FF6B00" transparent opacity={0.4} />
    </mesh>
  );
}

function DragonCore() {
  const coreRef = useRef<THREE.Mesh>(null);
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
    if (coreRef.current) {
      coreRef.current.rotation.y = state.clock.elapsedTime * 0.3;
      coreRef.current.scale.setScalar(1 + Math.sin(state.clock.elapsedTime * 2) * 0.05);
    }
  });

  return (
    <mesh ref={coreRef} position={[0, 0, 0]}>
      <icosahedronGeometry args={[1.2, 4]} />
      <shaderMaterial
        ref={materialRef}
        uniforms={uniforms}
        transparent
        vertexShader={`
          uniform float uTime;
          varying vec2 vUv;
          varying vec3 vNormal;
          varying vec3 vPosition;
          
          void main() {
            vUv = uv;
            vNormal = normal;
            vPosition = position;
            
            vec3 pos = position;
            float displacement = sin(pos.x * 4.0 + uTime * 2.0) * 
                                sin(pos.y * 4.0 + uTime * 1.5) * 
                                sin(pos.z * 4.0 + uTime * 1.8) * 0.15;
            pos += normal * displacement;
            
            gl_Position = projectionMatrix * modelViewMatrix * vec4(pos, 1.0);
          }
        `}
        fragmentShader={`
          uniform float uTime;
          varying vec2 vUv;
          varying vec3 vNormal;
          varying vec3 vPosition;
          
          void main() {
            float fresnel = pow(1.0 - abs(dot(vNormal, vec3(0.0, 0.0, 1.0))), 3.0);
            
            vec3 innerColor = vec3(0.89, 0.12, 0.0);
            vec3 outerColor = vec3(1.0, 0.42, 0.0);
            vec3 hotColor = vec3(1.0, 0.85, 0.0);
            
            float pulse = sin(uTime * 3.0 + vPosition.y * 5.0) * 0.5 + 0.5;
            vec3 color = mix(innerColor, outerColor, fresnel);
            color = mix(color, hotColor, pulse * fresnel);
            
            float alpha = 0.6 + fresnel * 0.4;
            
            gl_FragColor = vec4(color, alpha);
          }
        `}
      />
    </mesh>
  );
}

function Scene() {
  return (
    <group>
      <DragonCore />
      <FireParticles />
      <EmberRing />
      <EmberRing />
      <ambientLight intensity={0.2} />
      <pointLight position={[0, 0, 3]} intensity={2} color="#FF6B00" />
      <pointLight position={[0, 2, 0]} intensity={1} color="#FFB800" />
    </group>
  );
}

export default function DragonsBreath() {
  return (
    <Canvas
      camera={{ position: [0, 0, 6], fov: 55 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: 'transparent' }}
    >
      <Scene />
    </Canvas>
  );
}
