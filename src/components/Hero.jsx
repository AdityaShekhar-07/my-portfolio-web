import React, { Suspense } from 'react';
import { Canvas } from '@react-three/fiber';
import { Sphere, MeshDistortMaterial, Stars, Float } from '@react-three/drei';
import { motion } from 'framer-motion';

export default function Hero({ title, subtitle }) {
  return (
    <section className="h-screen w-full relative bg-[#050505] flex items-center justify-center overflow-hidden font-sans">
      
      {/* 1. THE MOVING BACKGROUND */}
      <div className="absolute inset-0 z-0">
        <Canvas camera={{ position: [0, 0, 5] }}>
          <Suspense fallback={null}>
            <Stars radius={100} depth={50} count={8000} factor={7} saturation={0} fade speed={3} />
            <ambientLight intensity={1.5} />
            <pointLight position={[10, 10, 10]} color="#bc13fe" intensity={2} />

            <Float speed={4} rotationIntensity={2} floatIntensity={2}>
              <Sphere args={[1, 100, 200]} scale={2.4}>
                <MeshDistortMaterial
                  color="#bc13fe"
                  attach="material"
                  distort={0.45}
                  speed={5}
                  roughness={0.1}
                  metalness={0.9}
                />
              </Sphere>
            </Float>
          </Suspense>
        </Canvas>
      </div>

      {/* 2. THE MAIN UI CONTAINER */}
      <div className="z-10 text-center px-6 flex flex-col items-center">
        
        {/* GLITCHY NAME */}
        <motion.h1 
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8, ease: "easeOut" }}
          style={{
            textShadow: '3px 0 #00f3ff, -3px 0 #bc13fe, 0 0 30px rgba(188, 19, 254, 0.4)'
          }}
          className="text-7xl md:text-9xl font-black italic tracking-tighter uppercase leading-tight text-white select-none"
        >
          {title}
        </motion.h1>

        {/* SUBTITLE */}
        <motion.p 
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 0.6, duration: 1 }}
          className="text-gaming-neon font-mono tracking-[0.8em] text-[10px] md:text-sm uppercase opacity-80 mt-2 mb-12"
        >
          {subtitle}
        </motion.p>

        {/* --- RESTORED BUTTONS --- */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 1, duration: 0.8 }}
          className="flex flex-wrap justify-center gap-6 pointer-events-auto"
        >
          {/* ENTER WORLD BUTTON */}
          <button 
            onClick={() => window.scrollTo({ top: window.innerHeight, behavior: 'smooth' })}
            className="group relative px-8 py-3 bg-white/5 border border-white/10 hover:border-gaming-neon transition-all duration-300"
          >
            <div className="absolute inset-0 bg-gaming-neon/0 group-hover:bg-gaming-neon/10 transition-all" />
            <span className="text-white font-mono text-xs uppercase tracking-[0.3em] relative z-10">
              Enter_World
            </span>
            {/* Small corner detail */}
            <div className="absolute -top-[1px] -left-[1px] w-2 h-2 border-t border-l border-gaming-neon opacity-0 group-hover:opacity-100 transition-all" />
          </button>

          {/* VIEW SPECS BUTTON */}
          <button className="group relative px-8 py-3 border border-white/5 hover:border-gaming-purple transition-all duration-300">
             <span className="text-gray-400 group-hover:text-gaming-purple font-mono text-xs uppercase tracking-[0.3em] transition-all">
              View_Specs
            </span>
            <div className="absolute bottom-0 left-1/2 -translate-x-1/2 w-0 h-[1px] bg-gaming-purple group-hover:w-full transition-all duration-500" />
          </button>
        </motion.div>
      </div>

      {/* 3. HUD DECORATION */}
      <div className="absolute inset-10 border border-white/5 pointer-events-none">
        <div className="absolute top-0 left-0 w-12 h-12 border-t-2 border-l-2 border-gaming-neon shadow-[0_0_20px_rgba(0,243,255,0.6)]" />
        <div className="absolute bottom-0 right-0 w-12 h-12 border-b-2 border-r-2 border-gaming-neon shadow-[0_0_20px_rgba(0,243,255,0.6)]" />
      </div>

    </section>
  );
}