// src/components/canvas/Gallery.tsx
import React from 'react';
import { Text } from '@react-three/drei';

export function Gallery({ onSelect }: { onSelect: (name: string) => void }) {
  const items = [
    { name: 'BLOGGER', pos: [-4, 0, -2], color: '#FFD700' },
    { name: 'CINEMA', pos: [0, -3.5, -2], color: '#C0C0C0' },
    { name: 'HUMOR', pos: [4, 0, -2], color: '#CD7F32' }
  ];

  return (
    <group>
      {items.map((item, i) => (
        <group key={i} position={item.pos as any} onClick={() => onSelect(item.name)}>
          <mesh>
            <boxGeometry args={[2.5, 3.5, 0.1]} />
            <meshStandardMaterial color={item.color} transparent opacity={0.6} metalness={0.8} />
          </mesh>
          <Text position={[0, 0, 0.1]} fontSize={0.3} color="white">{item.name}</Text>
        </group>
      ))}
    </group>
  );
}