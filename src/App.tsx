import React, { Suspense, useState } from 'react';
import { Canvas } from '@react-three/fiber';
import { OrbitControls, Environment, Stars, Float } from '@react-three/drei';

import { InitiationStage } from './components/canvas/InitiationStage';
import { Gallery } from './components/canvas/Gallery';
import { CaseModal } from './components/ui/CaseModal';
import { UIOverlay } from './components/ui/UIOverlay';
import { CASES } from './assets/constants/cases';

export default function App() {
  const [activeCase, setActiveCase] = useState<string | null>(null);

  return (
    <div style={{ width: '100vw', height: '100vh', background: '#000', margin: 0, overflow: 'hidden' }}>
      <Suspense fallback={null}>
        <Canvas 
          camera={{ position: [0, 0, 8], fov: 60 }} 
          dpr={[1, 1.5]}
        >
          <color attach="background" args={['#020202']} />
          
          {/* Стабильный космос */}
          <Stars radius={50} depth={20} count={1200} factor={4} fade speed={0.5} />
          
          <ambientLight intensity={0.8} />
          <pointLight position={[10, 10, 10]} intensity={2.5} color="#FFD700" />
          
          {/* Плавное парение объектов в пространстве */}
          <Float speed={1.5} rotationIntensity={0.2} floatIntensity={0.5}>
            <InitiationStage />
            <Gallery onSelect={(name) => setActiveCase(name)} />
          </Float>
          
          <OrbitControls 
            enablePan={false} 
            minDistance={4} 
            maxDistance={12} 
            enabled={!activeCase} 
            makeDefault 
          />
          
          <Environment preset="city" />
        </Canvas>

        {/* Модалка с кейсом */}
        {activeCase && (
          <CaseModal 
            data={CASES[activeCase as keyof typeof CASES]} 
            onSelect={setActiveCase} // Исправил на проп из твоего CaseModal
            onClose={() => setActiveCase(null)} 
          />
        )}
        
        {/* Главный интерфейс */}
        {!activeCase && <UIOverlay />}
      </Suspense>
    </div>
  );
}