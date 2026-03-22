'use client';

import { useRef, useMemo, useCallback } from 'react';
import { Canvas, useFrame, useThree } from '@react-three/fiber';
import * as THREE from 'three';

function DripPlane() {
  const materialRef = useRef<THREE.ShaderMaterial>(null);
  const mouseRef = useRef(new THREE.Vector2(0, 0));
  const { viewport } = useThree();

  const handlePointerMove = useCallback((e: THREE.Event & { point: THREE.Vector3 }) => {
    mouseRef.current.set(
      e.point.x / (viewport.width / 2),
      e.point.y / (viewport.height / 2)
    );
  }, [viewport]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uMouse: { value: new THREE.Vector2(0, 0) },
      uResolution: { value: new THREE.Vector2(1, 1) },
    }),
    []
  );

  useFrame((state) => {
    if (materialRef.current) {
      materialRef.current.uniforms.uTime.value = state.clock.elapsedTime;
      materialRef.current.uniforms.uMouse.value.lerp(mouseRef.current, 0.05);
      materialRef.current.uniforms.uResolution.value.set(
        viewport.width,
        viewport.height
      );
    }
  });

  const vertexShader = `
    varying vec2 vUv;
    void main() {
      vUv = uv;
      gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
    }
  `;

  const fragmentShader = `
    uniform float uTime;
    uniform vec2 uMouse;
    uniform vec2 uResolution;
    varying vec2 vUv;

    #define PI 3.14159265359

    float hash(vec2 p) {
      return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453123);
    }

    float noise(vec2 p) {
      vec2 i = floor(p);
      vec2 f = fract(p);
      f = f * f * (3.0 - 2.0 * f);
      float a = hash(i);
      float b = hash(i + vec2(1.0, 0.0));
      float c = hash(i + vec2(0.0, 1.0));
      float d = hash(i + vec2(1.0, 1.0));
      return mix(mix(a, b, f.x), mix(c, d, f.x), f.y);
    }

    float fbm(vec2 p) {
      float value = 0.0;
      float amplitude = 0.5;
      for (int i = 0; i < 6; i++) {
        value += amplitude * noise(p);
        p *= 2.0;
        amplitude *= 0.5;
      }
      return value;
    }

    float metaball(vec2 p, vec2 center, float radius) {
      float d = length(p - center);
      return radius / (d * d + 0.001);
    }

    void main() {
      vec2 uv = vUv;
      vec2 p = uv * 2.0 - 1.0;
      p.x *= uResolution.x / uResolution.y;

      float t = uTime * 0.4;

      // Drip effect from top
      float dripBase = smoothstep(0.3, 1.0, uv.y);
      
      // Multiple drip streams
      float drips = 0.0;
      for (float i = 0.0; i < 7.0; i++) {
        float x = sin(i * 1.7 + 0.5) * 0.8;
        float speed = 0.3 + hash(vec2(i, 0.0)) * 0.4;
        float dripY = mod(t * speed + hash(vec2(i, 1.0)) * 6.0, 3.0) - 1.0;
        float width = 0.08 + hash(vec2(i, 2.0)) * 0.12;
        
        float dripShape = smoothstep(width, 0.0, abs(p.x - x));
        dripShape *= smoothstep(dripY - 0.8, dripY, p.y);
        dripShape *= smoothstep(1.2, 0.8, p.y);
        drips += dripShape * 0.5;
      }

      // Mouse interaction — creates ripple
      float mouseDist = length(p - uMouse * vec2(uResolution.x / uResolution.y, 1.0));
      float mouseRipple = sin(mouseDist * 15.0 - uTime * 4.0) * exp(-mouseDist * 3.0) * 0.15;

      // Metaballs for blobby liquid feel
      float meta = 0.0;
      meta += metaball(p, vec2(sin(t * 0.7) * 1.5, 0.8 + sin(t * 0.3) * 0.2), 0.15);
      meta += metaball(p, vec2(cos(t * 0.5) * 1.2, 0.6 + cos(t * 0.4) * 0.3), 0.12);
      meta += metaball(p, vec2(sin(t * 0.9 + 2.0) * 0.8, 0.9 + sin(t * 0.6) * 0.1), 0.1);
      meta += metaball(p, uMouse * vec2(uResolution.x / uResolution.y, 1.0), 0.08);

      float liquid = dripBase + drips + mouseRipple;
      liquid += smoothstep(1.0, 2.0, meta) * 0.5;

      // Noise texture for sauce surface
      float sauceNoise = fbm(uv * 4.0 + t * 0.2) * 0.3;
      liquid += sauceNoise * dripBase;

      // Colors
      vec3 sauceColor = mix(
        vec3(0.89, 0.12, 0.0),
        vec3(0.72, 0.08, 0.0),
        fbm(uv * 3.0 + t * 0.1)
      );

      // Specular highlights
      float spec = pow(max(0.0, fbm(uv * 8.0 + t * 0.3)), 4.0) * 2.0;
      sauceColor += spec * vec3(1.0, 0.8, 0.5);

      // Edge highlight (fresnel-like)
      float edge = smoothstep(0.4, 0.5, liquid) - smoothstep(0.5, 0.6, liquid);
      sauceColor += edge * vec3(1.0, 0.6, 0.2) * 0.8;

      float alpha = smoothstep(0.3, 0.5, liquid);

      // Background — golden yellow
      vec3 bgColor = mix(
        vec3(1.0, 0.72, 0.0),
        vec3(1.0, 0.64, 0.0),
        uv.y
      );

      vec3 finalColor = mix(bgColor, sauceColor, alpha);

      gl_FragColor = vec4(finalColor, 1.0);
    }
  `;

  return (
    <mesh position={[0, 0, 0]} onPointerMove={handlePointerMove}>
      <planeGeometry args={[viewport.width, viewport.height]} />
      <shaderMaterial
        ref={materialRef}
        vertexShader={vertexShader}
        fragmentShader={fragmentShader}
        uniforms={uniforms}
      />
    </mesh>
  );
}

function Scene() {
  return (
    <group>
      <DripPlane />
    </group>
  );
}

export default function TheDrip() {
  return (
    <Canvas
      camera={{ position: [0, 0, 5], fov: 50 }}
      gl={{ antialias: true, alpha: true }}
      style={{ background: 'transparent' }}
    >
      <Scene />
    </Canvas>
  );
}
