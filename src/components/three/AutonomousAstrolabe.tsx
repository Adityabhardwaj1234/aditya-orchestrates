"use client";

import { useEffect, useMemo, useRef } from "react";
import { useFrame } from "@react-three/fiber";
import { Environment, Lightformer } from "@react-three/drei";
import * as THREE from "three";
import { createBrushedMetalMaps } from "./ProceduralTextures";

interface AutonomousAstrolabeProps {
  scrollProgressRef: React.MutableRefObject<number>;
  pointerRef: React.MutableRefObject<{ x: number; y: number }>;
  isMobile: boolean;
}

/**
 * Custom beveled rectangular ring geometry creating machined flat-chamfered
 * gimbal hoops rather than generic round donut tori.
 */
function createMachinedRingGeometry(
  innerR: number,
  outerR: number,
  depth: number,
  arc: number = Math.PI * 2,
  segments: number = 96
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
    bevelThickness: 0.022,
    bevelSize: 0.018,
    bevelSegments: 3,
    curveSegments: segments,
  });
  geom.translate(0, 0, -depth / 2);
  geom.computeVertexNormals();
  return geom;
}

export function AutonomousAstrolabe({
  scrollProgressRef,
  pointerRef,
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

  const maps = useMemo(() => createBrushedMetalMaps(), []);

  const geometries = useMemo(() => {
    const outerPrimary = createMachinedRingGeometry(2.16, 2.42, 0.22, Math.PI * 2, isMobile ? 64 : 112);
    const outerFlangeA = createMachinedRingGeometry(2.43, 2.52, 0.11, Math.PI * 0.72, isMobile ? 48 : 72);
    const outerFlangeB = createMachinedRingGeometry(2.43, 2.52, 0.11, Math.PI * 0.72, isMobile ? 48 : 72);

    const midRing = createMachinedRingGeometry(1.74, 1.94, 0.17, Math.PI * 2, isMobile ? 56 : 96);
    const innerRing = createMachinedRingGeometry(1.36, 1.48, 0.11, Math.PI * 2, isMobile ? 48 : 80);

    const glassArc = createMachinedRingGeometry(1.16, 1.24, 0.04, Math.PI * 2, isMobile ? 48 : 72);

    const ico = new THREE.IcosahedronGeometry(0.76, 0);
    const icoEdges = new THREE.EdgesGeometry(ico);
    const oct = new THREE.OctahedronGeometry(0.54, 0);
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
    const darkTitanium = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#1d2026"),
      metalness: 0.94,
      roughness: 0.28,
      bumpMap: maps.bumpMap,
      bumpScale: 0.014,
      roughnessMap: maps.roughnessMap,
    });

    const obsidianAnodized = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#0d0f13"),
      metalness: 0.9,
      roughness: 0.19,
      bumpMap: maps.bumpMap,
      bumpScale: 0.009,
    });

    const brushedSilver = new THREE.MeshStandardMaterial({
      color: new THREE.Color("#69707d"),
      metalness: 0.98,
      roughness: 0.22,
      bumpMap: maps.bumpMap,
      bumpScale: 0.008,
    });

    const smokedGlass = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#1a1f28"),
      metalness: 0.15,
      roughness: 0.08,
      transmission: isMobile ? 0 : 0.35,
      transparent: true,
      opacity: isMobile ? 0.55 : 0.72,
      thickness: 0.4,
      ior: 1.5,
      reflectivity: 0.9,
      clearcoat: 1,
      clearcoatRoughness: 0.06,
    });

    const obsidianCore = new THREE.MeshPhysicalMaterial({
      color: new THREE.Color("#090b0f"),
      metalness: 0.85,
      roughness: 0.08,
      clearcoat: 1,
      clearcoatRoughness: 0.04,
      reflectivity: 1,
    });

    const edgeSilver = new THREE.LineBasicMaterial({
      color: new THREE.Color("#cfd6e2"),
      transparent: true,
      opacity: 0.52,
    });

    const edgeDim = new THREE.LineBasicMaterial({
      color: new THREE.Color("#8f98a8"),
      transparent: true,
      opacity: 0.34,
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
    const count = isMobile ? 36 : 108;
    const arr = new Float32Array(count * 3);
    let seed = 4207;
    const rand = () => {
      seed = (seed * 48271) % 2147483647;
      return (seed - 1) / 2147483646;
    };
    for (let i = 0; i < count; i++) {
      const r = 3.1 + rand() * 3.6;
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
        size: i % 2 === 0 ? 0.065 : 0.048,
      })),
    []
  );

  // Clean GPU disposal on unmount
  useEffect(() => {
    return () => {
      maps.dispose();
      Object.values(geometries).forEach((g) => g.dispose());
      Object.values(materials).forEach((m) => m.dispose());
    };
  }, [maps, geometries, materials]);

  useFrame((_, rawDelta) => {
    const delta = Math.min(rawDelta, 0.05);
    elapsedRef.current += delta;
    const t = elapsedRef.current;

    // 0 -> 1.8s smooth exponential dark-reveal
    const reveal = 1 - Math.exp(-t * 1.45);
    const scroll = scrollProgressRef.current;
    const px = pointerRef.current.x;
    const py = pointerRef.current.y;

    // Ramp studio lighting naturally out of pure void
    if (keyLightRef.current) {
      keyLightRef.current.intensity = 3.4 * reveal * (1 - scroll * 0.55);
    }
    if (rimLightRef.current) {
      rimLightRef.current.intensity = 4.6 * reveal * (1 - scroll * 0.45);
    }
    if (fillLightRef.current) {
      fillLightRef.current.intensity = 0.85 * reveal * (1 - scroll * 0.5);
    }
    if (corePulseRef.current) {
      const breath = 0.85 + Math.sin(t * 0.9) * 0.15;
      corePulseRef.current.intensity = 2.6 * reveal * breath * (1 - scroll * 0.65);
    }

    // Root parallax + scroll orientation exit
    if (rootRef.current) {
      const baseScale = isMobile ? 0.56 : 1.0;
      const targetScale = baseScale * (0.94 + reveal * 0.06) * (1 - scroll * 0.18);
      rootRef.current.scale.setScalar(
        THREE.MathUtils.lerp(rootRef.current.scale.x, targetScale, 0.06)
      );

      const targetRotY = -0.32 + px * 0.24 + scroll * 0.95;
      const targetRotX = 0.26 + py * 0.16 + scroll * 0.42;
      rootRef.current.rotation.y = THREE.MathUtils.lerp(
        rootRef.current.rotation.y,
        targetRotY,
        0.045
      );
      rootRef.current.rotation.x = THREE.MathUtils.lerp(
        rootRef.current.rotation.x,
        targetRotX,
        0.045
      );

      const baseX = isMobile ? 0 : 1.55;
      const targetY = isMobile ? 1.25 - scroll * 0.4 : -0.08 - scroll * 0.8;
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

    // Counter-rotating gimbal rings (golden-ratio-offset periods)
    if (outerRingRef.current) {
      outerRingRef.current.rotation.z = t * 0.065 + (1 - reveal) * 0.28;
      outerRingRef.current.rotation.x = 0.58 + Math.sin(t * 0.14) * 0.08;
    }

    if (midRingRef.current) {
      midRingRef.current.rotation.y = -t * 0.115 - (1 - reveal) * 0.45;
      midRingRef.current.rotation.z = 0.92 + Math.cos(t * 0.18) * 0.07;
    }

    if (innerRingRef.current) {
      innerRingRef.current.rotation.x = t * 0.165;
      innerRingRef.current.rotation.y = 0.48 + t * 0.09;
    }

    if (coreGroupRef.current) {
      // Subtle counter-parallax on the core for layered physical depth
      coreGroupRef.current.position.x = THREE.MathUtils.lerp(
        coreGroupRef.current.position.x,
        -px * 0.08,
        0.06
      );
      coreGroupRef.current.position.y = THREE.MathUtils.lerp(
        coreGroupRef.current.position.y,
        -py * 0.06,
        0.06
      );
    }

    if (coreOuterRef.current) {
      coreOuterRef.current.rotation.y = t * 0.14;
      coreOuterRef.current.rotation.x = t * 0.08;
    }

    if (coreInnerRef.current) {
      coreInnerRef.current.rotation.y = -t * 0.24;
      coreInnerRef.current.rotation.z = t * 0.19;
    }

    if (orbitalNodesRef.current) {
      orbitalNodesRef.current.rotation.y = t * 0.09;
      orbitalNodesRef.current.rotation.x = 0.4 + Math.sin(t * 0.12) * 0.1;
    }
  });

  return (
    <>
      <color attach="background" args={["#000000"]} />

      {/* Studio reflection environment mimicking diagonal cinema softboxes */}
      <Environment resolution={256} frames={1}>
        <Lightformer
          form="rect"
          intensity={3.6}
          position={[6, 5, 4]}
          rotation={[0, -Math.PI / 4, -Math.PI / 6]}
          scale={[2.2, 14, 1]}
          color="#f4f7fb"
        />
        <Lightformer
          form="rect"
          intensity={2.4}
          position={[-7, 3, -3]}
          rotation={[0, Math.PI / 3, Math.PI / 8]}
          scale={[3, 12, 1]}
          color="#cfd7e3"
        />
        <Lightformer
          form="ring"
          intensity={1.1}
          position={[0, 8, -2]}
          rotation={[Math.PI / 2, 0, 0]}
          scale={12}
          color="#e2e7ef"
        />
        <Lightformer
          form="rect"
          intensity={0.9}
          position={[0, -6, 3]}
          rotation={[-Math.PI / 2, 0, 0]}
          scale={[10, 4, 1]}
          color="#5f6675"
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
        distance={6}
        decay={2}
        color="#e5ebf5"
      />

      {/* Signature Autonomous Intelligence Astrolabe */}
      <group ref={rootRef} position={[isMobile ? 0 : 1.55, isMobile ? 0.55 : -0.08, 0]}>
        {/* Outer gimbal ring + split machined flanges + hinge clamps */}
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

          {/* Articulated hinge collars & fasteners */}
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
                <cylinderGeometry args={[0.045, 0.045, 0.05, 16]} />
              </mesh>
            </group>
          ))}

          {/* Fine perimeter fasteners */}
          {Array.from({ length: 12 }).map((_, i) => {
            const angle = (i / 12) * Math.PI * 2 + 0.13;
            return (
              <mesh
                key={`pin-${i}`}
                position={[Math.cos(angle) * 2.29, Math.sin(angle) * 2.29, 0.125]}
                rotation={[Math.PI / 2, 0, 0]}
                material={materials.brushedSilver}
              >
                <cylinderGeometry args={[0.018, 0.018, 0.03, 8]} />
              </mesh>
            );
          })}
        </group>

        {/* Middle machined gimbal ring */}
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
          {/* Fine titanium axis pins connecting toward inner ring */}
          <mesh rotation={[0, 0, Math.PI / 2]} material={materials.brushedSilver}>
            <cylinderGeometry args={[0.016, 0.016, 3.68, 12]} />
          </mesh>
        </group>

        {/* Inner brushed silver calibration ring + smoked glass shroud */}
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

        {/* Nested faceted obsidian core */}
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

        {/* 6 orbiting precision nodes linked with thin structural struts */}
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
                  <cylinderGeometry args={[0.0045, 0.0045, node.radius, 6]} />
                </mesh>
              </group>
            );
          })}
        </group>
      </group>

      {/* Restrained ambient dust motes */}
      <points>
        <bufferGeometry>
          <bufferAttribute
            attach="attributes-position"
            args={[particlePositions, 3]}
          />
        </bufferGeometry>
        <pointsMaterial
          color="#c8d0dc"
          size={isMobile ? 0.024 : 0.018}
          transparent
          opacity={0.34}
          sizeAttenuation
          depthWrite={false}
        />
      </points>
    </>
  );
}
