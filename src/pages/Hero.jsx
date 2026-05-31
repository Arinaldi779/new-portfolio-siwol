export default function Hero() {
  return (
    <div className="bg-background text-on-surface font-body-md min-h-screen overflow-hidden relative selection:bg-secondary/30 selection:text-secondary">
      {/* Background Terminal Text Simulation */}
      <div className="absolute inset-0 overflow-hidden opacity-20 pointer-events-none flex flex-col justify-end p-4 font-terminal-code text-terminal-code text-secondary-fixed-dim z-0">
        <div className="whitespace-nowrap opacity-50">&gt; INITIALIZING KERNEL_CONNECT... OK</div>
        <div className="whitespace-nowrap opacity-60">&gt; BYPASSING FIREWALL PROXY... DONE</div>
        <div className="whitespace-nowrap opacity-70">&gt; ESTABLISHING HANDSHAKE PROTOCOL... DONE</div>
        <div className="whitespace-nowrap opacity-80 text-primary-fixed-dim">&gt; EXECUTING PAYLOAD: SW_INFILTRATION.EXE</div>
        <div className="whitespace-nowrap opacity-90">&gt; DECRYPTING MAINFRAME SECTORS... [76% COMPLETE]</div>
        <div className="whitespace-nowrap">&gt; DECRYPTING MAINFRAME SECTORS... [89% COMPLETE]</div>
        <div className="whitespace-nowrap">&gt; DECRYPTING MAINFRAME SECTORS... [99% COMPLETE]</div>
      </div>
      {/* Holographic Blur & Animated Grid */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,_var(--tw-gradient-stops))] from-primary-container/20 via-background/90 to-background pointer-events-none z-0"></div>
      <div className="absolute bottom-0 w-full h-[60vh] overflow-hidden pointer-events-none z-0 opacity-40">
        <div className="cyber-grid absolute w-[200%] h-[200%] left-[-50%] top-[0%]"></div>
      </div>
      {/* Scanlines Overlay */}
      <div className="scanlines"></div>
      {/* Main Content Canvas */}
      <main className="relative z-20 w-full h-full flex items-center justify-center p-margin-mobile md:p-margin-desktop min-h-screen floaty">
        <div className="w-full max-w-[1400px] grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Left Column: Identity & Actions */}
          <div className="flex flex-col gap-6 text-left">
            <div className="inline-flex items-center gap-2 text-secondary-fixed-dim font-label-caps text-label-caps bg-surface-container/30 px-4 py-2 border border-secondary/20 backdrop-blur-md w-fit rounded">
              <span className="w-2 h-2 rounded-full bg-secondary-container animate-pulse shadow-[0_0_8px_var(--secondary-container)]"></span>
              <span>SYSTEM ENGINEER // DIGITAL ARCHITECT</span>
            </div>
            <h1 className="font-display-lg text-display-lg text-on-primary-container leading-tight drop-shadow-[0_0_15px_rgba(210,187,255,0.4)] chromatic-aberration uppercase tracking-tighter">
              SURYA_<br /><span className="text-secondary">ARINALDI</span>
            </h1>
            <p className="font-terminal-code text-on-surface-variant max-w-xl text-lg border-l-2 border-primary-container pl-4">
              Building APIs, infrastructures, and spatial systems inside a futuristic cyber ecosystem. <br />
              <span className="text-secondary/70 italic mt-2 block">&gt; Reality is just another system to exploit.</span>
            </p>
            {/* Action Buttons */}
            <div className="mt-8 flex flex-col sm:flex-row gap-4">
              <a href="#console" className="neon-border group relative px-8 py-4 bg-background border border-secondary text-secondary font-label-caps text-label-caps uppercase tracking-wider overflow-hidden rounded backdrop-blur-md transition-all duration-300 hover:text-background hover:bg-secondary cursor-pointer active:scale-95 inline-block text-center">
                <div className="relative z-10 flex items-center gap-2 justify-center">
                  <span className="material-symbols-outlined text-lg">terminal</span>
                  INITIALIZE SYSTEM
                </div>
              </a>
              <a href="#projects" className="neon-border group relative px-8 py-4 bg-primary-container/10 border border-primary text-primary font-label-caps text-label-caps uppercase tracking-wider overflow-hidden rounded backdrop-blur-md transition-all duration-300 hover:bg-primary-container hover:text-on-primary-container cursor-pointer active:scale-95 inline-block text-center">
                <div className="relative z-10 flex items-center gap-2 justify-center">
                  <span className="material-symbols-outlined text-lg">folder_data</span>
                  VIEW PROJECTS
                </div>
              </a>
              <a href="https://github.com/Arinaldi779" target="_blank" rel="noreferrer" className="group relative p-4 bg-transparent border border-outline-variant text-on-surface-variant overflow-hidden rounded backdrop-blur-md transition-all duration-300 hover:border-tertiary hover:bg-tertiary/10 cursor-pointer active:scale-95 inline-flex items-center justify-center">
                <div className="relative z-10 flex items-center justify-center">
                  <img src="https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/github/github-original.svg" alt="GitHub" className="w-6 h-6 invert opacity-70 group-hover:opacity-100 transition-opacity drop-shadow-[0_0_8px_rgba(255,255,255,0.5)]" />
                </div>
              </a>
            </div>
          </div>
          {/* Right Column: Holographic Scene */}
          <div className="relative w-full h-[500px] flex items-center justify-center floaty-delayed hologram-cube-container hidden lg:flex">
            {/* Floating Particles */}
            <div className="absolute inset-0 pointer-events-none">
              <div className="absolute top-[20%] left-[20%] w-2 h-2 bg-secondary rounded-sm animate-pulse shadow-[0_0_10px_var(--secondary)]"></div>
              <div className="absolute top-[60%] left-[10%] w-1 h-1 bg-primary rounded-sm animate-ping shadow-[0_0_10px_var(--primary)]"></div>
              <div className="absolute top-[30%] right-[20%] w-3 h-3 bg-tertiary rounded-sm animate-pulse shadow-[0_0_10px_var(--tertiary)]" style={{ animationDuration: '3s' }}></div>
              <div className="absolute bottom-[20%] right-[30%] w-1.5 h-1.5 bg-secondary rounded-sm animate-pulse shadow-[0_0_10px_var(--secondary)]" style={{ animationDuration: '1.5s' }}></div>
            </div>
            {/* Central Hologram Cube */}
            <div className="hologram-cube">
              <div className="cube-face cube-front flex items-center justify-center text-secondary/50 font-terminal-code text-xs">SYS_01</div>
              <div className="cube-face cube-back"></div>
              <div className="cube-face cube-right flex items-center justify-center text-secondary/50 font-terminal-code text-xs">DAT_99</div>
              <div className="cube-face cube-left"></div>
              <div className="cube-face cube-top"></div>
              <div className="cube-face cube-bottom flex items-center justify-center">
                <div className="w-full h-full bg-secondary/20 blur-xl"></div>
              </div>
              {/* Inner glowing core */}
              <div className="absolute inset-0 m-auto w-12 h-12 bg-primary-container rounded-full blur-xl animate-pulse"></div>
              <div className="absolute inset-0 m-auto w-8 h-8 border border-secondary rotate-45 animate-spin"></div>
            </div>
            {/* Decorative Data Rings */}
            <div className="absolute inset-0 m-auto w-[300px] h-[300px] rounded-full border border-primary/20 border-dashed animate-[spin_20s_linear_infinite] pointer-events-none"></div>
            <div className="absolute inset-0 m-auto w-[400px] h-[400px] rounded-full border border-secondary/10 border-dotted animate-[spin_30s_linear_infinite_reverse] pointer-events-none"></div>
          </div>
        </div>
        {/* Decorative UI Elements */}
        <div className="absolute bottom-margin-desktop left-margin-desktop font-terminal-code text-terminal-code text-outline-variant flex flex-col gap-1 hidden md:flex z-20">
          <span>[LAT]: 45.9281 N</span>
          <span>[LON]: 11.2390 E</span>
          <span>[NODE]: SW-00</span>
        </div>
        <div className="absolute bottom-margin-desktop right-margin-desktop hidden md:flex gap-2 z-20">
          <div className="w-10 h-10 border border-secondary/30 flex items-center justify-center text-secondary/50 backdrop-blur-sm transition-colors hover:bg-secondary/10 hover:text-secondary cursor-crosshair">
            <span className="material-symbols-outlined text-sm">wifi_tethering</span>
          </div>
          <div className="w-10 h-10 border border-primary/30 flex items-center justify-center text-primary/50 backdrop-blur-sm bg-primary/10 transition-colors hover:bg-primary/20 hover:text-primary cursor-crosshair">
            <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>security</span>
          </div>
        </div>
      </main>
    </div>
  );
}
