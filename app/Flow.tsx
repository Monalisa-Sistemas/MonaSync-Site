import { useTexture } from "@react-three/drei";
import { useMemo } from "react";
import * as T from "three";

const amber = "#ff6700",
  green = "#26df75";

function glowTexture() {
  const canvas = document.createElement("canvas");
  canvas.width = canvas.height = 128;
  const ctx = canvas.getContext("2d")!;
  const light = ctx.createRadialGradient(64, 64, 0, 64, 64, 64);
  light.addColorStop(0, "white");
  light.addColorStop(0.12, "rgba(255,255,255,.54)");
  light.addColorStop(0.43, "rgba(255,255,255,.12)");
  light.addColorStop(1, "rgba(255,255,255,0)");
  ctx.fillStyle = light;
  ctx.fillRect(0, 0, 128, 128);
  return new T.CanvasTexture(canvas);
}
function Strand({ index, glow }: { index: number; glow: T.Texture }) {
  const curve = useMemo(() => {
    const points = [];
    for (let i = 0; i <= 90; i++) {
      const t = i / 90,
        a = t * 7 + index * 0.22;
      const radius = (0.43 + index * 0.018) * Math.min(1, t * 6);
      points.push(
        new T.Vector3(
          (t - 0.5) * 18,
          Math.cos(a) * radius + Math.sin(t * 9) * 0.72,
          Math.sin(a) * radius + Math.sin(t * 6) * 1.8,
        ),
      );
    }
    return new T.CatmullRomCurve3(points);
  }, [index]);
  const dock = useMemo(() => {
    const points = [];
    for (let n = 0; n <= 90; n++) {
      const t = n / 90;
      const a = t * 8 + index * 0.23;
      const spread = Math.min(1, t * 3);
      points.push(
        new T.Vector3(
          t * 10,
          Math.sin(a) * spread * 0.46,
          Math.sin(t * 6) * 1.32 + Math.cos(a) * spread * 0.72,
        ),
      );
    }
    return new T.CatmullRomCurve3(points);
  }, [index]);
  const tube = useMemo(() => {
    const radius = index % 4 === 0 ? 0.025 : 0.009;
    const start = new T.TubeGeometry(curve, 145, radius, 8, false);
    const end = new T.TubeGeometry(dock, 145, radius * 0.68, 8, false);
    start.morphAttributes.position = [end.attributes.position];
    start.morphAttributes.normal = [end.attributes.normal];
    return start;
  }, [curve, dock, index]);
  const color = index > 17 ? green : amber;
  return (
    <group>
      <mesh name="strand" args={[tube]}>
        <meshStandardMaterial
          color={color}
          toneMapped={false}
          metalness={0.7}
          roughness={0.26}
          emissive={color}
          emissiveIntensity={index % 4 === 0 ? 1 : 0.12}
        />
      </mesh>
      {index % 4 === 0 && (
        <mesh name="packet" userData={{ curve, dock, index, target: new T.Vector3() }}>
          <sprite scale={0.86}>
            <spriteMaterial
              map={glow}
              color={color}
              depthWrite={false}
              blending={T.AdditiveBlending}
              toneMapped={false}
            />
          </sprite>
          <sphereGeometry args={[0.044, 16, 12]} />
          <meshBasicMaterial color="white" />
        </mesh>
      )}
    </group>
  );
}

export function Flow() {
  const glow = useMemo(glowTexture, []);
  return (
    <group>
      {Array.from({ length: 28 }, (_, i) => (
        <Strand glow={glow} key={i} index={i} />
      ))}
    </group>
  );
}

export function Core() {
  const glow = useMemo(glowTexture, []);
  const source = useTexture("./icon_512.png");
  const icon = useMemo(() => {
    const map = source.clone();
    map.repeat.set(0.89, 0.89);
    map.offset.set(0.055, 0.055);
    return map;
  }, [source]);
  const fins = useMemo(() => {
    const mesh = new T.InstancedMesh(
      new T.BoxGeometry(0.014, 0.21, 0.058),
      new T.MeshStandardMaterial({ metalness: 0.82, color: "#d9d8ce", roughness: 0.24 }),
      160,
    );
    for (let i = 0; i < 160; i++) {
      const a = (i * Math.PI) / 80;
      mesh.setMatrixAt(
        i,
        new T.Matrix4().makeRotationY(a).setPosition(Math.sin(a) * 1.12, 0, Math.cos(a) * 1.12),
      );
    }
    return mesh;
  }, []);
  return (
    <group>
      <primitive object={fins} />
      {[-1, 1].map((k) => (
        <group key={k}>
          <mesh position-y={k * 0.18}>
            <cylinderGeometry args={[1.15, 1.15, 0.13, 128]} />
            <meshStandardMaterial color="#424548" metalness={0.82} roughness={0.23} />
          </mesh>
          <mesh position-y={k * 0.115} rotation-x={Math.PI / 2}>
            <torusGeometry args={[1.13, 0.02, 10, 128]} />
            <meshBasicMaterial color={k === 1 ? amber : green} />
          </mesh>
          <group name="orbit" rotation-z={k * 0.25}>
            <sprite position={[1.66, 0, 0]} scale={1.1}>
              <spriteMaterial
                map={glow}
                color={k === 1 ? amber : green}
                depthWrite={false}
                blending={T.AdditiveBlending}
                toneMapped={false}
              />
            </sprite>
            {[0, 0.055, 0.15].map((d, i) => (
              <mesh key={d} rotation-x={Math.PI / 2}>
                <torusGeometry args={[1.66 + d, 0.017 - i * 0.005, 10, 150, Math.PI * 2]} />
                <meshStandardMaterial
                  toneMapped={false}
                  color="#372516"
                  emissive={k === 1 ? amber : green}
                  emissiveIntensity={1 - i * 0.38}
                  metalness={0.5}
                />
              </mesh>
            ))}
          </group>
        </group>
      ))}
      <mesh rotation-x={-Math.PI / 2} position-y={0.25}>
        <circleGeometry args={[1.105, 128]} />
        <meshBasicMaterial map={icon} toneMapped={false} />
      </mesh>
    </group>
  );
}
