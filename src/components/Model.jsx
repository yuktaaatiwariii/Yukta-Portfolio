import React from 'react'
import { Canvas } from '@react-three/fiber'
import { Room } from './Room.jsx'
import { OrbitControls } from "@react-three/drei";
import { useMediaQuery } from "react-responsive";
import  HeroLights  from './HeroLights.jsx';
import Particles from './Particles.jsx'

import { Suspense } from "react";

const Model = () => {

 

  return (
  <Canvas camera={{ position: [0, 5, 15], fov:30 }}>
    <ambientLight intensity={0.2} color="#1a1a40" />
   
   
    <OrbitControls enablePan={false}
    enableZoom={true}
    maxDistance={20}
    minDistance={5} 
    minPolarAngle={Math.PI / 5}
    maxPolarAngle={Math.PI / 2}
    />
  <Suspense fallback={null}>
    <HeroLights />
 <Particles count={1000} />
    <group scale={ 1} position={[0, -3.5, 0] } rotation={[0, -Math.PI / 4, 0]}>
   <Room /> 
    </group>
</Suspense>
 </Canvas>
  )
}

export default Model

