import React from 'react';

export default function GlossyBackground() {
  return (
    <div className="absolute inset-0 overflow-hidden bg-blue-50 dark:bg-[#070b19] transition-colors duration-1000 -z-10">
      {/* Light Mode Blobs (Waves base) */}
      <div className="absolute top-[-10%] left-[-10%] w-[60%] h-[70%] bg-blue-400/30 dark:bg-blue-900/40 blur-3xl rounded-full mix-blend-multiply dark:mix-blend-screen transition-colors duration-1000" />
      <div className="absolute bottom-[-10%] right-[-10%] w-[60%] h-[70%] bg-cyan-300/30 dark:bg-slate-800/60 blur-3xl rounded-full mix-blend-multiply dark:mix-blend-screen transition-colors duration-1000" />

      {/* Glossy Waves Crystalized Geometry */}
      <div className="absolute inset-0 opacity-80 dark:opacity-60 transition-opacity duration-1000">
        
        {/* Crystal Shape 1 - Top Right */}
        <div 
          className="absolute top-[-5%] right-[-5%] w-[70vw] h-[90vh] bg-gradient-to-bl from-white/60 to-blue-200/10 dark:from-slate-700/30 dark:to-blue-900/20 backdrop-blur-3xl border border-white/40 dark:border-white/5 shadow-2xl transition-colors duration-1000"
          style={{ clipPath: 'polygon(10% 0, 100% 0, 100% 100%, 30% 100%, 0 50%)' }}
        />
        
        {/* Crystal Shape 2 - Bottom Left */}
        <div 
          className="absolute bottom-[-5%] left-[-5%] w-[80vw] h-[60vh] bg-gradient-to-tr from-blue-100/40 to-cyan-50/10 dark:from-slate-800/50 dark:to-slate-900/40 backdrop-blur-2xl border border-white/50 dark:border-white/5 shadow-2xl transition-colors duration-1000"
          style={{ clipPath: 'polygon(0 0, 80% 20%, 100% 100%, 0 100%)' }}
        />
        
        {/* Crystal Shape 3 - Center Offset Overlay */}
        <div 
          className="absolute top-[20%] left-[10%] w-[50vw] h-[50vh] bg-gradient-to-br from-white/70 to-transparent dark:from-slate-600/20 dark:to-transparent backdrop-blur-xl border border-white/60 dark:border-slate-500/20 shadow-xl transition-colors duration-1000"
          style={{ clipPath: 'polygon(50% 0%, 100% 50%, 50% 100%, 0% 50%)' }}
        />
        
        {/* Abstract crystal shard */}
        <div 
          className="absolute bottom-[10%] right-[10%] w-[30vw] h-[40vh] bg-gradient-to-br from-blue-300/20 to-white/40 dark:from-blue-600/10 dark:to-slate-800/30 backdrop-blur-lg border border-white/50 dark:border-slate-600/30 shadow-2xl transition-colors duration-1000"
          style={{ clipPath: 'polygon(50% 0%, 80% 20%, 100% 60%, 50% 100%, 0 50%)', transform: 'rotate(-15deg)' }}
        />
      </div>
    </div>
  );
}
