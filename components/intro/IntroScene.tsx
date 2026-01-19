'use client';
import { Canvas } from '@react-three/fiber';
import { ScrollControls } from '@react-three/drei';
import Experience from './Experience';
import { useState } from 'react';
import { ArrowDown } from 'lucide-react';
import { cn } from '@/lib/utils';

export default function IntroScene() {
  const [hasEntered, setHasEntered] = useState(false);

  return (
    <div className={cn(
      "fixed inset-0 z-50 transition-opacity duration-1000 bg-white", 
      hasEntered ? "opacity-0 pointer-events-none" : "opacity-100"
    )}>
      <div className={cn("absolute bottom-20 left-1/2 -translate-x-1/2 text-center transition-opacity z-10", hasEntered ? "opacity-0" : "opacity-100")}>
        <p className="text-xs uppercase tracking-[0.3em] mb-4 font-medium text-gray-400">Scroll to Enter</p>
        <div className="w-10 h-10 border border-gray-200 rounded-full flex items-center justify-center mx-auto animate-bounce">
            <ArrowDown className="w-4 h-4 text-gray-400" />
        </div>
      </div>

      <Canvas camera={{ position: [0, 0, 0], fov: 45 }} className="h-full w-full bg-white">
        <ScrollControls pages={3} damping={0.2}>
          <Experience onEnter={() => setHasEntered(true)} />
        </ScrollControls>
      </Canvas>
    </div>
  );
}
