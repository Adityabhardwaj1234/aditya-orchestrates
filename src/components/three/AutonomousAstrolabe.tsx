"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { createBrushedMetalMaps } from "./ProceduralTextures";

export interface SpinPhysicsState {
  angleX: number;
  angleY: number;
  velX: number;
  velY: number;
  accel: number;
  dragging: boolean;
}

interface AutonomousAstrolabeProps {
  scrollProgressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  spinRef: React.MutableRefObject<SpinPhysicsState>;
  isMobile: boolean;
}

/**
 * High-precision CNC-machined chamfered ring geometry with elevated bevel
 * smoothness so studio highlights glide seamlessly across heavy titanium bands.
 */
function createMachinedRingGeometry(
  innerR: number,
  outerR: number,
  depth: number,
  arc: number = Math.PI * 2,
  segments: number = 144
): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  shape.absarc(0, 0, outerR, 0, arc, false);
  const startInnerX = Math.cos(arc) * innerR;
  const startInnerY = Math.sin(arc) * innerR;
  shape.lineTo(startInnerX, startInnerY);
  shape.absarc(0, 0, innerR, arc, 0, true);
  shape.closePath();

  const geom = new THREE.ExtrudeGeometry(shape, {
    depth,
    bevelEnabled: true,
    bevelThickness: 0.026,
    bevelSize: 0.02,
    bevelSegments: 5,
    curveSegments: segments,
  });
  geom.translate(0, 0, -depth / 2);
  geom.computeVertexNormals();
  return geom;
}

export function AutonomousAstrolabe({
  scrollProgressRef,
  pointerRef,
  spinRef,
  isMobile,
}: AutonomousAstrolabeProps) {
  const rootRef = useRef<THREE.Group>(null);
  const outerRingRef = useRef<THREE.Group>(null);
  const midRingRef = useRef<THREE.Group>(null);
  const innerRingRef = useRef<THREE.Group>(null);
  const coreGroupRef = useRef<THREE.Group>(null);
  const coreOuterRef = useRef<THREE.Mesh>(null);
  const coreInnerRef = useRef<THREE.Mesh>(null);
  const orbitalNodesRef = useRef<THREE.Group>(null);

  const keyLightRef = useRef<THREE.DirectionalLight>(null);
  const rimLightRef = useRef<THREE.DirectionalLight>(null);
  const fillLightRef = useRef<THREE.DirectionalLight>(null);
  const corePulseRef = useRef<THREE.PointLight>(null);

  const elapsedRef = useRef(0);
  // Independent gyroscopic layer lag states (feels heavy & physical)
  const lagMidRef = useRef({ x: 0, y: 0 });
  const lagInnerRef = useRef({ x: 0, y: 0 });
  const lagCoreRef = useRef({ x: 0, y: 0 });
  const prevVelMagRef = useRef(0);

  const maps = useMemo(() => createBrushedMetalMaps(), []);

  const geometries = useMemo(() => {
    const segHigh = isMobile ? 96 : 160;
    const segMid = isMobile ? 80 : 128;

    const outerPrimary = createMachinedRingGeometry(2.16, 2.42, 0.24, Math.PI * 2, segHigh);
    const outerFlangeA = createMachinedRingGeometry(2.43, 2.53, 0.12, Math.PI * 0.72, segMid);
    const outerFlangeB = createMachinedRingGeometry(2.43, 2.53, 0.12, Math.PI * 0.72, segMid);

    const midRing = createMachinedRingGeometry(1.74, 1.94, 0.18, Math.PI * 2, segHigh);
    const innerRing = createMachinedRingGeometry(1.36, 1.49, 0.12, Math.PI * 2, segMid);
    const glassArc = createMachinedRingGeometry(1.16, 1.24, 0.045, Math.PI * 2, segMid);

    const ico = new THREE.IcosahedronGeometry(0.75, 0);
    const icoEdges = new THREE.EdgesGeometry(ico);
    const oct = new THREE.OctahedronGeometry(0.52, 0);
    const octEdges = new THREE.EdgesGeometry(oct);

    return {
      outerPrimary,
      outerFlangeA,
      outerFlangeB,
      midRing,
      innerRing,
      glassArc,
      ico,
      icoEdges,
      oct,
      octEdges,
    };
  }, [isMobile]);

  const materials = useMemo(() => {
    // Satin heavy machined titanium (ultra-low bumpScale eliminates harsh surface noise)
    const darkTitanium = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#232730"),
      metalness: 0.96,
      roughness: 0.25,
      bumpMap: maps.bumpMap,
      bumpScale: 0.0028,
      roughnessMap: maps.roughnessMap,
      clearcoat: 0.35,
      clearcoatRoughness: 0.22,
      reflectivity: 0.95,
    });

    const obsidianAnodized = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#101318"),
      metalness: 0.92,
      roughness: 0.18,
      bumpMap: maps.bumpMap,
      bumpScale: 0.0018,
      clearcoat: 0.65,
      clearcoatRoughness: 0.14,
      reflectivity: 1,
    });

    const brushedSilver = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#858c99"),
      metalness: 0.98,
      roughness: 0.21,
      bumpMap: maps.bumpMap,
      bumpScale: 0.002,
      clearcoat: 0.45,
      clearcoatRoughness: 0.16,
    });

    const smokedGlass = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#1a1f28"),
      metalness: 0.12,
      roughness: 0.07,
      transmission: isMobile ? 0 : 0.32,
      transparent: true,
      opacity: isMobile ? 0.52 : 0.68,
      thickness: 0.38,
      ior: 1.48,
      reflectivity: 0.9,
      clearcoat: 1,
      clearcoatRoughness: 0.05,
    });

    const obsidianCore = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#0a0c11"),
      metalness: 0.88,
      roughness: 0.07,
      clearcoat: 1,
      clearcoatRoughness: 0.04,
      reflectivity: 1,
    });

    const edgeSilver = new THREE.LineBasicMaterial({
      color: new THREE.Color("#d5dce7"),
      transparent: true,
      opacity: 0.56,
    });

    const edgeDim = new THREE.LineBasicMaterial({
      color: new THREE.Color("#9aa3b2"),
      transparent: true,
      opacity: 0.36,
    });

    return {
      darkTitanium,
      obsidianAnodized,
      brushedSilver,
      smokedGlass,
      obsidianCore,
      edgeSilver,
      edgeDim,
    };
  }, [maps, isMobile]);

  const particlePositions = useMemo(() => {
    const count = isMobile ? 34 : 96;
    const arr = new Float32Array(count * 3);
    let seed = 4207;
    const rand = () => {
      seed = (seed * 48271) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < count; i++) {
      const r = 3.2 + rand() * 3.5;
      const theta = rand() * Math.PI * 2;
      const phi = Math.acos(2 * rand() - 1);
      arr[i * 3] = r * Math.sin(phi) * Math.cos(theta);
      arr[i * 3 + 1] = r * Math.sin(phi) * Math.sin(theta) * 0.72;
      arr[i * 3 + 2] = r * Math.cos(phi) - 0.8;
    }
    return arr;
  }, [isMobile]);

  const orbitalData = useMemo(
    () =>
      [0, 1, 2, 3, 4, 5].map((i) => ({
        angle: (i / 6) * Math.PI * 2,
        radius: i % 2 === 0 ? 1.94 : 2.38,
        size: i % 2 === 0 ? 0.064 : 0.048,
      })),
    []
  );

  useEffect(() => {
    return () => {
      maps.dispose();
      Object.values(geometries).forEach((g) => g.dispose());
      Object.values(materials).forEach((m) => m.dispose());
    };
  }, [maps, geometries, materials]);

  useFrame((_, rawDelta) => {
    const dt = Math.min(rawDelta, 0.05);
    elapsedRef.current += dt;
    const t = elapsedRef.current;

    const reveal = 1 - Math.exp(-t * 1.45);
    const scroll = scrollProgressRef.current;
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;
    const spin = spinRef.current;

    // Integrate angular velocity & heavy titanium inertia damping
    if (!spin.dragging) {
      const damping = Math.pow(0.955, dt * 60); // heavy smooth coast-down
      spin.velX *= damping;
      spin.velY *= damping;
      if (Math.abs(spin.velX) < 0.0001) spin.velX = 0;
      if (Math.abs(spin.velY) < 0.0001) spin.velY = 0;
      spin.angleY += spin.velY * dt * 60;
      spin.angleX += spin.velX * dt * 60;
    }

    const velMag = Math.min(Math.hypot(spin.velX, spin.velY) * 18, 2.2);
    const accelInst = Math.abs(velMag - prevVelMagRef.current) / Math.max(dt, 0.008);
    prevVelMagRef.current = velMag;
    spin.accel = THREE.MathUtils.lerp(spin.accel, Math.min(accelInst * 0.08, 1.4), 0.14);
    const momentum = Math.min(velMag + spin.accel * 0.45, 2.4);

    // Subtle energy response on lighting & obsidian core sheen during spin
    if (keyLightRef.current) {
      keyLightRef.current.intensity = (3.4 + momentum * 0.55) * reveal * (1 - scroll * 0.55);
    }
    if (rimLightRef.current) {
      rimLightRef.current.intensity = (4.6 + momentum * 0.9) * reveal * (1 - scroll * 0.45);
    }
    if (fillLightRef.current) {
      fillLightRef.current.intensity = (0.95 + momentum * 0.25) * reveal * (1 - scroll * 0.5);
    }
    if (corePulseRef.current) {
      const breath = 0.86 + Math.sin(t * 0.9) * 0.14;
      corePulseRef.current.intensity = (2.6 + momentum * 1.35) * reveal * breath * (1 - scroll * 0.65);
    }
    materials.edgeSilver.opacity = 0.54 + Math.min(momentum * 0.2, 0.36);

    // Gyroscopic layer lag (inner rings trail outer assembly under high torque)
    lagMidRef.current.x = THREE.MathUtils.lerp(lagMidRef.current.x, spin.angleX, 0.09);
    lagMidRef.current.y = THREE.MathUtils.lerp(lagMidRef.current.y, spin.angleY, 0.09);
    lagInnerRef.current.x = THREE.MathUtils.lerp(lagInnerRef.current.x, spin.angleX, 0.055);
    lagInnerRef.current.y = THREE.MathUtils.lerp(lagInnerRef.current.y, spin.angleY, 0.055);
    lagCoreRef.current.x = THREE.MathUtils.lerp(lagCoreRef.current.x, spin.angleX, 0.032);
    lagCoreRef.current.y = THREE.MathUtils.lerp(lagCoreRef.current.y, spin.angleY, 0.032);

    const spreadFactor = 1 + momentum * 0.035; // microscopic gyroscopic dilation under acceleration

    if (rootRef.current) {
      const baseScale = isMobile ? 0.52 : 1.0;
      const targetScale = baseScale * (0.94 + reveal * 0.06) * (1 - scroll * 0.18);
      rootRef.current.scale.setScalar(
        THREE.MathUtils.lerp(rootRef.current.scale.x, targetScale, 0.06)
      );

      const targetRotY = -0.32 + px * 0.2 + spin.angleY + scroll * 0.95;
      const targetRotX = 0.24 + py * 0.14 + spin.angleX + scroll * 0.4;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetRotY,
        0.12
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetRotX,
        0.12
      );

      const baseX = isMobile ? 0 : 1.55;
      const targetY = isMobile ? 1.32 - scroll * 0.4 : -0.06 - scroll * 0.8;
      rootRef.current.position.x = THREE.MathUtils.lerp(
        rootRef.current.position.x,
        baseX + scroll * 0.55,
        0.05
      );
      rootRef.current.position.y = THREE.MathUtils.lerp(
        rootRef.current.position.y,
        targetY,
        0.05
      );
    }

    // Counter-rotating machined gimbal layers + inertia lag deltas
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = t * 0.058 + (1 - reveal) * 0.25 + (spin.angleY - lagMidRef.current.y) * 0.45;
      outerRingRef.current.rotation.x = 0.58 + Math.sin(t * 0.14) * 0.06 + (spin.angleX - lagMidRef.current.x) * 0.3;
      outerRingRef.current.scale.setScalar(THREE.MathUtils.lerp(outerRingRef.current.scale.x, spreadFactor, 0.1));
    }

    if (midRingRef.current) {
      midRingRef.current.rotation.y = -t * 0.105 - (1 - reveal) * 0.42 - (spin.angleY - lagInnerRef.current.y) * 0.68;
      midRingRef.current.rotation.z = 0.92 + Math.cos(t * 0.18) * 0.06;
      midRingRef.current.scale.setScalar(THREE.MathUtils.lerp(midRingRef.current.scale.x, 1 + momentum * 0.02, 0.1));
    }

    if (innerRingRef.current) {
      innerRingRef.current.rotation.x = t * 0.155 + (spin.angleX - lagCoreRef.current.x) * 0.85;
      innerRingRef.current.rotation.y = 0.48 + t * 0.085 - (spin.angleY - lagCoreRef.current.y) * 0.72;
    }

    if (coreGroupRef.current) {
      coreGroupRef.current.position.x = THREE.MathUtils.lerp(
        coreGroupRef.current.position.x,
        -px * 0.08 - spin.velY * 2.2,
        0.08
      );
      coreGroupRef.current.position.y = THREE.MathUtils.lerp(
        coreGroupRef.current.position.y,
        -py * 0.06 + spin.velX * 2.2,
        0.08
      );
    }

    if (coreOuterRef.current) {
      coreOuterRef.current.rotation.y = t * 0.14 + momentum * 0.35;
      coreOuterRef.current.rotation.x = t * 0.08;
    }

    if (coreInnerRef.current) {
      coreInnerRef.current.rotation.y = -t * 0.24 - momentum * 0.5;
      coreInnerRef.current.rotation.z = t * 0.19;
    }

    if (orbitalNodesRef.current) {
      orbitalNodesRef.current.rotation.y = t * 0.09 + (spin.angleY - lagCoreRef.current.y) * 0.4;
      orbitalNodesRef.current.rotation.x = 0.4 + Math.sin(t * 0.12) * 0.09;
      orbitalNodesRef.current.scale.setScalar(THREE.MathUtils.lerp(orbitalNodesRef.current.scale.x, 1 + momentum * 0.055, 0.1));
    }
  });

  return (
    <>
      <color attach="background" args={["#000000"]} />

      {/* Studio softbox environment producing seamless liquid titanium highlights */}
      <Environment resolution={512} frames={1}>
        <Lightformer
          form="rect"
          intensity={3.4}
          position={[6, 5, 4]}
          rotation={[0, -Math.PI / 4, -Math.PI / 6]}
          scale={[3.2, 16, 1]}
          color="#f4f7fb"
        />
        <Lightformer
          form="rect"
          intensity={2.6}
          position={[-7, 3, -3]}
          rotation={[0, Math.PI / 3, Math.PI / 8]}
          scale={[4, 14, 1]}
          color="#cfd7e3"
        />
        <Lightformer
          form="ring"
          intensity={1.35}
          position={[0, 8, -2]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={13}
          color="#e4e9f2"
        />
        <Lightformer
          form="rect"
          intensity={1.0}
          position={[0, -6, 3]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[12, 5, 1]}
          color="#676e7d"
        />
      </Environment>

      {/* Primary physical lighting rig */}
      <directionalLight
        ref={keyLightRef}
        position={[5.5, 6.5, 4.5]}
        intensity={0}
        color="#eef2f8"
      />
      <directionalLight
        ref={rimLightRef}
        position={[-6, -1.5, -5]}
        intensity={0}
        color="#c3cddb"
      />
      <directionalLight
        ref={fillLightRef}
        position={[-2, 5, 6]}
        intensity={0}
        color="#8d96a6"
      />
      <pointLight
        ref={corePulseRef}
        position={[0, 0, 0.2]}
        intensity={0}
        distance={6.5}
        decay={2}
        color="#e8eef7"
      />

      {/* Signature Heavy Titanium Autonomous Astrolabe */}
      <group ref={rootRef} position={[isMobile ? 0 : 1.55, isMobile ? 1.32 : -0.06, 0]}>
        <group ref={outerRingRef}>
          <mesh geometry={geometries.outerPrimary} material={materials.darkTitanium} />
          <mesh
            geometry={geometries.outerFlangeA}
            material={materials.obsidianAnodized}
            rotation={[0, 0, 0.3]}
          />
          <mesh
            geometry={geometries.outerFlangeB}
            material={materials.obsidianAnodized}
            rotation={[0, 0, Math.PI + 0.3]}
          />

          {[0, Math.PI / 2, Math.PI, Math.PI * 1.5].map((angle, idx) => (
            <group
              key={`hinge-${idx}`}
              position={[Math.cos(angle) * 2.29, Math.sin(angle) * 2.29, 0]}
              rotation={[0, 0, angle]}
            >
              <mesh material={materials.brushedSilver}>
                <boxGeometry args={[0.38, 0.16, 0.34]} />
              </mesh>
              <mesh position={[0, 0, 0.18]} material={materials.obsidianCore}>
                <cylinderGeometry args={[0.045, 0.045, 0.05, 24]} />
              </mesh>
            </group>
          ))}

          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i / 12) * Math.PI * 2 + 0.13;
            return (
              <mesh
                key={`pin-${i}`}
                position={[Math.cos(angle) * 2.29, Math.sin(angle) * 2.29, 0.135]}
                rotation={[Math.PI / 2, 0, 0]}
                material={materials.brushedSilver}
              >
                <cylinderGeometry args={[0.018, 0.018, 0.03, 14]} />
              </mesh>
            );
          })}
        </group>

        <group ref={midRingRef}>
          <mesh geometry={geometries.midRing} material={materials.obsidianAnodized} />
          {[0, Math.PI].map((angle, idx) => (
            <mesh
              key={`bridge-${idx}`}
              position={[Math.cos(angle) * 1.84, Math.sin(angle) * 1.84, 0]}
              rotation={[0, 0, angle]}
              material={materials.brushedSilver}
            >
              <boxGeometry args={[0.42, 0.09, 0.28]} />
            </mesh>
          ))}
          <mesh rotation={[0, 0, Math.PI / 2]} material={materials.brushedSilver}>
            <cylinderGeometry args={[0.016, 0.016, 3.68, 18]} />
          </mesh>
        </group>

        <group ref={innerRingRef}>
          <mesh geometry={geometries.innerRing} material={materials.brushedSilver} />
          <mesh
            geometry={geometries.glassArc}
            material={materials.smokedGlass}
            rotation={[Math.PI / 2.2, 0, 0]}
          />
          <mesh
            geometry={geometries.glassArc}
            material={materials.smokedGlass}
            rotation={[0, Math.PI / 2.2, 0]}
          />
        </group>

        <group ref={coreGroupRef}>
          <mesh
            ref={coreOuterRef}
            geometry={geometries.ico}
            material={materials.obsidianCore}
          >
            <lineSegments geometry={geometries.icoEdges} material={materials.edgeSilver} />
          </mesh>
          <mesh
            ref={coreInnerRef}
            geometry={geometries.oct}
            material={materials.darkTitanium}
          >
            <lineSegments geometry={geometries.octEdges} material={materials.edgeDim} />
          </mesh>
        </group>

        <group ref={orbitalNodesRef}>
          {orbitalData.map((node, i) => {
            const x = Math.cos(node.angle) * node.radius;
            const z = Math.sin(node.angle) * node.radius;
            const midR = node.radius / 2;
            return (
              <group key={`orbit-node-${i}`}>
                <mesh position={[x, 0, z]} material={materials.brushedSilver}>
                  <octahedronGeometry args={[node.size, 0]} />
                </mesh>
                <mesh
                  position={[Math.cos(node.angle) * midR, 0, Math.sin(node.angle) * midR]}
                  rotation={[0, -node.angle, Math.PI / 2]}
                  material={materials.obsidianAnodized}
                >
                  <cylinderGeometry args={[0.0045, 0.0045, node.radius, 8]} />
                </mesh>
              </group>
            );
          })}
        </group>
      </group>

      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#c8d0dc"
          size={isMobile ? 0.022 : 0.017}
          transparent
          opacity={0.32}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </>
  );
}
