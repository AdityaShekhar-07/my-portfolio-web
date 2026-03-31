import React, { useRef } from 'react'
import { useGLTF, Float } from '@react-three/drei'
import { useFrame } from '@react-three/fiber'
import * as THREE from 'three'

export default function Gamepad() {
  const { scene } = useGLTF('/gamepad/scene.gltf')
  const modelRef = useRef()

  // This handles the "Scale Up" animation on load manually
  useFrame((state) => {
    if (modelRef.current) {
      // Smoothly interpolate scale from 0 to 2.2
      modelRef.current.scale.lerp(new THREE.Vector3(2.2, 2.2, 2.2), 0.05)
    }
  })

  return (
    <Float speed={2} rotationIntensity={0.5} floatIntensity={0.5}>
      <primitive 
        ref={modelRef}
        object={scene} 
        scale={[0, 0, 0]} // Start at zero
        position={[0, -0.5, 0]} 
      />
    </Float>
  )
}

useGLTF.preload('/models/gamepad/scene.gltf')