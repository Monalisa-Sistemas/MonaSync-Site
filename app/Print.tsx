import { useFrame } from "@react-three/fiber";
import type { RefObject } from "react";
import { useMemo } from "react";
import * as T from "three";

function printTexture(monitor: boolean) {
  const surface = document.createElement("canvas");
  surface.width = monitor ? 1280 : 640;
  surface.height = monitor ? 800 : 960;
  const c = surface.getContext("2d")!;
  function label(value: string, x: number, y: number, size: number, color = "#191d1f", weight = 500) {
    c.fillStyle = color;
    c.font = weight + " " + size + "px " + (monitor ? "Manrope, Arial" : "monospace");
    c.fillText(value, x, y);
  }
  c.fillStyle = monitor ? "#101618" : "#fffcf5";
  c.fillRect(0, 0, surface.width, surface.height);
  if (monitor) {
    label("MonaSync", 70, 90, 46, "white", 800);
    label("●   Conectado", 963, 86, 27, "#8ce697");
    label("Visão geral   /   Loja 01", 72, 185, 29, "#afbabf");
    label("R$ 48,90", 68, 300, 88, "#fafafa", 700);
    label("Vendas de hoje", 72, 355, 26, "#afbabf");
    for (let i = 0; i < 32; i++) {
      const h = 30 + Math.sin(i * 0.48) * 28 + i * 4;
      c.fillStyle = i === 31 ? "#ffae42" : "#383f42";
      c.fillRect(72 + i * 36, 545 - h, 24, h);
    }
    label("Última venda", 72, 640, 28, "#afbabf");
    ["# 00128", "Caixa 01", "R$ 48,90", "●   Recebida"].forEach((t, i) =>
      label(t, 72 + i * 282, 718, 33, i === 3 ? "#8ce697" : "white", 700),
    );
  } else {
    label("MonaSync", 48, 119, 91, "#171b1c", 900);
    label("LOJA 01             CAIXA 01", 48, 185, 32);
    [238, 490, 628].forEach((y) => label("---------------------------------", 40, y, 28));
    ["Café especial       48,90", "1 un.               250 g", "Crédito          APROVADO"].forEach(
      (v, i) => label(v, 48, 310 + i * 65, 35),
    );
    label("TOTAL   R$ 48,90", 43, 570, 53, "#191d1f", 900);
    for (let x = 52; x < 580;) {
      const w = 2 + Math.floor(9 * Math.abs(Math.sin(x * 37)));
      c.fillRect(x, 677, w, 122);
      x += w + 3 + (x % 6);
    }
    label("0 0 0 1 2 8   0 1", 138, 851, 34);
  }
  const map = new T.CanvasTexture(surface);
  map.colorSpace = T.SRGBColorSpace;
  map.anisotropy = 4;
  return map;
}

export function Display() {
  const map = useMemo(() => printTexture(true), []);
  return (
    <mesh position={[0, 1.55, 0.003]}>
      <planeGeometry args={[3.2, 2]} />
      <meshBasicMaterial map={map} toneMapped={false} />
    </mesh>
  );
}

export function Receipt({ progress }: { progress: RefObject<number> }) {
  const map = useMemo(() => printTexture(false), []);
  const geometry = useMemo(() => new T.PlaneGeometry(1.53, 2.3, 96, 36), []);
  useFrame(() => {
    // Feed the paper through a fixed slot. UVs travel with the paper,
    // so each line stays the same size as it clears the print head.
    const feed = Math.min(1, 0.049 + Math.max(0, progress.current - 2) * 2.8);
    if (geometry.userData.feed === feed) return;
    geometry.userData.feed = feed;
    const { position, uv } = geometry.attributes;
    for (let row = 0; row <= 36; row++) {
      const distance = feed * (1 - row / 36);
      const angle = (distance * 2.3) / 1.85;
      const y = 1.85 * Math.sin(angle);
      const z = 1.85 * (Math.cos(angle) - 1) + distance * 0.87;
      for (let col = 0; col <= 96; col++) {
        const i = row * 97 + col;
        position.setY(i, y + (row === 0 ? (col % 2) * 0.019 : 0));
        position.setZ(i, z);
        uv.setY(i, 1 - feed + distance);
      }
    }
    uv.needsUpdate = position.needsUpdate = true;
    geometry.computeVertexNormals();
    geometry.computeBoundingSphere();
  });
  return (
    <mesh geometry={geometry} castShadow receiveShadow>
      <meshStandardMaterial map={map} side={T.DoubleSide} roughness={0.89} />
    </mesh>
  );
}
