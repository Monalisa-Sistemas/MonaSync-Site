import { Sale } from "./Sale";
import { compose } from "./motion";
import { Canvas, useFrame } from "@react-three/fiber";
import { Environment, useGLTF } from "@react-three/drei";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { useMemo, useRef, type RefObject } from "react";
import * as T from "three";
import { Receipt, Display } from "./Print";
import { Flow, Core } from "./Flow";

type Props = {
  progress: RefObject<number>;
  draw: RefObject<() => void>;
  onReady: () => void;
  onFailure: () => void;
};
function Set({ progress, draw, onReady }: Props) {
  const checkout = useGLTF("./checkout.glb").scene;
  const monitor = useGLTF("./monitor.glb").scene;
  const room = useMemo(() => new RoomEnvironment(), []);
  useMemo(() => {
    for (const model of [checkout, monitor])
      model.traverse((o) => {
        o.castShadow = true;
        o.receiveShadow = true;
      });
  }, [checkout, monitor]);
  const stage = useRef<T.Group>(null!);
  const backdrop = useMemo(() => new T.Color(), []);
  useFrame(({ camera, size, scene, invalidate }) => {
    if (draw.current !== invalidate) onReady();
    draw.current = invalidate;
    scene.background = backdrop;
    compose(
      stage.current,
      camera as T.PerspectiveCamera,
      scene,
      size.width,
      size.height,
      progress.current,
    );
  });
  return (
    <>
      <Environment frames={1} resolution={128}>
        <primitive object={room} />
      </Environment>
      <hemisphereLight intensity={0.38} />
      <directionalLight
        position={[-4, 7, 2]}
        intensity={1.5}
        castShadow
        shadow-mapSize={[1024, 1024]}
        shadow-normalBias={0.015}
        shadow-radius={14}
        shadow-bias={-0.0003}
      />
      <directionalLight position={[3, 2, -4]} intensity={1.25} color="#ffe2bc" />
      <group ref={stage}>
        <group position-y={-1.48}>
          <primitive object={checkout} />
          <group position={[0, 1.65, 0.48]}>
            <Receipt progress={progress} />
          </group>
          <mesh rotation-x={-Math.PI / 2} receiveShadow>
            <planeGeometry args={[36, 36]} />
            <shadowMaterial opacity={0.14} transparent />
          </mesh>
        </group>
        <group>
          <Flow />
        </group>
        <group>
          <Core />
        </group>
        <group position-y={-1.33}>
          <primitive object={monitor} />
          <Display />
          <mesh rotation-x={-Math.PI / 2} receiveShadow>
            <planeGeometry args={[36, 36]} />
            <shadowMaterial opacity={0.14} transparent />
          </mesh>
        </group>
        <Sale progress={progress} />
      </group>
    </>
  );
}
export default function Studio(props: Props) {
  return (
    <Canvas
      onCreated={({ gl }) =>
        gl.domElement.addEventListener("webglcontextlost", props.onFailure, { once: true })
      }
      frameloop="demand"
      shadows="percentage"
      dpr={[1, 1.5]}
      gl={{ antialias: true }}
    >
      <Set {...props} />
    </Canvas>
  );
}
