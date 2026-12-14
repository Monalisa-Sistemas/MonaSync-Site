import { drawRegister } from "./Register";
import { useGLTF, RoundedBox } from "@react-three/drei";
import { useFrame } from "@react-three/fiber";
import { useMemo, useRef, type RefObject } from "react";
import * as T from "three";

type Clock = { progress: RefObject<number> };
type Surface = "checkout" | "reader" | "card" | "ticket";
function artwork(type: Surface, done = false) {
  const canvas = document.createElement("canvas");
  const w = (canvas.width = 1024),
    h = (canvas.height = type === "ticket" ? 1160 : type === "reader" ? 723 : 640);
  const ctx = canvas.getContext("2d")!;
  function label(text: string, x: number, y: number, size: number, color = "#faf9f6") {
    ctx.fillStyle = color;
    ctx.font = "bold " + size + "px Manrope, Arial";
    ctx.fillText(text, x, y);
  }
  ctx.fillStyle = type === "card" ? "#f4a22f" : type === "ticket" ? "#fff8e5" : "#101719";
  ctx.fillRect(0, 0, w, h);
  if (type === "checkout") {
    canvas.width = 1600;
    canvas.height = 1000;
    drawRegister(ctx, done);
  } else if (type === "reader") {
    label(
      done ? "Aprovado" : "Aproxime o cartão",
      68,
      186,
      done ? 132 : 88,
      done ? "#8beb9c" : "#ffb443",
    );
    label("R$ 48,90", 61, 445, 192);
    label("Crédito  •  à vista", 68, 608, 76, "#adbbbd");
  } else if (type === "ticket") {
    label("VENDA  #00128", 67, 154, 92, "#242926");
    label("Café especial", 68, 372, 67, "#242926");
    label("R$ 48,90", 58, 600, 180, "#13191d");
    label("●  Crédito aprovado", 68, 785, 69, "#217946");
    ctx.fillStyle = "#212728";
    for (let x = 70; x < 950; x += 8 + (x % 11)) ctx.fillRect(x, 918, 3 + (x % 8), 145);
  } else {
    label("Crédito", 62, 121, 70, "#171c1c");
    label("••••  0128", 62, 554, 55, "#171c1c");
    ctx.strokeStyle = "#523311";
    ctx.lineWidth = 13;
    for (let i = 1; i <= 4; i++) {
      ctx.beginPath();
      ctx.arc(786, 138, i * 29, -0.86, 0.86);
      ctx.stroke();
    }
    ctx.fillStyle = "#ffe2a1";
    ctx.beginPath();
    ctx.roundRect(74, 241, 158, 119, 24);
    ctx.fill();
    ctx.strokeStyle = "#b7843b";
    ctx.lineWidth = 4;
    ctx.stroke();
    for (let i = 0; i < 3; i++) {
      ctx.fillStyle = "#b7843b";
      ctx.fillRect(74, 264 + 34 * i, 158, 3);
    }
  }
  const map = new T.CanvasTexture(canvas);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

function Panel({ type, progress }: { type: Surface } & Clock) {
  const [idle, done] = useMemo(() => [artwork(type), artwork(type, true)], [type]);
  const material = useRef<T.MeshBasicMaterial>(null!);
  useFrame(() => {
    material.current.map = progress.current >= (type === "reader" ? 1.13 : 0.215) ? done : idle;
  });
  return <meshBasicMaterial ref={material} map={idle} toneMapped={false} />;
}

function Ground() {
  return (
    <mesh rotation-x={-Math.PI / 2} receiveShadow>
      <planeGeometry args={[20, 20]} />
      <shadowMaterial transparent opacity={0.16} />
    </mesh>
  );
}

export function Sale({ progress }: Clock) {
  const models = ["monitor", "scanner", "coffee", "payment"];
  const loaded = useGLTF(models.map((n) => "./" + n + ".glb"));
  const [monitor, scanner, coffee, machine] = useMemo(
    () =>
      loaded.map((model) => {
        const clone = model.scene.clone();
        clone.traverse((o) => {
          o.castShadow = true;
          o.receiveShadow = true;
        });
        return clone;
      }),
    [loaded],
  );
  const card = useMemo(() => artwork("card"), []);
  const ticket = useMemo(() => artwork("ticket"), []);
  return (
    <>
      <group name="register">
        <primitive object={monitor} />
        <mesh position={[0, 1.55, 0.003]}>
          <planeGeometry args={[3.2, 2]} />
          <Panel type="checkout" progress={progress} />
        </mesh>
        <primitive object={scanner} position={[0.3, 0, 1.18]} />
        <primitive object={coffee} name="product" />
        <mesh name="laser" position={[0.3, 0.3, 1.41]}>
          <boxGeometry args={[0.94, 0.017, 0.015]} />
          <meshBasicMaterial color="#ff2913" toneMapped={false} />
        </mesh>
        <Ground />
      </group>
      <group name="payment">
        <primitive object={machine} />
        <mesh position={[0, 0.383, -0.52]} rotation-x={-Math.PI / 2}>
          <planeGeometry args={[1.02, 0.72]} />
          <Panel type="reader" progress={progress} />
        </mesh>
        <group name="card">
          <RoundedBox args={[1.18, 0.035, 0.74]} radius={0.015} castShadow>
            <meshStandardMaterial color="#c07516" roughness={0.32} metalness={0.47} />
          </RoundedBox>
          <mesh position-y={0.018} rotation-x={-Math.PI / 2}>
            <planeGeometry args={[1.15, 0.71]} />
            <meshBasicMaterial map={card} toneMapped={false} />
          </mesh>
        </group>
        <Ground />
      </group>
      <group name="ticket" renderOrder={3}>
        <RoundedBox args={[1.04, 1.18, 0.04]} radius={0.018} renderOrder={3}>
          <meshStandardMaterial depthTest={false} emissive="#f79a21" emissiveIntensity={1.5} />
        </RoundedBox>
        <mesh position-z={0.021} renderOrder={4}>
          <planeGeometry args={[1, 1.14]} />
          <meshBasicMaterial depthTest={false} map={ticket} toneMapped={false} />
        </mesh>
      </group>
    </>
  );
}
