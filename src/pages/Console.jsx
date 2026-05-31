import { GitHubCalendar } from 'react-github-calendar';

export default function Console() {
  return (
    <>
      {/* Header Section */}
      <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-8 gap-4 border-b border-primary/30 pb-4 relative">
        <div className="absolute bottom-0 left-0 w-1/3 h-px bg-gradient-to-r from-secondary-container via-primary to-transparent shadow-[0_0_10px_rgba(0,227,253,0.5)]"></div>
        <div>
          <h1 className="font-display-lg text-display-lg text-primary-fixed drop-shadow-[0_0_15px_rgba(210,187,255,0.6)] glitch-hover cursor-default">[MAIN_CONSOLE]</h1>
          <p className="font-terminal-code text-terminal-code text-secondary-fixed-dim mt-2 drop-shadow-[0_0_5px_rgba(0,218,243,0.3)]">SYS.OP: SILVER_WOLF // UPTIME: 99.99% // AUTH_LEVEL: ROOT</p>
        </div>
        <div className="flex items-center gap-3 hud-panel px-4 py-2 rounded-lg">
          <span className="material-symbols-outlined text-secondary-container animate-pulse drop-shadow-[0_0_8px_rgba(0,227,253,0.8)]">military_tech</span>
          <span className="font-headline-lg text-[24px] text-secondary-container drop-shadow-[0_0_5px_rgba(0,227,253,0.5)]">LEVEL 999</span>
        </div>
      </div>

      {/* Grid Layout */}
      <div className="grid grid-cols-1 md:grid-cols-12 gap-gutter">
        {/* Bio Terminal (Left Column, span 8) */}
        <div className="md:col-span-8 rounded-lg hud-panel-primary p-6 relative overflow-hidden">
          {/* Decorative top bar */}
          <div className="absolute top-0 left-0 w-full h-6 bg-surface-container-highest/60 backdrop-blur-md border-b border-primary/30 flex items-center px-3 gap-2">
            <span className="w-2 h-2 rounded-full bg-error shadow-[0_0_5px_rgba(255,180,171,0.8)]"></span>
            <span className="w-2 h-2 rounded-full bg-tertiary shadow-[0_0_5px_rgba(255,173,228,0.8)]"></span>
            <span className="w-2 h-2 rounded-full bg-secondary shadow-[0_0_5px_rgba(189,244,255,0.8)]"></span>
            <span className="font-label-caps text-[10px] text-primary-fixed ml-auto opacity-70">[SYS_BIO // EXEC_TERMINAL]</span>
          </div>
          <div className="mt-6 font-terminal-code text-terminal-code text-on-surface-variant leading-relaxed relative z-10">
            <div className="flex items-center gap-2 mb-4 text-primary-fixed drop-shadow-[0_0_5px_rgba(210,187,255,0.5)]">
              <span className="text-secondary-container font-bold">&gt;</span> ./execute_profile.sh
            </div>
            <p className="mb-4 text-on-surface">
              <span className="text-secondary drop-shadow-[0_0_5px_rgba(189,244,255,0.6)]">INITIATING DATASTREAM...</span> <br />
              Elite hacker, reality-warping operative, and master of the Aether Editing protocols. Specializes in breaching high-security mainframe architecture and rewriting fundamental game-state variables on the fly.
            </p>

            {/* Holographic Tech Stack Inventory */}
            <div className="mt-8 mb-8">
              <p className="text-secondary-fixed text-xs font-label-caps mb-3 opacity-80 flex items-center gap-2">
                <span className="material-symbols-outlined text-[14px]">inventory_2</span> LOADED_MODULES
              </p>
              <div className="flex flex-wrap gap-4 items-center justify-center">
                <div className="w-12 h-12 p-2 bg-primary/10 border border-primary/50 rounded-xl backdrop-blur-md shadow-[0_0_10px_rgba(210,187,255,0.2)] hover:shadow-[0_0_20px_rgba(210,187,255,0.6)] hover:bg-primary/30 hover:-translate-y-2 hover:rotate-6 transition-all duration-300 cursor-default relative overflow-hidden group flex items-center justify-center" style={{ animation: "float-chip 4s ease-in-out infinite" }}>
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1s_forwards]"></span>
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/laravel/laravel-original.svg" alt="Laravel" className="w-full h-full object-contain drop-shadow-md" />
                </div>
                <div className="w-12 h-12 p-2 bg-secondary-container/10 border border-secondary-container/50 rounded-xl backdrop-blur-md shadow-[0_0_10px_rgba(0,227,253,0.2)] hover:shadow-[0_0_20px_rgba(0,227,253,0.6)] hover:bg-secondary-container/30 hover:-translate-y-2 hover:-rotate-6 transition-all duration-300 cursor-default relative overflow-hidden group flex items-center justify-center" style={{ animation: "float-chip 3.5s ease-in-out infinite 0.5s" }}>
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1s_forwards]"></span>
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/go/go-original.svg" alt="Go" className="w-full h-full object-contain drop-shadow-md" />
                </div>
                <div className="w-12 h-12 p-2 bg-tertiary/10 border border-tertiary/50 rounded-xl backdrop-blur-md shadow-[0_0_10px_rgba(255,173,228,0.2)] hover:shadow-[0_0_20px_rgba(255,173,228,0.6)] hover:bg-tertiary/30 hover:-translate-y-2 hover:rotate-6 transition-all duration-300 cursor-default relative overflow-hidden group flex items-center justify-center" style={{ animation: "float-chip 4.2s ease-in-out infinite 0.2s" }}>
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1s_forwards]"></span>
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/mysql/mysql-original.svg" alt="MySQL" className="w-full h-full object-contain drop-shadow-md" />
                </div>
                <div className="w-12 h-12 p-2 bg-primary/10 border border-primary/50 rounded-xl backdrop-blur-md shadow-[0_0_10px_rgba(210,187,255,0.2)] hover:shadow-[0_0_20px_rgba(210,187,255,0.6)] hover:bg-primary/30 hover:-translate-y-2 hover:-rotate-6 transition-all duration-300 cursor-default relative overflow-hidden group flex items-center justify-center" style={{ animation: "float-chip 3.8s ease-in-out infinite 0.8s" }}>
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1s_forwards]"></span>
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/postgresql/postgresql-original.svg" alt="PostgreSQL" className="w-full h-full object-contain drop-shadow-md" />
                </div>
                <div className="w-12 h-12 p-2 bg-secondary-container/10 border border-secondary-container/50 rounded-xl backdrop-blur-md shadow-[0_0_10px_rgba(0,227,253,0.2)] hover:shadow-[0_0_20px_rgba(0,227,253,0.6)] hover:bg-secondary-container/30 hover:-translate-y-2 hover:rotate-6 transition-all duration-300 cursor-default relative overflow-hidden group flex items-center justify-center" style={{ animation: "float-chip 4.5s ease-in-out infinite 0.1s" }}>
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1s_forwards]"></span>
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/docker/docker-original.svg" alt="Docker" className="w-full h-full object-contain drop-shadow-md" />
                </div>
                <div className="w-12 h-12 p-2 bg-tertiary/10 border border-tertiary/50 rounded-xl backdrop-blur-md shadow-[0_0_10px_rgba(255,173,228,0.2)] hover:shadow-[0_0_20px_rgba(255,173,228,0.6)] hover:bg-tertiary/30 hover:-translate-y-2 hover:-rotate-6 transition-all duration-300 cursor-default relative overflow-hidden group flex items-center justify-center" style={{ animation: "float-chip 3.6s ease-in-out infinite 0.6s" }}>
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1s_forwards]"></span>
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/linux/linux-original.svg" alt="Linux" className="w-full h-full object-contain drop-shadow-md" />
                </div>
                <div className="w-12 h-12 p-2 bg-primary/10 border border-primary/50 rounded-xl backdrop-blur-md shadow-[0_0_10px_rgba(210,187,255,0.2)] hover:shadow-[0_0_20px_rgba(210,187,255,0.6)] hover:bg-primary/30 hover:-translate-y-2 hover:rotate-6 transition-all duration-300 cursor-default relative overflow-hidden group flex items-center justify-center" style={{ animation: "float-chip 4.1s ease-in-out infinite 0.3s" }}>
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1s_forwards]"></span>
                  <span className="material-symbols-outlined text-primary-fixed text-3xl drop-shadow-md">public</span>
                </div>
                <div className="w-12 h-12 p-2 bg-secondary-container/10 border border-secondary-container/50 rounded-xl backdrop-blur-md shadow-[0_0_10px_rgba(0,227,253,0.2)] hover:shadow-[0_0_20px_rgba(0,227,253,0.6)] hover:bg-secondary-container/30 hover:-translate-y-2 hover:-rotate-6 transition-all duration-300 cursor-default relative overflow-hidden group flex items-center justify-center" style={{ animation: "float-chip 3.9s ease-in-out infinite 0.7s" }}>
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1s_forwards]"></span>
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/php/php-original.svg" alt="PHP" className="w-full h-full object-contain drop-shadow-md" />
                </div>
                <div className="w-12 h-12 p-2 bg-tertiary/10 border border-tertiary/50 rounded-xl backdrop-blur-md shadow-[0_0_10px_rgba(255,173,228,0.2)] hover:shadow-[0_0_20px_rgba(255,173,228,0.6)] hover:bg-tertiary/30 hover:-translate-y-2 hover:rotate-6 transition-all duration-300 cursor-default relative overflow-hidden group flex items-center justify-center" style={{ animation: "float-chip 4.3s ease-in-out infinite 0.4s" }}>
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1s_forwards]"></span>
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/javascript/javascript-original.svg" alt="JS" className="w-full h-full object-contain drop-shadow-md" />
                </div>
                <div className="w-12 h-12 p-2 bg-primary/10 border border-primary/50 rounded-xl backdrop-blur-md shadow-[0_0_10px_rgba(210,187,255,0.2)] hover:shadow-[0_0_20px_rgba(210,187,255,0.6)] hover:bg-primary/30 hover:-translate-y-2 hover:-rotate-6 transition-all duration-300 cursor-default relative overflow-hidden group flex items-center justify-center" style={{ animation: "float-chip 3.7s ease-in-out infinite 0.9s" }}>
                  <span className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -translate-x-full group-hover:animate-[shimmer_1s_forwards]"></span>
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/react/react-original.svg" alt="React" className="w-full h-full object-contain drop-shadow-md" />
                </div>
              </div>
            </div>

            <div className="border-l-4 border-error pl-4 my-6 bg-error/10 py-3 rounded-r-lg shadow-[inset_0_0_20px_rgba(255,180,171,0.1)] relative overflow-hidden">
              <div className="absolute inset-0 bg-gradient-to-r from-error/20 to-transparent"></div>
              <span className="text-error font-bold drop-shadow-[0_0_5px_rgba(255,180,171,0.8)] relative z-10">WARNING:</span> <span className="relative z-10">UNAUTHORIZED ACCESS DETECTED. <br />
                TRACE ROUTE FAILED. ORIGIN: UNKNOWN.</span>
            </div>
            <div className="flex items-center gap-2 mt-4 text-primary-fixed animate-pulse">
              <span className="text-secondary-container font-bold">&gt;</span> <span className="w-3 h-4 bg-secondary-container inline-block shadow-[0_0_8px_rgba(0,227,253,0.8)]"></span>
            </div>
          </div>
        </div>

        {/* System Status Widgets (Right Column, span 4) */}
        <div className="md:col-span-4 flex flex-col gap-6">
          {/* GitHub Contributions */}
          <div className="rounded-xl p-5 hud-panel relative overflow-hidden flex-1 flex flex-col items-center justify-center min-h-[300px]">
            <div className="absolute inset-0 bg-gradient-to-b from-primary/5 to-transparent pointer-events-none"></div>
            <div className="font-label-caps text-[10px] text-primary absolute top-4 right-6 opacity-80">[GITHUB // CONTRIBUTIONS]</div>
            <h3 className="font-headline-lg text-[20px] text-on-surface mb-6 flex items-center gap-2 relative z-10 self-start">
              <span className="material-symbols-outlined text-primary drop-shadow-[0_0_5px_rgba(210,187,255,0.6)]">commit</span>
              ACTIVITY
            </h3>
            
            <div className="relative z-10 w-full overflow-x-auto pb-4 custom-scrollbar flex justify-center">
              <GitHubCalendar 
                username="Arinaldi779" 
                colorScheme="dark"
                theme={{
                  light: ['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353'],
                  dark: ['#161b22', '#0e4429', '#006d32', '#26a641', '#39d353'],
                }}
              />
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
