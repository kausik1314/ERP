"use client";

import { useRef } from 'react';
import { Canvas } from '@react-three/fiber';
import { PresentationControls, Float, Text, RoundedBox, Environment, ContactShadows } from '@react-three/drei';
import * as THREE from 'three';

interface CardProps {
    name: string;
    role: string;
    idNumber: string;
    department: string;
    accentColor?: string;
}

function Card({ name, role, idNumber, department, accentColor = "#3b82f6" }: CardProps) {
    const group = useRef<THREE.Group>(null);

    return (
        <group ref={group}>
            {/* The Glass Card Body */}
            <RoundedBox args={[3, 4.5, 0.1]} radius={0.15} smoothness={4}>
                <meshPhysicalMaterial
                    color="#ffffff"
                    metalness={0.1}
                    roughness={0.2}
                    transmission={0.9}
                    transparent
                    opacity={0.8}
                    ior={1.5}
                    thickness={0.5}
                    clearcoat={1}
                />
            </RoundedBox>

            {/* Glowing Border or Accent Backdrop */}
            <RoundedBox args={[3.02, 4.52, 0.05]} radius={0.15} smoothness={4} position={[0, 0, -0.05]}>
                <meshStandardMaterial
                    color={accentColor}
                    emissive={accentColor}
                    emissiveIntensity={0.6}
                    metalness={0.8}
                    roughness={0.2}
                />
            </RoundedBox>

            {/* Content Container (shifted to front surface) */}
            <group position={[0, 0, 0.06]}>
                {/* Header Logo equivalent */}
                <Text position={[0, 1.8, 0]} fontSize={0.22} color="#ffffff" anchorX="center" anchorY="middle" letterSpacing={0.05}>
                    CAMPUS SPHERE
                </Text>

                {/* Photo Placeholder */}
                <RoundedBox args={[1.4, 1.4, 0.02]} radius={0.7} position={[0, 0.6, 0.01]}>
                    <meshStandardMaterial color="#cbd5e1" metalness={0.3} roughness={0.4} />
                </RoundedBox>

                {/* Name */}
                <Text position={[0, -0.4, 0]} fontSize={0.28} color="#ffffff" anchorX="center" anchorY="middle" fontWeight="bold">
                    {name}
                </Text>

                {/* Role & Dept */}
                <Text position={[0, -0.8, 0]} fontSize={0.14} color="#e2e8f0" anchorX="center" anchorY="middle">
                    {role} • {department}
                </Text>

                {/* Smart Chip */}
                <RoundedBox args={[0.5, 0.35, 0.02]} radius={0.05} position={[-1.1, 0, 0.01]}>
                    <meshStandardMaterial color="#fbbf24" metalness={1} roughness={0.2} />
                </RoundedBox>

                {/* ID Number Barcode Area */}
                <Text position={[0, -1.6, 0]} fontSize={0.16} color="#ffffff" anchorX="center" anchorY="middle" letterSpacing={0.15}>
                    ID: {idNumber}
                </Text>
            </group>
        </group>
    );
}

export function IdCard3D(props: CardProps) {
    return (
        <div className="w-full h-[400px] relative cursor-grab active:cursor-grabbing">
            <Canvas camera={{ position: [0, 0, 5.5], fov: 45 }}>
                <ambientLight intensity={0.5} />
                <spotLight position={[10, 10, 10]} angle={0.15} penumbra={1} intensity={1} castShadow />
                <pointLight position={[-10, -10, -10]} intensity={0.5} />

                <PresentationControls
                    global
                    snap={true}
                    rotation={[0, 0.3, 0]}
                    polar={[-Math.PI / 3, Math.PI / 3]}
                    azimuth={[-Math.PI / 1.4, Math.PI / 2]}
                >
                    <Float rotationIntensity={0.4} floatIntensity={1.5} speed={1.5}>
                        <Card {...props} />
                    </Float>
                </PresentationControls>

                <ContactShadows position={[0, -2.5, 0]} opacity={0.6} scale={15} blur={2.5} far={4} color="#000000" />
                <Environment preset="city" />
            </Canvas>

            <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-black/40 backdrop-blur-md px-4 py-1.5 rounded-full border border-white/10 text-xs text-white/70 pointer-events-none">
                Interactive 3D • Drag to rotate
            </div>
        </div>
    );
}
