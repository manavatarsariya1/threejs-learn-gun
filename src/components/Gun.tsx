import { useGLTF } from "@react-three/drei";
import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import * as THREE from "three";

export function Gun() {
    const group = useRef<THREE.Group>(null);
    const { scene } = useGLTF("/9mm Pistol.glb");

    const scrollProgress = useRef(0);
    
    useEffect(() => {
        const handleScroll = () => {
            const scrollY = window.scrollY;
            const maxScroll =
                document.body.scrollHeight - window.innerHeight;

            scrollProgress.current = Math.min(scrollY / maxScroll, 1);

            if (scrollProgress.current < 0.5) {
                hasFired.current = false;
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);



    const fireGun = () => {
        console.log("🔥 FIRE!");
    };

    useFrame(() => {
        if (!group.current) return;

        const progress = scrollProgress.current;

        // 🚀 INCREASE SENSITIVITY (faster movement)
        const speedMultiplier = 3.1;

        // 🔁 fully inverted scroll → rotation mapping
        const targetY = THREE.MathUtils.lerp(
            0,
            -0.5,
            progress * speedMultiplier
        );

        group.current.rotation.y = THREE.MathUtils.lerp(
            group.current.rotation.y,
            targetY,
            0.25
        );

        // 🔥 fire earlier because motion is faster
      
    });

    return (
        <group ref={group} position={[0, -0.90, 0]} scale={1.5}>
            <group rotation={[0, Math.PI / 1, 0]}>
                <primitive object={scene} />
            </group>
        </group>
    );
}

useGLTF.preload("/9mm Pistol.glb");  