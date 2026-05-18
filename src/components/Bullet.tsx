import { forwardRef } from "react";
import * as THREE from "three";

export const Bullet = forwardRef<THREE.Mesh>((props, ref) => {
  return (
    <mesh ref={ref} position={[0, 0, -2]}>
      <sphereGeometry args={[0.05, 16, 16]} />
      <meshStandardMaterial
        color="orange"
        emissive="orange"
        emissiveIntensity={2}
      />
    </mesh>
  );
});

Bullet.displayName = "Bullet";