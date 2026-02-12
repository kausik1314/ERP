"use client";

import { Canvas, useFrame } from "@react-three/fiber";
import { Float, MeshDistortMaterial, PerspectiveCamera } from "@react-three/drei";
import { useThemeStore } from "@/lib/store/useThemeStore";
import { useEffect, useRef, useState } from "react";
import * as THREE from "three";

function AnimatedShape({
    color,
    position,
    scale,
    speed,
}: {
    color: string;
    position: [number, number, number];
    scale: number;
    speed: number;
}) {
    const meshRef = useRef<THREE.Mesh>(null);

    useFrame((state) => {
        if (meshRef.current) {
            meshRef.current.rotation.x = state.clock.getElapsedTime() * speed;
            meshRef.current.rotation.y = state.clock.getElapsedTime() * (speed * 0.5);
        }
    });

    return (
        <Float speed={speed} rotationIntensity={1} floatIntensity={2}>
            <mesh ref={meshRef} position={position} scale={scale}>
                <icosahedronGeometry args={[1, 0]} />
                <MeshDistortMaterial
                    color={color}
                    envMapIntensity={0.5}
                    clearcoat={0.3}
                    clearcoatRoughness={0.1}
                    metalness={0.1}
                />
            </mesh>
        </Float>
    );
}

function Scene() {
    const { theme } = useThemeStore();
    const [colors, setColors] = useState({ primary: "#6366f1", secondary: "#8b5cf6" });

    useEffect(() => {
        // Sync 3D colors with theme
        if (theme === "student") {
            setColors({ primary: "#6366f1", secondary: "#8b5cf6" });
        } else if (theme === "teacher") {
            setColors({ primary: "#14b8a6", secondary: "#10b981" });
        } else if (theme === "admin") {
            setColors({ primary: "#fbbf24", secondary: "#1e293b" });
        }
    }, [theme]);

    return (
        <>
            <ambientLight intensity={0.5} />
            <directionalLight position={[10, 10, 5]} intensity={1} />
            <pointLight position={[-10, -10, -10]} intensity={0.5} color={colors.secondary} />

            {/* Background Shapes */}
            <AnimatedShape
                color={colors.primary}
                position={[-2, 0, -5]}
                scale={2}
                speed={0.5}
            />
            <AnimatedShape
                color={colors.secondary}
                position={[3, 2, -4]}
                scale={1.5}
                speed={0.7}
            />
            <AnimatedShape
                color={colors.primary}
                position={[0, -2, -3]}
                scale={1}
                speed={0.3}
            />
        </>
    );
}

export default function Background3D() {
    return (
        <div className="fixed inset-0 -z-10 w-full h-full opacity-30 pointer-events-none">
            <Canvas>
                <PerspectiveCamera makeDefault position={[0, 0, 5]} />
                <Scene />
            </Canvas>
        </div>
    );
}
