import { useRef, useEffect } from "react";
import { useFrame } from "@react-three/fiber";
import { Gun } from "./Gun";
import { Bullet } from "./Bullet";
import * as THREE from "three";

export function Experience() {
    const bulletRef = useRef<THREE.Mesh>(null);

    // const scroll = useRef(0);
    const hasFired = useRef(false);
    const fireProgress = 0.4;
    const firedRef = useRef(false);
const scroll = useRef(0);

useFrame(() => {
    const progress = scroll.current;

    // trigger only once after threshold
    if (progress >= 0.4 && !firedRef.current) {
        firedRef.current = true;

        // start bullet movement
        if (bulletRef.current) {
            bulletRef.current.visible = true;
            bulletRef.current.position.set(0, 0, -2);
        }
    }
});


    useEffect(() => {
        const handleScroll = () => {
            const maxScroll =
                document.documentElement.scrollHeight - window.innerHeight;

            scroll.current = window.scrollY / maxScroll;
            console.log("Scroll:", scroll.current.toFixed(2));
            console.log(maxScroll)
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);

    useFrame(() => {
        if (bulletRef.current) {
            const targetZ = -2 + scroll.current * 8;

            bulletRef.current.position.z = THREE.MathUtils.lerp(
                bulletRef.current.position.z,
                targetZ,
                0.1
            );
        }
    });

    return (
        <>
            <Gun />
       <Bullet ref={bulletRef} visible={false} />
        </>
    );
}