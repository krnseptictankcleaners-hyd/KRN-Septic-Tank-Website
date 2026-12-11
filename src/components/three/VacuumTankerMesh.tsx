import { useFrame } from "@react-three/fiber";
import { useRef } from "react";
import * as THREE from "three";

export interface VacuumTankerProps {
  /** World-space position of the truck origin (rear axle center on ground y=0). */
  position?: [number, number, number];
  /** Y-axis yaw rotation in radians (0 faces +X, Math.PI faces -X). */
  rotationY?: number;
  /** Fill ratio from 0 to 1 displayed on the tank's calibrated sight glass. */
  fillLevel?: number;
  /** Spins wheels continuously when driving. */
  isDriving?: boolean;
  /** Enables subtle vacuum pump chassis vibration & status light when pumping. */
  isPumping?: boolean;
  /** Illuminates amber warning beacons and LED headlights. */
  lightsOn?: boolean;
  /** Highlights rear camlock intake valve in sealed/active state. */
  valveState?: "closed" | "extracting" | "sealed" | "discharging";
}

const AXLE_X = [-1.45, -0.45, 1.55] as const;

export function VacuumTankerMesh({
  position = [0, 0, 0],
  rotationY = 0,
  fillLevel = 0.25,
  isDriving = false,
  isPumping = false,
  lightsOn = true,
  valveState = "closed",
}: VacuumTankerProps) {
  const rootRef = useRef<THREE.Group>(null);
  const beaconRef = useRef<THREE.Mesh>(null);
  const sightLiquidRef = useRef<THREE.Mesh>(null);
  const rearSightLiquidRef = useRef<THREE.Mesh>(null);
  const wheelRefs = useRef<Array<THREE.Group | null>>([]);
  const smoothedFill = useRef(fillLevel);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const t = state.clock.elapsedTime;

    smoothedFill.current = THREE.MathUtils.lerp(
      smoothedFill.current,
      THREE.MathUtils.clamp(fillLevel, 0.02, 0.96),
      1 - Math.exp(-dt * 4.2),
    );

    const fill = smoothedFill.current;
    if (sightLiquidRef.current) {
      sightLiquidRef.current.scale.y = fill;
      sightLiquidRef.current.position.y = -0.34 + fill * 0.68 * 0.5;
    }
    if (rearSightLiquidRef.current) {
      rearSightLiquidRef.current.scale.y = fill;
      rearSightLiquidRef.current.position.y = -0.26 + fill * 0.52 * 0.5;
    }

    if (rootRef.current) {
      const vibY = isPumping ? Math.sin(t * 28) * 0.006 : isDriving ? Math.sin(t * 14) * 0.008 : 0;
      rootRef.current.position.y = position[1] + vibY;
    }

    if (beaconRef.current) {
      const mat = beaconRef.current.material as THREE.MeshStandardMaterial;
      const pulse = lightsOn ? 0.8 + Math.sin(t * 7.5) * 0.65 : 0.15;
      mat.emissiveIntensity = Math.max(0.15, pulse);
    }

    if (isDriving) {
      for (const wheel of wheelRefs.current) {
        if (wheel) {
          wheel.rotation.z -= dt * 5.6;
        }
      }
    }
  });

  const valveColor =
    valveState === "extracting"
      ? "#84cc16"
      : valveState === "discharging"
        ? "#38bdf8"
        : valveState === "sealed"
          ? "#a3e635"
          : "#64748b";

  return (
    <group ref={rootRef} position={position} rotation={[0, rotationY, 0]}>
      {/* Main Heavy Steel Chassis Frame */}
      <mesh position={[0.1, 0.52, 0]} castShadow receiveShadow>
        <boxGeometry args={[4.4, 0.2, 1.06]} />
        <meshStandardMaterial color="#182230" roughness={0.55} metalness={0.65} />
      </mesh>

      {/* Rear Underrun Guard & Tail Light Bar (Rear is at -X: x = -2.18) */}
      <mesh position={[-2.14, 0.44, 0]} castShadow>
        <boxGeometry args={[0.14, 0.2, 1.32]} />
        <meshStandardMaterial color="#111827" roughness={0.6} metalness={0.5} />
      </mesh>
      {[-0.5, 0.5].map((zOff) => (
        <mesh key={zOff} position={[-2.22, 0.45, zOff]}>
          <boxGeometry args={[0.04, 0.1, 0.22]} />
          <meshStandardMaterial
            color="#dc2626"
            emissive="#dc2626"
            emissiveIntensity={lightsOn ? 0.9 : 0.1}
          />
        </mesh>
      ))}

      {/* Side Fuel Tank & Vacuum Pump Housing */}
      <mesh position={[0.55, 0.46, 0.58]} rotation={[0, 0, Math.PI * 0.5]} castShadow>
        <cylinderGeometry args={[0.16, 0.16, 0.72, 16]} />
        <meshStandardMaterial color="#334155" roughness={0.4} metalness={0.7} />
      </mesh>
      <mesh position={[0.45, 0.5, -0.58]} castShadow>
        <boxGeometry args={[0.85, 0.34, 0.3]} />
        <meshStandardMaterial color="#1e293b" roughness={0.5} metalness={0.65} />
      </mesh>

      {/* Pressurized Cylindrical Vacuum Tank */}
      <group position={[-0.62, 1.24, 0]}>
        <mesh rotation={[0, 0, Math.PI * 0.5]} castShadow receiveShadow>
          <cylinderGeometry args={[0.68, 0.68, 2.75, 36]} />
          <meshStandardMaterial color="#d49517" roughness={0.34} metalness={0.28} />
        </mesh>

        {/* Front & Rear Hemispherical End Caps */}
        <mesh position={[1.375, 0, 0]} scale={[0.45, 1, 1]} castShadow>
          <sphereGeometry args={[0.68, 28, 20]} />
          <meshStandardMaterial color="#d49517" roughness={0.34} metalness={0.28} />
        </mesh>
        <mesh position={[-1.375, 0, 0]} scale={[0.45, 1, 1]} castShadow>
          <sphereGeometry args={[0.68, 28, 20]} />
          <meshStandardMaterial color="#c98b12" roughness={0.36} metalness={0.28} />
        </mesh>

        {/* Structural Rolled Steel Rib Bands */}
        {[-0.95, 0, 0.95].map((rx) => (
          <mesh key={rx} position={[rx, 0, 0]} rotation={[0, 0, Math.PI * 0.5]} castShadow>
            <cylinderGeometry args={[0.705, 0.705, 0.1, 32]} />
            <meshStandardMaterial color="#162235" roughness={0.48} metalness={0.55} />
          </mesh>
        ))}

        {/* Tank Mounting Saddles */}
        {[-0.95, 0, 0.95].map((sx) => (
          <mesh key={`saddle-${sx}`} position={[sx, -0.56, 0]} castShadow>
            <boxGeometry args={[0.14, 0.3, 1.0]} />
            <meshStandardMaterial color="#182230" roughness={0.55} metalness={0.6} />
          </mesh>
        ))}

        {/* Top Inspection Manway Hatches & Lifting Lugs */}
        {[-0.55, 0.55].map((mx) => (
          <group key={mx} position={[mx, 0.69, 0]}>
            <mesh castShadow>
              <cylinderGeometry args={[0.21, 0.23, 0.1, 20]} />
              <meshStandardMaterial color="#243247" roughness={0.45} metalness={0.65} />
            </mesh>
            <mesh position={[0, 0.06, 0]}>
              <cylinderGeometry args={[0.23, 0.23, 0.03, 20]} />
              <meshStandardMaterial color="#94a3b8" roughness={0.3} metalness={0.8} />
            </mesh>
          </group>
        ))}

        {/* Top Guard Rail */}
        <mesh position={[0, 0.78, 0.36]}>
          <boxGeometry args={[2.1, 0.04, 0.04]} />
          <meshStandardMaterial color="#64748b" roughness={0.35} metalness={0.8} />
        </mesh>

        {/* Stowed Spare Green Hose Coil Along Side Carrier */}
        <mesh position={[0, -0.34, 0.72]} rotation={[0, 0, Math.PI * 0.5]} castShadow>
          <cylinderGeometry args={[0.065, 0.065, 2.35, 16]} />
          <meshStandardMaterial color="#2f6b3c" roughness={0.65} metalness={0.08} />
        </mesh>
        <mesh position={[0, -0.34, -0.72]} rotation={[0, 0, Math.PI * 0.5]} castShadow>
          <cylinderGeometry args={[0.065, 0.065, 2.35, 16]} />
          <meshStandardMaterial color="#2f6b3c" roughness={0.65} metalness={0.08} />
        </mesh>

        {/* Side Calibrated Sight Glass (faces camera +Z side) */}
        <group position={[-0.4, -0.02, 0.7]}>
          <mesh>
            <boxGeometry args={[0.14, 0.76, 0.06]} />
            <meshStandardMaterial color="#0f172a" roughness={0.4} metalness={0.7} />
          </mesh>
          <mesh position={[0, 0, 0.02]}>
            <boxGeometry args={[0.08, 0.68, 0.03]} />
            <meshStandardMaterial color="#1e293b" transparent opacity={0.45} roughness={0.15} />
          </mesh>
          <mesh ref={sightLiquidRef} position={[0, -0.17, 0.026]}>
            <boxGeometry args={[0.072, 0.68, 0.026]} />
            <meshStandardMaterial
              color="#65a30d"
              emissive="#4d7c0f"
              emissiveIntensity={0.35}
              roughness={0.25}
            />
          </mesh>
        </group>

        {/* Rear Stainless Control Manifold, Valve & Sight Glass (Rear at -X) */}
        <group position={[-1.65, -0.12, 0]}>
          {/* Stainless manifold plate */}
          <mesh castShadow>
            <boxGeometry args={[0.12, 0.44, 0.72]} />
            <meshStandardMaterial color="#cbd5e1" roughness={0.28} metalness={0.82} />
          </mesh>

          {/* Pressure dial gauge */}
          <mesh position={[-0.08, 0.14, -0.18]} rotation={[0, 0, Math.PI * 0.5]}>
            <cylinderGeometry args={[0.06, 0.06, 0.04, 16]} />
            <meshStandardMaterial color="#f8fafc" roughness={0.2} metalness={0.3} />
          </mesh>

          {/* Camlock suction coupling flange at bottom rear (-2.28 world x, ~0.95 world y) */}
          <group position={[-0.06, -0.17, 0]}>
            <mesh rotation={[0, 0, Math.PI * 0.5]}>
              <cylinderGeometry args={[0.11, 0.11, 0.16, 18]} />
              <meshStandardMaterial color="#94a3b8" roughness={0.28} metalness={0.85} />
            </mesh>
            {/* Active status ring around valve */}
            <mesh position={[-0.07, 0, 0]} rotation={[0, Math.PI * 0.5, 0]}>
              <torusGeometry args={[0.12, 0.022, 10, 24]} />
              <meshStandardMaterial
                color={valveColor}
                emissive={valveColor}
                emissiveIntensity={valveState === "closed" ? 0.15 : 1.1}
              />
            </mesh>
          </group>

          {/* Rear Sight Glass */}
          <mesh position={[-0.07, 0.02, 0.24]}>
            <boxGeometry args={[0.03, 0.56, 0.08]} />
            <meshStandardMaterial color="#0f172a" roughness={0.4} />
          </mesh>
          <mesh ref={rearSightLiquidRef} position={[-0.085, 0.02, 0.24]}>
            <boxGeometry args={[0.022, 0.52, 0.06]} />
            <meshStandardMaterial color="#65a30d" emissive="#4d7c0f" emissiveIntensity={0.4} />
          </mesh>
        </group>
      </group>

      {/* Modern Forward Commercial Cab (Front at +X: x = +1.55) */}
      <group position={[1.55, 1.18, 0]}>
        {/* Lower cab shell */}
        <mesh castShadow receiveShadow>
          <boxGeometry args={[1.38, 1.16, 1.38]} />
          <meshStandardMaterial color="#e5e9f0" roughness={0.36} metalness={0.14} />
        </mesh>

        {/* Tinted panoramic windshield */}
        <mesh position={[0.695, 0.22, 0]}>
          <boxGeometry args={[0.03, 0.52, 1.24]} />
          <meshStandardMaterial color="#0d1726" roughness={0.12} metalness={0.65} />
        </mesh>

        {/* Side windows */}
        {[-0.695, 0.695].map((wz) => (
          <mesh key={wz} position={[0.16, 0.22, wz]}>
            <boxGeometry args={[0.72, 0.44, 0.03]} />
            <meshStandardMaterial color="#0d1726" roughness={0.14} metalness={0.6} />
          </mesh>
        ))}

        {/* Matte grille & front bumper */}
        <mesh position={[0.705, -0.22, 0]}>
          <boxGeometry args={[0.04, 0.26, 1.16]} />
          <meshStandardMaterial color="#182230" roughness={0.55} metalness={0.35} />
        </mesh>
        <mesh position={[0.71, -0.46, 0]} castShadow>
          <boxGeometry args={[0.14, 0.2, 1.4]} />
          <meshStandardMaterial color="#1e293b" roughness={0.5} metalness={0.4} />
        </mesh>

        {/* Warm LED Headlights */}
        {[-0.48, 0.48].map((hz) => (
          <mesh key={hz} position={[0.74, -0.45, hz]}>
            <boxGeometry args={[0.04, 0.1, 0.22]} />
            <meshStandardMaterial
              color="#fef08a"
              emissive="#facc15"
              emissiveIntensity={lightsOn ? 1.45 : 0.1}
            />
          </mesh>
        ))}

        {/* Side mirrors */}
        {[-0.78, 0.78].map((mz) => (
          <mesh key={mz} position={[0.58, 0.22, mz]}>
            <boxGeometry args={[0.08, 0.24, 0.08]} />
            <meshStandardMaterial color="#111827" roughness={0.5} />
          </mesh>
        ))}

        {/* Cab Amber Safety Strobe Beacon Bar */}
        <mesh ref={beaconRef} position={[0.25, 0.64, 0]}>
          <boxGeometry args={[0.2, 0.1, 0.76]} />
          <meshStandardMaterial
            color="#f59e0b"
            emissive="#f59e0b"
            emissiveIntensity={lightsOn ? 1.15 : 0.15}
            roughness={0.25}
          />
        </mesh>
      </group>

      {/* Wheels & Axles */}
      {AXLE_X.map((ax, idx) => (
        <group
          key={ax}
          ref={(el) => {
            wheelRefs.current[idx] = el;
          }}
          position={[ax, 0.38, 0]}
        >
          {/* Steel axle beam */}
          <mesh rotation={[Math.PI * 0.5, 0, 0]}>
            <cylinderGeometry args={[0.06, 0.06, 1.24, 12]} />
            <meshStandardMaterial color="#1e293b" roughness={0.6} metalness={0.7} />
          </mesh>
          {[-0.64, 0.64].map((wz) => (
            <group key={wz} position={[0, 0, wz]}>
              <mesh rotation={[Math.PI * 0.5, 0, 0]} castShadow>
                <cylinderGeometry args={[0.38, 0.38, 0.24, 24]} />
                <meshStandardMaterial color="#10141c" roughness={0.82} metalness={0.12} />
              </mesh>
              <mesh rotation={[Math.PI * 0.5, 0, 0]}>
                <cylinderGeometry args={[0.2, 0.2, 0.255, 16]} />
                <meshStandardMaterial color="#94a3b8" roughness={0.3} metalness={0.78} />
              </mesh>
              {/* Wheel lug bolts mark rotation clearly */}
              <mesh position={[0.11, 0, wz > 0 ? 0.13 : -0.13]} rotation={[Math.PI * 0.5, 0, 0]}>
                <cylinderGeometry args={[0.03, 0.03, 0.02, 8]} />
                <meshStandardMaterial color="#334155" />
              </mesh>
            </group>
          ))}
        </group>
      ))}
    </group>
  );
}
