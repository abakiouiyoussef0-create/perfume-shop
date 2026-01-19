'use client';
import { useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import { useScroll } from '@react-three/drei';
import * as THREE from 'three';

export default function Experience({ onEnter }: { onEnter: () => void }) {
  const scroll = useScroll();
  const leftDoor = useRef<THREE.Mesh>(null);
  const rightDoor = useRef<THREE.Mesh>(null);
  const cameraGroup = useRef<THREE.Group>(null);
  const entered = useRef(false);

  useFrame(() => {
    // 0 to 1 scroll progress
    const r1 = scroll.range(0, 1);
    
    if (leftDoor.current && rightDoor.current && cameraGroup.current) {
        // Open doors
        const angle = r1 * Math.PI * 0.55; 
        leftDoor.current.rotation.y = -angle;
        rightDoor.current.rotation.y = angle;
        
        leftDoor.current.position.x = -1.5 - (r1 * 3);
        rightDoor.current.position.x = 1.5 + (r1 * 3);

        // Push Camera
        cameraGroup.current.position.z = 8 - (r1 * 12); // Move from 8 to -4
    }

    if (r1 > 0.96 && !entered.current) {
        entered.current = true;
        onEnter();
    }
  });

  return (
    <group ref={cameraGroup} position={[0, 0, 8]}>
       <ambientLight intensity={0.5} />
       <pointLight position={[0, 10, 10]} intensity={1.5} />
       
       {/* Left Door Panel */}
       <mesh ref={leftDoor} position={[-1.55, 0, 0]}>
         <boxGeometry args={[3, 12, 0.5]} />
         <meshStandardMaterial color="#0a0a0a" roughness={0.1} metalness={0.8} />
       </mesh>

       {/* Right Door Panel */}
       <mesh ref={rightDoor} position={[1.55, 0, 0]}>
         <boxGeometry args={[3, 12, 0.5]} />
         <meshStandardMaterial color="#0a0a0a" roughness={0.1} metalness={0.8} />
       </mesh>

       {/* The "Void" behind */}
       <mesh position={[0, 0, -5]}>
          <planeGeometry args={[50, 50]} />
          <meshBasicMaterial color="#ffffff" />
       </mesh>
    </group>
  );
}