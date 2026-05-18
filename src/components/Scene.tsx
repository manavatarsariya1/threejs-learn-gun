import { Canvas } from "@react-three/fiber";
import     { Experience } from "./Experience";

export function Scene() {
  return (
    <Canvas
      style={{
        position: "fixed",
        top: 0,
        left: 0,
        width: "100vw",
        height: "100vh",
      }}
      camera={{ position: [0, 0, 6], fov: 45 }}
    >
      <color attach="background" args={["gray"]} />

      <ambientLight intensity={0.6} />
      <directionalLight position={[3, 3, 3]} intensity={2} />

      <Experience />
    </Canvas>
  );
}