import { useState, useEffect } from 'react';
import { motion } from 'framer-motion'; // Did you run 'npm install framer-motion'?
import { db } from './firebase';
import { doc, getDoc } from 'firebase/firestore';
import Hero from './components/Hero';
import AdminPanel from './components/AdminPanel';
import Contact from './components/Contact';
import MiniGame from './components/MiniGame'; // Double check this path!
import SkillTree from './components/SkillTree';


// --- THE REVEAL WRAPPER ---
const Reveal = ({ children }) => (
  <motion.div
    initial={{ opacity: 0, y: 50 }}
    whileInView={{ opacity: 1, y: 0 }}
    viewport={{ once: true, margin: "-100px" }}
    transition={{ duration: 0.8, ease: "easeOut" }}
  >
    {children}
  </motion.div>
);


function App() {
  const [portfolioData, setPortfolioData] = useState(null);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        console.log("Attempting to connect to Firestore...");
        const docRef = doc(db, "content", "portfolio_info");
        const docSnap = await getDoc(docRef);

        if (docSnap.exists()) {
          console.log("Data Received:", docSnap.data());
          setPortfolioData(docSnap.data());
        } else {
          console.error("Document 'portfolio_info' not found in 'content' collection.");
          setError("DATABASE DOCUMENT NOT FOUND");
        }
      } catch (err) {
        console.error("Firebase Connection Error:", err);
        setError(err.message);
      }
    };
    fetchData();
  }, []);

  if (error) {
    return (
      <div className="bg-black h-screen flex flex-col items-center justify-center text-red-500 font-mono p-10 text-center">
        <h1 className="text-4xl mb-4 underline">CONNECTION_FAILED</h1>
        <p className="text-white mb-6">Error Code: {error}</p>
        <p className="text-gray-500 text-sm">Check Firebase Console: Collection='content' | Doc='portfolio_info'</p>
      </div>
    );
  }

  if (!portfolioData) {
    return (
      <div className="bg-black h-screen flex items-center justify-center text-gaming-neon font-mono animate-pulse">
        [ SEARCHING_FOR_DATA_STREAM... ]
      </div>
    );
  }

  return (
    <main className="bg-gaming-dark selection:bg-gaming-neon selection:text-black overflow-x-hidden min-h-screen">
      
      {/* --- ADMIN INTERFACE --- */}
      {/* Floating Gear Icon & Modal Layer */}
      <AdminPanel currentData={portfolioData} />

      {/* --- SECTION 01: THE IDENTITY (HERO) --- */}
      {/* 3D Space Background & Title */}
      <Hero 
        title={portfolioData.heroTitle} 
        subtitle={portfolioData.heroSubtitle} 
      />

      {/* --- SECTION 02: THE BACKSTORY --- */}
      <Reveal>
        <section className="py-40 px-10 max-w-4xl mx-auto text-center border-b border-white/5">
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            whileInView={{ opacity: 1, scale: 1 }}
            className="inline-block px-4 py-1 border border-gaming-purple text-gaming-purple font-mono text-[10px] mb-10 tracking-[0.3em] uppercase"
          >
            Data_Archive: Bio
          </motion.div>
          
          <p className="text-white text-2xl md:text-4xl font-light leading-tight italic opacity-90 tracking-tight">
            "{portfolioData.bio}"
          </p>
          
          <div className="mt-12 flex justify-center gap-2">
            <div className="w-12 h-[1px] bg-gaming-neon/30" />
            <div className="w-2 h-2 rotate-45 border border-gaming-neon" />
            <div className="w-12 h-[1px] bg-gaming-neon/30" />
          </div>
        </section>
      </Reveal>

      {/* --- SECTION 03: THE EVOLUTION (SKILL TREE) --- */}
      {/* This component handles its own scroll-linked animations internally */}
      <SkillTree skills={portfolioData.skills} />

      {/* --- SECTION 04: THE CHALLENGE (MINI-GAME) --- */}
      <Reveal>
        <div className="py-20 bg-gradient-to-b from-black to-gaming-dark">
          <div className="max-w-4xl mx-auto px-6 mb-12 text-center">
            <h2 className="text-white font-black text-4xl italic uppercase tracking-tighter mb-4">
              System_Defense_Protocol
            </h2>
            <p className="text-gray-500 font-mono text-xs uppercase tracking-widest">
              Destroy the bugs to secure the skill-set
            </p>
          </div>
          
          {/* We pass the skills here so the falling blocks show your actual stack */}
          <MiniGame skills={portfolioData.skills} />
        </div>
      </Reveal>

      {/* --- SECTION 05: THE TRANSMISSION (CONTACT) --- */}
      <Reveal>
        <section className="relative z-10">
          <Contact />
        </section>
      </Reveal>

      {/* --- GLOBAL FOOTER --- */}
      <footer className="py-10 bg-black border-t border-white/5 text-center">
        <p className="text-[9px] text-gray-700 font-mono uppercase tracking-[0.5em]">
          Designed for high-performance // Aditya Shekhar © 2026
        </p>
      </footer>

    </main>
  );
}

export default App;