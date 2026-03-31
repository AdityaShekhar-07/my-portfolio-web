import React, { useEffect, useRef, useState } from 'react';

export default function MiniGame({ skills = ["Java", "React", "Python"] }) {
  const canvasRef = useRef(null);
  const [gameState, setGameState] = useState('START');
  const [score, setScore] = useState(0);

  useEffect(() => {
    if (gameState !== 'PLAYING') return;

    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    let animationFrameId;

    const player = { x: canvas.width / 2 - 15, y: canvas.height - 40, w: 30, h: 30 };
    const bullets = [];
    const enemies = [];
    const particles = [];
    let enemyTimer = 0;
    let lastShot = 0;

    const keys = {};
    const handleKeyDown = (e) => { 
       // PREVENT SCROLLING: This stops the "jumping" behavior
       if (["Space", "ArrowUp", "ArrowDown", "ArrowLeft", "ArrowRight"].includes(e.code)) {
         e.preventDefault();
       }
       keys[e.code] = true; 
    };
    
    const handleKeyUp = (e) => { 
      keys[e.code] = false; 
    };

    window.addEventListener('keydown', handleKeyDown);
    window.addEventListener('keyup', handleKeyUp);

    const createExplosion = (x, y, color) => {
      for (let i = 0; i < 12; i++) {
        particles.push({
          x, y,
          vx: (Math.random() - 0.5) * 6,
          vy: (Math.random() - 0.5) * 6,
          size: Math.random() * 2 + 1,
          color,
          alpha: 1
        });
      }
    };

    const update = () => {
      // Movement
      if (keys['ArrowLeft'] && player.x > 0) player.x -= 6;
      if (keys['ArrowRight'] && player.x < canvas.width - player.w) player.x += 6;
      
      // Fixed Shooting Logic: Works with SPACE or X key
      const now = Date.now();
      if ((keys['Space'] || keys['KeyX']) && now - lastShot > 250) {
        bullets.push({ x: player.x + player.w / 2, y: player.y, r: 3 });
        lastShot = now;
      }

      bullets.forEach((b, i) => {
        b.y -= 8;
        if (b.y < 0) bullets.splice(i, 1);
      });

      particles.forEach((p, i) => {
        p.x += p.vx; p.y += p.vy; p.vy += 0.1; p.alpha -= 0.02;
        if (p.alpha <= 0) particles.splice(i, 1);
      });

      enemyTimer++;
      if (enemyTimer > 50) {
        const randomSkill = skills[Math.floor(Math.random() * skills.length)];
        enemies.push({ x: Math.random() * (canvas.width - 70), y: -30, w: 70, h: 25, text: randomSkill, speed: 2, color: '#bc13fe' });
        enemyTimer = 0;
      }

      enemies.forEach((en, ei) => {
        en.y += en.speed;
        bullets.forEach((b, bi) => {
          if (b.x > en.x && b.x < en.x + en.w && b.y > en.y && b.y < en.y + en.h) {
            createExplosion(en.x + en.w/2, en.y + en.h/2, en.color);
            enemies.splice(ei, 1);
            bullets.splice(bi, 1);
            setScore(s => s + 100);
          }
        });
        if (en.y + en.h > player.y && en.x < player.x + player.w && en.x + en.w > player.x) setGameState('GAMEOVER');
        if (en.y > canvas.height) enemies.splice(ei, 1);
      });
    };

    const draw = () => {
      ctx.fillStyle = 'rgba(10, 10, 10, 0.4)';
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // Neon Triangle Ship
      ctx.strokeStyle = '#00f3ff';
      ctx.lineWidth = 2;
      ctx.beginPath();
      ctx.moveTo(player.x + player.w / 2, player.y);
      ctx.lineTo(player.x, player.y + player.h);
      ctx.lineTo(player.x + player.w, player.y + player.h);
      ctx.closePath();
      ctx.stroke();

      particles.forEach(p => {
        ctx.globalAlpha = p.alpha; ctx.fillStyle = p.color;
        ctx.fillRect(p.x, p.y, p.size, p.size);
      });
      ctx.globalAlpha = 1;

      ctx.fillStyle = 'white';
      bullets.forEach(b => { ctx.beginPath(); ctx.arc(b.x, b.y, b.r, 0, Math.PI*2); ctx.fill(); });
      
      enemies.forEach(en => {
        ctx.strokeStyle = en.color;
        ctx.strokeRect(en.x, en.y, en.w, en.h);
        ctx.font = 'bold 10px monospace'; ctx.textAlign = 'center';
        ctx.fillText(en.text, en.x + en.w/2, en.y + en.h/1.5);
      });
    };

    const loop = () => { update(); draw(); animationFrameId = requestAnimationFrame(loop); };
    loop();
    return () => {
      cancelAnimationFrame(animationFrameId);
      window.removeEventListener('keydown', handleKeyDown);
      window.removeEventListener('keyup', handleKeyUp);
    };
  }, [gameState, skills]);

  return (
    <div className="flex flex-col md:flex-row items-center justify-center py-20 bg-black gap-10 px-6">
      
      {/* SIDEBAR: Instructions & Description */}
      <div className="max-w-xs space-y-6 order-2 md:order-1 text-left">
        <div>
          <h3 className="text-gaming-neon font-black text-xl italic uppercase tracking-tighter">Mission_Briefing</h3>
          <p className="text-gray-400 text-xs font-mono leading-relaxed mt-2">
            The mainframe is being flooded with unoptimized code nodes. As the Lead Architect, you must intercept these skill-sets and integrate them into the portfolio before they reach the core.
          </p>
        </div>

        <div className="p-4 border-l-2 border-gaming-purple bg-gaming-card/30">
          <h4 className="text-white font-mono text-[10px] uppercase tracking-widest mb-3">Controls</h4>
          <ul className="text-gray-500 font-mono text-[10px] space-y-2">
            <li><span className="text-gaming-purple">ARROW LEFT:</span> MOVE LEFT</li>
            <li><span className="text-gaming-purple">ARROW RIGHT:</span> MOVE RIGHT</li>
            <li><span className="text-gaming-purple">SPACE BAR / X Key:</span> FIRE PLASMA CANNON</li>
          </ul>
        </div>
      </div>

      {/* CENTER: The Game Viewport */}
      <div className="relative border border-white/10 order-1 md:order-2">
        <div className="absolute -top-8 left-0 text-[10px] font-mono text-gaming-neon">INTEL_SCORE: {score}</div>
        <canvas ref={canvasRef} width={400} height={500} className="bg-[#050505] block shadow-2xl" />
        
        {gameState !== 'PLAYING' && (
          <div className="absolute inset-0 z-[10] flex flex-col items-center justify-center bg-black/90 backdrop-blur-md">
            <h2 className="text-white font-black text-2xl italic mb-6 uppercase">Ready to Sync?</h2>
            <button 
              onClick={() => {setGameState('PLAYING'); setScore(0);}} 
              className="bg-gaming-neon text-black px-8 py-3 font-black uppercase tracking-widest hover:bg-white transition-all"
            >
              Start_Defense
            </button>
          </div>
        )}
      </div>

    </div>
  );
}