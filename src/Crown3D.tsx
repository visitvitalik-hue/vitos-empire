import React, { useMemo, useRef } from 'react';
import { useFrame } from '@react-three/fiber';
import * as THREE from 'three';

export default function Crown3D() {
  const groupRef = useRef<THREE.Group>(null!);

  // 1. Геометрия основания (Lathe)
  const baseGeo = useMemo(() => {
    const points = [];
    points.push(new THREE.Vector2(0.8, 0));
    points.push(new THREE.Vector2(1.0, 0.1));
    points.push(new THREE.Vector2(0.9, 0.4));
    points.push(new THREE.Vector2(1.1, 0.5));
    return new THREE.LatheGeometry(points, 32);
  }, []);

  // 2. Геометрия зубцов (Shape)
  const toothGeo = useMemo(() => {
    const s = new THREE.Shape();
    s.moveTo(-0.2, 0);
    s.lineTo(0.2, 0);
    s.lineTo(0.15, 0.4);
    s.lineTo(0, 0.8);
    s.lineTo(-0.15, 0.4);
    s.closePath();
    return new THREE.ExtrudeGeometry(s, { depth: 0.05, bevelEnabled: true });
  }, []);

  // 3. Материал (чтобы точно было видно, добавим немного свечения)
  const goldMat = new THREE.MeshStandardMaterial({ 
    color: '#ffd700', 
    metalness: 1, 
    roughness: 0.2,
    emissive: '#332200' // Легкий подсвет изнутри
  });

  useFrame((state) => {
    const t = state.clock.getElapsedTime();
    if (groupRef.current) {
      groupRef.current.rotation.y = t * 0.5;
    }
  });

  return (
    <group ref={groupRef} scale={1.5}> {/* Увеличил масштаб, чтобы точно заметил */}
      <mesh geometry={baseGeo} material={goldMat} />
      {[...Array(8)].map((_, i) => (
        <mesh 
          key={i} 
          geometry={toothGeo} 
          material={goldMat} 
          position={[
            Math.cos((i / 8) * Math.PI * 2) * 1.05, 
            0.5, 
            Math.sin((i / 8) * Math.PI * 2) * 1.05
          ]}
          rotation={[0, -(i / 8) * Math.PI * 2 + Math.PI / 2, 0]}
        />
      ))}
    </group>
  );
}