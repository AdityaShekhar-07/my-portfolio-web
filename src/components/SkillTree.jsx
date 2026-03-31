import React, { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';

export default function SkillTree({ skills = [] }) {
  const containerRef = useRef(null);
  
  // Track scroll progress specifically within this section
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start end", "end start"]
  });

  // Animate the height of the trunk based on scroll (0% to 100%)
  const trunkHeight = useTransform(scrollYProgress, [0, 0.8], ["0%", "100%"]);

  return (
    <section ref={containerRef} className="py-40 bg-black relative flex flex-col items-center overflow-hidden">
      {/* BACKGROUND DECORATION */}
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-[800px] h-[800px] bg-gaming-purple/5 blur-[120px] rounded-full pointer-events-none" />
      
      <div className="mb-24 text-center z-10">
        <h2 className="text-gaming-neon font-mono text-xs tracking-[1em] uppercase mb-4">Evolution_Path</h2>
        <p className="text-gray-500 font-mono text-[10px]">SCROLL_TO_EXPAND_BRANCHES</p>
      </div>

      <div className="relative w-full max-w-5xl px-6">
        
        {/* THE CENTRAL TRUNK (The Growing Line) */}
        <div className="absolute left-1/2 -translate-x-1/2 top-0 w-[2px] h-full bg-white/5 z-0">
          <motion.div 
            style={{ height: trunkHeight }}
            className="w-full bg-gradient-to-b from-gaming-neon via-gaming-purple to-transparent shadow-[0_0_15px_rgba(0,243,255,0.5)]"
          />
        </div>

        {/* THE BRANCHES (Skills) */}
        <div className="flex flex-col gap-32 relative z-10">
          {skills.map((skill, index) => {
            const isLeft = index % 2 === 0;
            
            return (
              <div key={skill} className={`flex w-full ${isLeft ? 'justify-start' : 'justify-end'}`}>
                <motion.div 
                  initial={{ opacity: 0, x: isLeft ? -100 : 100, scale: 0.8 }}
                  whileInView={{ opacity: 1, x: 0, scale: 1 }}
                  viewport={{ once: true, margin: "-50px" }}
                  transition={{ 
                    duration: 0.8, 
                    delay: 0.1,
                    type: "spring",
                    stiffness: 50 
                  }}
                  className="relative group w-full max-w-xs"
                >
                  {/* Branch Connector Line (Animates from Trunk to Card) */}
                  <motion.div 
                    initial={{ width: 0 }}
                    whileInView={{ width: '60px' }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.5, delay: 0.4 }}
                    className={`absolute top-1/2 -translate-y-1/2 h-[1px] bg-gradient-to-r from-gaming-neon/50 to-white/10 ${isLeft ? 'left-full' : 'right-full'}`}
                  />

                  {/* Skill Card */}
                  <div className="bg-[#0a0a0a] border border-white/10 p-8 rounded-sm hover:border-gaming-neon transition-all duration-500 hover:shadow-[0_0_30px_rgba(0,243,255,0.15)] group">
                    <div className="flex items-center gap-4 mb-2">
                      <span className="text-[10px] font-mono text-gray-600 group-hover:text-gaming-neon transition-colors">
                        LVL_{index + 1}
                      </span>
                      <div className="h-[1px] flex-1 bg-white/5" />
                    </div>
                    
                    <h3 className="text-white text-3xl font-black italic tracking-tighter uppercase group-hover:translate-x-2 transition-transform">
                      {skill}
                    </h3>
                    
                    <div className="mt-4 flex gap-2">
                      <div className="w-1 h-1 bg-gaming-neon rounded-full animate-pulse" />
                      <div className="w-1 h-1 bg-gaming-neon/50 rounded-full" />
                      <div className="w-1 h-1 bg-gaming-neon/20 rounded-full" />
                    </div>
                  </div>
                </motion.div>
              </div>
            );
          })}
        </div>
      </div>

      {/* BOTTOM CAP */}
      <motion.div 
        initial={{ opacity: 0 }}
        whileInView={{ opacity: 1 }}
        className="mt-20 w-3 h-3 bg-gaming-purple rotate-45 shadow-[0_0_10px_#bc13fe]"
      />
    </section>
  );
}