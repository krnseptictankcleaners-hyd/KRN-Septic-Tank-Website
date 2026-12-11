import { Canvas, useFrame } from "@react-three/fiber";
import { useEffect, useMemo, useRef } from "react";
import * as THREE from "three";

import { VacuumTankerMesh } from "./VacuumTankerMesh";

interface CameraSpec {
  pos: [number, number, number];
  target: [number, number, number];
}

const STAGE_CAMERAS: readonly CameraSpec[] = [
  // Stage 01: Request Service — Elevated residential & underground 2-chamber tank overview
  { pos: [-5.1, 3.65, 10.6], target: [-6.7, -0.35, 0] },
  // Stage 02: Team Arrives — Wide driveway framing tanker reversing to manhole
  { pos: [-1.1, 3.1, 10.2], target: [-3.9, 0.35, 0] },
  // Stage 03: Waste Extraction — Close cutaway on manhole, suction hose, sludge & flow
  { pos: [-4.45, 1.35, 7.45], target: [-5.55, -0.75, 0] },
  // Stage 04: Waste Transportation — Sealed loaded transit highway tracking shot
  { pos: [15.4, 2.75, 8.85], target: [14.7, 0.85, 0] },
  // Stage 05: Treatment and Disposal — Authorized facility clarifier pad & unloading bay
  { pos: [28.1, 3.85, 11.1], target: [27.3, 0.75, 0] },
] as const;

const SUCTION_HOSE_POINTS: readonly [number, number, number][] = [
  [-3.43, 0.95, 0.0],
  [-4.25, 0.78, 0.05],
  [-5.35, 0.34, 0.06],
  [-6.12, 0.06, 0.02],
  [-6.32, -0.92, 0.0],
  [-6.48, -2.06, 0.0],
] as const;

const DISCHARGE_HOSE_POINTS: readonly [number, number, number][] = [
  [28.52, 0.95, 0.0],
  [28.25, 0.78, 0.06],
  [27.95, 0.56, 0.04],
  [27.68, 0.48, 0.0],
] as const;

const EXTRACTION_PARTICLE_COUNT = 24;
const DISCHARGE_PARTICLE_COUNT = 14;
const HIGHWAY_STRIPE_COUNT = 10;

// Module-level scratch vectors to prevent GC allocations inside useFrame
const _camTarget = new THREE.Vector3();
const _camPos = new THREE.Vector3();
const _curvePt = new THREE.Vector3();

function clampStage(step: number): number {
  if (step < 0) return 0;
  if (step >= STAGE_CAMERAS.length) return STAGE_CAMERAS.length - 1;
  return step;
}

function CutawayWorld({ activeStep }: { activeStep: number }) {
  const step = clampStage(activeStep);

  // Dynamic refs for animated physics
  const lookTargetRef = useRef(new THREE.Vector3(...STAGE_CAMERAS[0]!.target));
  const tankerGroupRef = useRef<THREE.Group>(null);
  const manholeLidRef = useRef<THREE.Mesh>(null);
  const beaconRing1Ref = useRef<THREE.Mesh>(null);
  const beaconRing2Ref = useRef<THREE.Mesh>(null);

  // Underground tank layers
  const chamber1WaterRef = useRef<THREE.Mesh>(null);
  const chamber2WaterRef = useRef<THREE.Mesh>(null);
  const chamber1SludgeRef = useRef<THREE.Mesh>(null);
  const chamber2SludgeRef = useRef<THREE.Mesh>(null);

  // Hose groups
  const suctionGroupRef = useRef<THREE.Group>(null);
  const extractionSwirlRef = useRef<THREE.Mesh>(null);
  const extractionParticlesRef = useRef<Array<THREE.Mesh | null>>([]);
  const dischargeGroupRef = useRef<THREE.Group>(null);
  const dischargeParticlesRef = useRef<Array<THREE.Mesh | null>>([]);

  // Transit highway & facility clarifier animations
  const stripeRefs = useRef<Array<THREE.Mesh | null>>([]);
  const clarifierRipple1Ref = useRef<THREE.Mesh>(null);
  const clarifierRipple2Ref = useRef<THREE.Mesh>(null);
  const skimmerArmRef = useRef<THREE.Group>(null);

  // Smoothed stage variables
  const tankerXRef = useRef(4.8);
  const fillLevelRef = useRef(0.1);
  const fluidLevelRef = useRef(0.86);
  const sludgeLevelRef = useRef(0.42);
  const stage3TimerRef = useRef(0);
  const stage5TimerRef = useRef(0);

  // Pre-build hose curves & geometries once
  const { suctionCurve, suctionGeo, dischargeCurve, dischargeGeo } = useMemo(() => {
    const sCurve = new THREE.CatmullRomCurve3(
      SUCTION_HOSE_POINTS.map((p) => new THREE.Vector3(p[0], p[1], p[2])),
    );
    const sGeo = new THREE.TubeGeometry(sCurve, 44, 0.085, 14, false);

    const dCurve = new THREE.CatmullRomCurve3(
      DISCHARGE_HOSE_POINTS.map((p) => new THREE.Vector3(p[0], p[1], p[2])),
    );
    const dGeo = new THREE.TubeGeometry(dCurve, 24, 0.082, 12, false);

    return {
      suctionCurve: sCurve,
      suctionGeo: sGeo,
      dischargeCurve: dCurve,
      dischargeGeo: dGeo,
    };
  }, []);

  useEffect(() => {
    return () => {
      suctionGeo.dispose();
      dischargeGeo.dispose();
    };
  }, [suctionGeo, dischargeGeo]);

  // Reset cycle timers smoothly when entering stage 3 or 5
  useEffect(() => {
    if (step === 2) {
      stage3TimerRef.current = 0;
    } else if (step === 4) {
      stage5TimerRef.current = 0;
    }
  }, [step]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;
    const camSpec = STAGE_CAMERAS[step]!;
    const isNarrowViewport = state.size.width > 0 && state.size.width < 540;
    const zPad = isNarrowViewport ? 2.6 : 0;

    // 1. Camera choreography
    _camPos.set(
      camSpec.pos[0] + Math.sin(t * 0.45) * 0.08,
      camSpec.pos[1] + Math.cos(t * 0.35) * 0.05,
      camSpec.pos[2] + zPad,
    );
    _camTarget.set(camSpec.target[0], camSpec.target[1], camSpec.target[2]);

    const camAlpha = 1 - Math.exp(-dt * 4.2);
    state.camera.position.lerp(_camPos, camAlpha);
    lookTargetRef.current.lerp(_camTarget, camAlpha);
    state.camera.lookAt(lookTargetRef.current);

    // 2. Stage-specific tanker positioning, tank fluid levels, and hose visibility
    let desiredTankerX = 4.6;
    let desiredFill = 0.08;
    let desiredFluid = 0.86;
    let desiredSludge = 0.42;

    if (step === 0) {
      desiredTankerX = 4.6;
      desiredFill = 0.08;
      desiredFluid = 0.86;
      desiredSludge = 0.42;
    } else if (step === 1) {
      desiredTankerX = -1.15;
      desiredFill = 0.08;
      desiredFluid = 0.86;
      desiredSludge = 0.42;
    } else if (step === 2) {
      desiredTankerX = -1.15;
      stage3TimerRef.current += dt;
      // Progressive cyclic draw-down over 7.5s so fluid & sludge visibly drop during suction
      const cycle = (stage3TimerRef.current % 7.5) / 7.5;
      const drawProgress = cycle < 0.78 ? cycle / 0.78 : 1 - (cycle - 0.78) / 0.22;
      const easedDraw = drawProgress * drawProgress * (3 - 2 * drawProgress);

      desiredFluid = THREE.MathUtils.lerp(0.86, 0.16, easedDraw);
      desiredSludge = THREE.MathUtils.lerp(0.42, 0.09, easedDraw);
      desiredFill = THREE.MathUtils.lerp(0.12, 0.92, easedDraw);
    } else if (step === 3) {
      desiredTankerX = 14.7;
      desiredFill = 0.92;
      desiredFluid = 0.16;
      desiredSludge = 0.09;
    } else {
      desiredTankerX = 30.8;
      stage5TimerRef.current += dt;
      const unloadCycle = (stage5TimerRef.current % 6.5) / 6.5;
      const unloadProgress = unloadCycle < 0.8 ? unloadCycle / 0.8 : 1 - (unloadCycle - 0.8) / 0.2;
      desiredFill = THREE.MathUtils.lerp(0.92, 0.07, unloadProgress);
      desiredFluid = 0.16;
      desiredSludge = 0.09;
    }

    const posAlpha = 1 - Math.exp(-dt * (step === 1 ? 2.1 : 4.5));
    tankerXRef.current = THREE.MathUtils.lerp(tankerXRef.current, desiredTankerX, posAlpha);
    fillLevelRef.current = THREE.MathUtils.lerp(
      fillLevelRef.current,
      desiredFill,
      1 - Math.exp(-dt * 4),
    );
    fluidLevelRef.current = THREE.MathUtils.lerp(
      fluidLevelRef.current,
      desiredFluid,
      1 - Math.exp(-dt * 4),
    );
    sludgeLevelRef.current = THREE.MathUtils.lerp(
      sludgeLevelRef.current,
      desiredSludge,
      1 - Math.exp(-dt * 4),
    );

    if (tankerGroupRef.current) {
      tankerGroupRef.current.position.x = tankerXRef.current;
    }

    // 3. Manhole cover opens in Stage 02 & 03
    if (manholeLidRef.current) {
      const isOpen = step === 1 || step === 2;
      manholeLidRef.current.position.z = THREE.MathUtils.lerp(
        manholeLidRef.current.position.z,
        isOpen ? -0.92 : 0,
        1 - Math.exp(-dt * 5),
      );
      manholeLidRef.current.position.y = THREE.MathUtils.lerp(
        manholeLidRef.current.position.y,
        isOpen ? 0.11 : 0.07,
        1 - Math.exp(-dt * 5),
      );
    }

    // 4. Request Beacon pulse in Stage 01
    if (beaconRing1Ref.current && beaconRing2Ref.current) {
      const showBeacon = step === 0;
      beaconRing1Ref.current.visible = showBeacon;
      beaconRing2Ref.current.visible = showBeacon;
      if (showBeacon) {
        const p1 = (t * 0.55) % 1;
        const p2 = (t * 0.55 + 0.5) % 1;
        beaconRing1Ref.current.scale.setScalar(0.55 + p1 * 1.45);
        (beaconRing1Ref.current.material as THREE.MeshBasicMaterial).opacity = (1 - p1) * 0.65;
        beaconRing2Ref.current.scale.setScalar(0.55 + p2 * 1.45);
        (beaconRing2Ref.current.material as THREE.MeshBasicMaterial).opacity = (1 - p2) * 0.65;
      }
    }

    // 5. Septic tank liquid & sludge height scaling (tank interior spans y = -2.28 to -0.34, height ~1.94)
    const fluidH = fluidLevelRef.current * 1.82;
    const sludgeH = sludgeLevelRef.current * 0.85;
    if (chamber1WaterRef.current && chamber2WaterRef.current) {
      chamber1WaterRef.current.scale.y = Math.max(0.05, fluidLevelRef.current);
      chamber1WaterRef.current.position.y = -2.28 + fluidH * 0.5;
      chamber2WaterRef.current.scale.y = Math.max(0.05, fluidLevelRef.current * 0.94);
      chamber2WaterRef.current.position.y = -2.28 + fluidH * 0.94 * 0.5;
    }
    if (chamber1SludgeRef.current && chamber2SludgeRef.current) {
      chamber1SludgeRef.current.scale.y = Math.max(0.06, sludgeLevelRef.current);
      chamber1SludgeRef.current.position.y = -2.28 + sludgeH * 0.5;
      chamber2SludgeRef.current.scale.y = Math.max(0.05, sludgeLevelRef.current * 0.72);
      chamber2SludgeRef.current.position.y = -2.28 + sludgeH * 0.72 * 0.5;
    }

    // 6. Stage 03 Suction Hose & Upward Flow Animation
    if (suctionGroupRef.current) {
      const isExtracting = step === 2;
      suctionGroupRef.current.visible = isExtracting;
      if (isExtracting) {
        if (extractionSwirlRef.current) {
          extractionSwirlRef.current.rotation.y = t * 4.5;
          const s = 0.9 + Math.sin(t * 6) * 0.14;
          extractionSwirlRef.current.scale.set(s, 1, s);
        }
        for (let i = 0; i < EXTRACTION_PARTICLE_COUNT; i++) {
          const mesh = extractionParticlesRef.current[i];
          if (!mesh) continue;
          // Flow goes UP from t_curve=1 (tank floor) -> t_curve=0 (tanker rear coupling)
          const flowU = 1 - ((t * 0.58 + i / EXTRACTION_PARTICLE_COUNT) % 1);
          suctionCurve.getPointAt(flowU, _curvePt);
          mesh.position.copy(_curvePt);
          const pulseScale = 0.85 + Math.sin(t * 9 + i) * 0.25;
          mesh.scale.setScalar(pulseScale);
        }
      }
    }

    // 7. Stage 04 Highway Lane Stripes Motion
    if (step === 3) {
      for (let i = 0; i < HIGHWAY_STRIPE_COUNT; i++) {
        const stripe = stripeRefs.current[i];
        if (!stripe) continue;
        // Move stripes -X continuously beneath forward-driving tanker
        const span = 18;
        const offset = (((i * (span / HIGHWAY_STRIPE_COUNT) - t * 4.8) % span) + span) % span;
        stripe.position.x = 6.2 + offset;
      }
    }

    // 8. Stage 05 Discharge Hose, Flow Slugs & Clarifier Ripples
    if (dischargeGroupRef.current) {
      const isDischarging = step === 4;
      dischargeGroupRef.current.visible = isDischarging;
      if (isDischarging) {
        for (let i = 0; i < DISCHARGE_PARTICLE_COUNT; i++) {
          const mesh = dischargeParticlesRef.current[i];
          if (!mesh) continue;
          const flowU = (t * 0.72 + i / DISCHARGE_PARTICLE_COUNT) % 1;
          dischargeCurve.getPointAt(flowU, _curvePt);
          mesh.position.copy(_curvePt);
        }
      }
    }

    if (skimmerArmRef.current) {
      skimmerArmRef.current.rotation.y = t * 0.45;
    }
    if (clarifierRipple1Ref.current && clarifierRipple2Ref.current) {
      const r1 = (t * 0.4) % 1;
      const r2 = (t * 0.4 + 0.5) % 1;
      clarifierRipple1Ref.current.scale.setScalar(0.35 + r1 * 0.9);
      (clarifierRipple1Ref.current.material as THREE.MeshBasicMaterial).opacity = (1 - r1) * 0.45;
      clarifierRipple2Ref.current.scale.setScalar(0.35 + r2 * 0.9);
      (clarifierRipple2Ref.current.material as THREE.MeshBasicMaterial).opacity = (1 - r2) * 0.45;
    }
  });

  const tankerLightsOn = step >= 1;
  const tankerDriving = step === 1 || step === 3;
  const tankerPumping = step === 2 || step === 4;
  const valveState =
    step === 2 ? "extracting" : step === 3 ? "sealed" : step === 4 ? "discharging" : "closed";
  const staticFillForStage = step === 3 ? 0.92 : step === 4 ? 0.45 : step === 2 ? 0.65 : 0.08;

  return (
    <>
      <color attach="background" args={["#07101f"]} />
      <fog attach="fog" args={["#07101f", 21, 46]} />

      {/* Calibrated Studio + Site Industrial Lighting */}
      <ambientLight intensity={0.48} color="#c7d6ed" />
      <hemisphereLight args={["#93c5fd", "#0f172a", 0.55]} />
      <directionalLight
        position={[4, 14, 10]}
        intensity={1.7}
        color="#fff8ea"
        castShadow
        shadow-mapSize={[1024, 1024]}
      />
      <directionalLight position={[-10, 6, 8]} intensity={0.6} color="#bae6fd" />
      {/* Dedicated warm light illuminating the underground septic tank cutaway */}
      <pointLight
        position={[-5.9, -0.7, 2.8]}
        intensity={step === 2 ? 3.2 : 1.6}
        color="#fef3c7"
        distance={9}
      />
      {/* Subtle cool rim light at treatment facility */}
      <pointLight position={[26.2, 4.2, 4.5]} intensity={1.8} color="#e0f2fe" distance={14} />

      {/* ============================================================
          ZONE A: RESIDENTIAL PROPERTY & UNDERGROUND CUTAWAY (Stages 01–03)
          ============================================================ */}
      <group position={[0, 0, 0]}>
        {/* Residential Driveway Slab & Lawn */}
        <mesh position={[-1.4, -0.04, 0]} receiveShadow>
          <boxGeometry args={[12.8, 0.08, 5.2]} />
          <meshStandardMaterial color="#1b2434" roughness={0.86} metalness={0.08} />
        </mesh>
        {/* Crisp driveway apron around inspection pad */}
        <mesh position={[-6.2, 0.005, 0]} receiveShadow>
          <boxGeometry args={[2.2, 0.02, 2.2]} />
          <meshStandardMaterial color="#334155" roughness={0.85} />
        </mesh>
        {/* Landscaped lawn strip beside house */}
        <mesh position={[-10.2, 0.02, 0.5]} receiveShadow>
          <boxGeometry args={[5.2, 0.08, 4.4]} />
          <meshStandardMaterial color="#18362a" roughness={0.92} />
        </mesh>

        {/* Modern Residential Home Architecture (x: -10.4) */}
        <group position={[-10.4, 0, -1.2]}>
          {/* Plinth */}
          <mesh position={[0, 0.14, 0]} castShadow receiveShadow>
            <boxGeometry args={[4.1, 0.28, 3.1]} />
            <meshStandardMaterial color="#475569" roughness={0.8} />
          </mesh>
          {/* Main Stucco Volume */}
          <mesh position={[0, 1.38, 0]} castShadow receiveShadow>
            <boxGeometry args={[3.7, 2.2, 2.7]} />
            <meshStandardMaterial color="#e2e8f0" roughness={0.62} />
          </mesh>
          {/* Accent Dark Architectural Wing */}
          <mesh position={[-1.1, 1.15, 0.4]} castShadow>
            <boxGeometry args={[1.65, 1.75, 2.15]} />
            <meshStandardMaterial color="#334155" roughness={0.55} />
          </mesh>
          {/* Cantilevered Overhang Roof */}
          <mesh position={[0.1, 2.58, 0.1]} castShadow>
            <boxGeometry args={[4.2, 0.18, 3.25]} />
            <meshStandardMaterial color="#0f172a" roughness={0.45} metalness={0.3} />
          </mesh>
          {/* Warm Lit Architectural Windows */}
          {[
            [0.65, 1.45, 1.36],
            [-0.95, 1.45, 1.49],
          ].map(([wx, wy, wz], idx) => (
            <mesh key={idx} position={[wx!, wy!, wz!]}>
              <boxGeometry args={[1.05, 0.85, 0.04]} />
              <meshStandardMaterial
                color="#fef08a"
                emissive="#f59e0b"
                emissiveIntensity={0.7}
                roughness={0.2}
              />
            </mesh>
          ))}
        </group>

        {/* Circular Concrete Inspection Manhole Rim (centered at x: -6.2, z: 0) */}
        <mesh position={[-6.2, 0.04, 0]} receiveShadow>
          <cylinderGeometry args={[0.56, 0.62, 0.08, 28]} />
          <meshStandardMaterial color="#64748b" roughness={0.75} />
        </mesh>
        {/* Manhole Dark Opening Shaft */}
        <mesh position={[-6.2, 0.045, 0]}>
          <cylinderGeometry args={[0.42, 0.42, 0.09, 24]} />
          <meshStandardMaterial color="#070b12" roughness={0.95} />
        </mesh>
        {/* Sliding Cast-Iron Inspection Lid */}
        <mesh ref={manholeLidRef} position={[-6.2, 0.07, 0]} castShadow>
          <cylinderGeometry args={[0.44, 0.44, 0.05, 24]} />
          <meshStandardMaterial color="#334155" roughness={0.55} metalness={0.6} />
        </mesh>

        {/* Stage 01 Service Request Telemetry Beacon */}
        <mesh ref={beaconRing1Ref} position={[-6.2, 0.1, 0]} rotation={[-Math.PI * 0.5, 0, 0]}>
          <ringGeometry args={[0.58, 0.68, 36]} />
          <meshBasicMaterial color="#a3e635" transparent opacity={0.6} />
        </mesh>
        <mesh ref={beaconRing2Ref} position={[-6.2, 0.1, 0]} rotation={[-Math.PI * 0.5, 0, 0]}>
          <ringGeometry args={[0.58, 0.68, 36]} />
          <meshBasicMaterial color="#a3e635" transparent opacity={0.4} />
        </mesh>

        {/* Safety Cones deployed when Team Arrives / Extracts (Stages 02 & 03) */}
        {(step === 1 || step === 2) &&
          [
            [-7.25, 0.18, 0.95],
            [-5.05, 0.18, 0.95],
            [-7.25, 0.18, -0.85],
          ].map(([cx, cy, cz], idx) => (
            <group key={idx} position={[cx!, cy!, cz!]}>
              <mesh castShadow>
                <coneGeometry args={[0.14, 0.36, 14]} />
                <meshStandardMaterial color="#ea580c" roughness={0.45} />
              </mesh>
              <mesh position={[0, -0.17, 0]}>
                <boxGeometry args={[0.3, 0.04, 0.3]} />
                <meshStandardMaterial color="#1e293b" />
              </mesh>
            </group>
          ))}

        {/* UNDERGROUND ARCHITECTURAL CUTAWAY BLOCK (y < 0) */}
        <group position={[0, 0, 0]}>
          {/* Stratified Soil Backdrop behind & flanking the tank */}
          {/* Topsoil cutaway stratum */}
          <mesh position={[-5.9, -0.55, -1.1]} receiveShadow>
            <boxGeometry args={[9.2, 1.0, 1.2]} />
            <meshStandardMaterial color="#2a211b" roughness={0.95} />
          </mesh>
          {/* Subsoil cutaway stratum */}
          <mesh position={[-5.9, -1.85, -1.1]} receiveShadow>
            <boxGeometry args={[9.2, 1.65, 1.2]} />
            <meshStandardMaterial color="#382920" roughness={0.95} />
          </mesh>
          {/* Left & Right Cutaway Soil Cross-Section Caps */}
          <mesh position={[-9.15, -1.35, -0.1]}>
            <boxGeometry args={[2.7, 2.6, 2.3]} />
            <meshStandardMaterial color="#2c221c" roughness={0.95} />
          </mesh>
          <mesh position={[-2.95, -1.35, -0.1]}>
            <boxGeometry args={[2.5, 2.6, 2.3]} />
            <meshStandardMaterial color="#2c221c" roughness={0.95} />
          </mesh>
          {/* Soil Bed Below Tank */}
          <mesh position={[-5.9, -2.62, -0.1]}>
            <boxGeometry args={[9.2, 0.25, 2.4]} />
            <meshStandardMaterial color="#1f1713" roughness={0.98} />
          </mesh>

          {/* PVC Inlet Sewer Pipe from House Foundation into Chamber 1 */}
          <mesh position={[-8.15, -0.68, 0]} rotation={[0, 0, Math.PI * 0.5]}>
            <cylinderGeometry args={[0.11, 0.11, 2.1, 14]} />
            <meshStandardMaterial color="#94a3b8" roughness={0.45} />
          </mesh>
          {/* Outlet Overflow Pipe from Chamber 2 */}
          <mesh position={[-3.75, -0.82, 0]} rotation={[0, 0, Math.PI * 0.5]}>
            <cylinderGeometry args={[0.1, 0.1, 1.3, 14]} />
            <meshStandardMaterial color="#64748b" roughness={0.5} />
          </mesh>

          {/* 2-CHAMBER REINFORCED CONCRETE SEPTIC TANK CUTAWAY (Open front facing +Z) */}
          <group position={[-5.9, -1.32, 0]}>
            {/* Back Concrete Wall */}
            <mesh position={[0, 0, -0.78]}>
              <boxGeometry args={[3.45, 2.25, 0.18]} />
              <meshStandardMaterial color="#475569" roughness={0.85} />
            </mesh>
            {/* Left & Right Concrete Walls */}
            <mesh position={[-1.63, 0, 0.05]}>
              <boxGeometry args={[0.19, 2.25, 1.65]} />
              <meshStandardMaterial color="#64748b" roughness={0.82} />
            </mesh>
            <mesh position={[1.63, 0, 0.05]}>
              <boxGeometry args={[0.19, 2.25, 1.65]} />
              <meshStandardMaterial color="#64748b" roughness={0.82} />
            </mesh>
            {/* Concrete Floor Slab */}
            <mesh position={[0, -1.06, 0.05]}>
              <boxGeometry args={[3.45, 0.16, 1.65]} />
              <meshStandardMaterial color="#475569" roughness={0.85} />
            </mesh>
            {/* Split Concrete Top Deck leaving Manhole Shaft at x = -0.3 (world -6.2) */}
            <mesh position={[-1.12, 1.06, 0.05]}>
              <boxGeometry args={[1.2, 0.16, 1.65]} />
              <meshStandardMaterial color="#64748b" roughness={0.82} />
            </mesh>
            <mesh position={[0.92, 1.06, 0.05]}>
              <boxGeometry args={[1.6, 0.16, 1.65]} />
              <meshStandardMaterial color="#64748b" roughness={0.82} />
            </mesh>

            {/* Central Concrete Baffle Wall (leaves transfer gap above & below middle) */}
            <mesh position={[0.05, 0.28, 0.02]}>
              <boxGeometry args={[0.14, 1.25, 1.5]} />
              <meshStandardMaterial color="#64748b" roughness={0.82} />
            </mesh>
            <mesh position={[0.05, -0.74, 0.02]}>
              <boxGeometry args={[0.14, 0.5, 1.5]} />
              <meshStandardMaterial color="#64748b" roughness={0.82} />
            </mesh>

            {/* Chamber 1 & 2 Wastewater Effluent Volume (world floor at y = -2.28) */}
            <mesh ref={chamber1WaterRef} position={[-0.78, -0.1, 0.04]}>
              <boxGeometry args={[1.48, 1.82, 1.44]} />
              <meshStandardMaterial color="#556b2f" transparent opacity={0.56} roughness={0.22} />
            </mesh>
            <mesh ref={chamber2WaterRef} position={[0.84, -0.15, 0.04]}>
              <boxGeometry args={[1.4, 1.72, 1.44]} />
              <meshStandardMaterial color="#4d6b53" transparent opacity={0.48} roughness={0.22} />
            </mesh>

            {/* Dense Settled Sludge Blanket at Chamber Floors */}
            <mesh ref={chamber1SludgeRef} position={[-0.78, -0.78, 0.05]}>
              <boxGeometry args={[1.48, 0.85, 1.44]} />
              <meshStandardMaterial color="#3d2918" roughness={0.92} />
            </mesh>
            <mesh ref={chamber2SludgeRef} position={[0.84, -0.82, 0.05]}>
              <boxGeometry args={[1.4, 0.62, 1.44]} />
              <meshStandardMaterial color="#382719" roughness={0.92} />
            </mesh>

            {/* Glass Cutaway Viewing Edge Highlight */}
            <mesh position={[0, 0, 0.86]}>
              <boxGeometry args={[3.42, 2.22, 0.02]} />
              <meshStandardMaterial color="#94a3b8" transparent opacity={0.1} roughness={0.1} />
            </mesh>
          </group>
        </group>

        {/* STAGE 03 RIBBED SUCTION HOSE & MOVING WASTEWATER/SLUDGE PULSES */}
        <group ref={suctionGroupRef} visible={false}>
          <mesh geometry={suctionGeo} castShadow>
            <meshStandardMaterial color="#2f6f3e" roughness={0.55} metalness={0.12} />
          </mesh>
          {/* Submerged Suction Nozzle Collar & Intake Vortex */}
          <mesh position={[-6.48, -2.06, 0]}>
            <cylinderGeometry args={[0.12, 0.14, 0.22, 16]} />
            <meshStandardMaterial color="#94a3b8" roughness={0.3} metalness={0.8} />
          </mesh>
          <mesh
            ref={extractionSwirlRef}
            position={[-6.48, -2.14, 0]}
            rotation={[-Math.PI * 0.5, 0, 0]}
          >
            <ringGeometry args={[0.14, 0.34, 24]} />
            <meshBasicMaterial color="#a3e635" transparent opacity={0.55} side={THREE.DoubleSide} />
          </mesh>

          {/* Animated Sludge & Liquid Slugs flowing UP through the hose */}
          {Array.from({ length: EXTRACTION_PARTICLE_COUNT }).map((_, i) => (
            <mesh
              key={i}
              ref={(el) => {
                extractionParticlesRef.current[i] = el;
              }}
            >
              <sphereGeometry args={[0.098, 12, 12]} />
              <meshStandardMaterial
                color={i % 2 === 0 ? "#a3e635" : "#d97706"}
                emissive={i % 2 === 0 ? "#84cc16" : "#b45309"}
                emissiveIntensity={1.15}
              />
            </mesh>
          ))}
        </group>
      </group>

      {/* ============================================================
          ZONE B: HIGHWAY TRANSIT CORRIDOR (Stage 04)
          ============================================================ */}
      <group position={[0, 0, 0]}>
        {/* Asphalt Deck */}
        <mesh position={[15.0, -0.04, 0]} receiveShadow>
          <boxGeometry args={[20.0, 0.08, 4.6]} />
          <meshStandardMaterial color="#111827" roughness={0.85} />
        </mesh>
        {/* Curbs & Safety Barriers */}
        <mesh position={[15.0, 0.08, -2.2]}>
          <boxGeometry args={[20.0, 0.2, 0.25]} />
          <meshStandardMaterial color="#334155" roughness={0.7} />
        </mesh>
        <mesh position={[15.0, 0.06, 2.2]}>
          <boxGeometry args={[20.0, 0.14, 0.22]} />
          <meshStandardMaterial color="#334155" roughness={0.7} />
        </mesh>

        {/* Scrolling Center Highway Lane Markings */}
        {Array.from({ length: HIGHWAY_STRIPE_COUNT }).map((_, i) => (
          <mesh
            key={i}
            ref={(el) => {
              stripeRefs.current[i] = el;
            }}
            position={[6.2 + i * 1.8, 0.01, 0]}
          >
            <boxGeometry args={[0.85, 0.02, 0.12]} />
            <meshStandardMaterial color="#eab308" emissive="#ca8a04" emissiveIntensity={0.35} />
          </mesh>
        ))}

        {/* Highway Overhead Directional Pylons */}
        {[11.0, 18.8].map((px) => (
          <group key={px} position={[px, 0, -2.3]}>
            <mesh position={[0, 1.5, 0]}>
              <cylinderGeometry args={[0.05, 0.06, 3.0, 10]} />
              <meshStandardMaterial color="#475569" metalness={0.7} roughness={0.4} />
            </mesh>
            <mesh position={[0, 2.9, 0.55]}>
              <boxGeometry args={[0.14, 0.08, 1.2]} />
              <meshStandardMaterial color="#64748b" metalness={0.7} />
            </mesh>
            <mesh position={[0, 2.84, 1.05]}>
              <boxGeometry args={[0.16, 0.04, 0.25]} />
              <meshStandardMaterial color="#fef9c3" emissive="#fef08a" emissiveIntensity={1.6} />
            </mesh>
          </group>
        ))}
      </group>

      {/* ============================================================
          ZONE C: AUTHORIZED TREATMENT & CLARIFICATION FACILITY (Stage 05)
          ============================================================ */}
      <group position={[0, 0, 0]}>
        {/* Industrial Concrete Pad */}
        <mesh position={[28.4, -0.04, 0]} receiveShadow>
          <boxGeometry args={[13.6, 0.08, 5.8]} />
          <meshStandardMaterial color="#1f293b" roughness={0.82} />
        </mesh>

        {/* Secondary Clarifier Circular Treatment Basin (x: 24.1, z: 0.1) */}
        <group position={[24.1, 0, 0.1]}>
          <mesh position={[0, 0.58, 0]} castShadow receiveShadow>
            <cylinderGeometry args={[1.65, 1.72, 1.15, 36]} />
            <meshStandardMaterial color="#475569" roughness={0.72} />
          </mesh>
          {/* Clarified Water Basin Interior */}
          <mesh position={[0, 1.02, 0]}>
            <cylinderGeometry args={[1.48, 1.48, 0.26, 32]} />
            <meshStandardMaterial
              color="#0ea5e9"
              roughness={0.18}
              metalness={0.12}
              opacity={0.84}
              transparent
            />
          </mesh>
          {/* Expanding Clarification Ripples */}
          <mesh ref={clarifierRipple1Ref} position={[0, 1.16, 0]} rotation={[-Math.PI * 0.5, 0, 0]}>
            <ringGeometry args={[0.8, 0.88, 32]} />
            <meshBasicMaterial color="#7dd3fc" transparent opacity={0.4} />
          </mesh>
          <mesh ref={clarifierRipple2Ref} position={[0, 1.16, 0]} rotation={[-Math.PI * 0.5, 0, 0]}>
            <ringGeometry args={[0.8, 0.88, 32]} />
            <meshBasicMaterial color="#a3e635" transparent opacity={0.35} />
          </mesh>
          {/* Rotating Rotating Skimmer Bridge */}
          <group ref={skimmerArmRef} position={[0, 1.24, 0]}>
            <mesh>
              <boxGeometry args={[3.15, 0.1, 0.24]} />
              <meshStandardMaterial color="#cbd5e1" metalness={0.7} roughness={0.35} />
            </mesh>
          </group>
        </group>

        {/* Primary Intake & Grit Digester Silo (x: 26.8, z: -0.7) */}
        <group position={[26.8, 0, -0.7]}>
          <mesh position={[0, 1.15, 0]} castShadow>
            <cylinderGeometry args={[0.78, 0.84, 2.3, 28]} />
            <meshStandardMaterial color="#334155" roughness={0.52} metalness={0.45} />
          </mesh>
          <mesh position={[0, 2.32, 0]}>
            <cylinderGeometry args={[0.82, 0.82, 0.12, 28]} />
            <meshStandardMaterial color="#64748b" roughness={0.4} metalness={0.6} />
          </mesh>
          {/* Overhead Steel Transfer Pipe from Digester to Clarifier */}
          <mesh position={[-1.35, 1.68, 0.4]} rotation={[0, 0.28, Math.PI * 0.5]}>
            <cylinderGeometry args={[0.1, 0.1, 2.75, 14]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.78} roughness={0.28} />
          </mesh>
        </group>

        {/* Facility Reception Unloading Station & Intake Coupler (x: 27.68, z: 0) */}
        <group position={[27.58, 0, 0]}>
          <mesh position={[0, 0.45, 0]} castShadow>
            <boxGeometry args={[0.68, 0.9, 0.72]} />
            <meshStandardMaterial color="#334155" roughness={0.5} metalness={0.55} />
          </mesh>
          {/* Active reception light */}
          <mesh position={[0, 0.96, 0]}>
            <cylinderGeometry args={[0.1, 0.1, 0.12, 16]} />
            <meshStandardMaterial color="#38bdf8" emissive="#38bdf8" emissiveIntensity={1.25} />
          </mesh>
          {/* Intake pipe feeding Primary Digester */}
          <mesh position={[-0.4, 0.55, -0.35]} rotation={[0, -0.7, Math.PI * 0.5]}>
            <cylinderGeometry args={[0.1, 0.1, 1.1, 14]} />
            <meshStandardMaterial color="#94a3b8" metalness={0.75} roughness={0.3} />
          </mesh>
        </group>

        {/* STAGE 05 FACILITY DISCHARGE HOSE & FLOW PARTICLES */}
        <group ref={dischargeGroupRef} visible={false}>
          <mesh geometry={dischargeGeo} castShadow>
            <meshStandardMaterial color="#1e40af" roughness={0.45} metalness={0.2} />
          </mesh>
          {Array.from({ length: DISCHARGE_PARTICLE_COUNT }).map((_, i) => (
            <mesh
              key={i}
              ref={(el) => {
                dischargeParticlesRef.current[i] = el;
              }}
            >
              <sphereGeometry args={[0.095, 10, 10]} />
              <meshStandardMaterial color="#38bdf8" emissive="#0ea5e9" emissiveIntensity={1.2} />
            </mesh>
          ))}
        </group>
      </group>

      {/* ============================================================
          MOBILE KRN VACUUM TANKER UNIT (Animated across stages)
          ============================================================ */}
      <group ref={tankerGroupRef} position={[4.6, 0, 0]}>
        <VacuumTankerMesh
          rotationY={0}
          fillLevel={staticFillForStage}
          isDriving={tankerDriving}
          isPumping={tankerPumping}
          lightsOn={tankerLightsOn}
          valveState={valveState}
        />
      </group>
    </>
  );
}

export default function SepticCutawayScene({ activeStep }: { activeStep: number }) {
  return (
    <Canvas
      shadows
      dpr={[1, 2]}
      camera={{ fov: 36, position: [-5.1, 3.65, 10.6], near: 0.1, far: 85 }}
      gl={{
        antialias: true,
        powerPreference: "high-performance",
        preserveDrawingBuffer: true,
      }}
      style={{ width: "100%", height: "100%" }}
    >
      <CutawayWorld activeStep={activeStep} />
    </Canvas>
  );
}
