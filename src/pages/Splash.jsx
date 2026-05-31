import { Link } from 'react-router-dom';

export default function Splash() {
  return (
    <div className="bg-background text-on-surface font-body-md h-screen overflow-hidden relative">
      {/* Background Terminal Text Simulation */}
      <div className="absolute inset-0 overflow-hidden opacity-20 pointer-events-none flex flex-col justify-end p-4 font-terminal-code text-terminal-code text-secondary-fixed-dim">
        <div className="whitespace-nowrap opacity-50">&gt; INITIALIZING KERNEL_CONNECT... OK</div>
        <div className="whitespace-nowrap opacity-60">&gt; BYPASSING FIREWALL PROXY... DONE</div>
        <div className="whitespace-nowrap opacity-70">&gt; ESTABLISHING HANDSHAKE PROTOCOL... DONE</div>
        <div className="whitespace-nowrap opacity-80 text-primary-fixed-dim">&gt; EXECUTING PAYLOAD: SW_INFILTRATION.EXE</div>
        <div className="whitespace-nowrap opacity-90">&gt; DECRYPTING MAINFRAME SECTORS... [76% COMPLETE]</div>
        <div className="whitespace-nowrap">&gt; DECRYPTING MAINFRAME SECTORS... [89% COMPLETE]</div>
        <div className="whitespace-nowrap">&gt; DECRYPTING MAINFRAME SECTORS... [99% COMPLETE]</div>
      </div>
      {/* Scanlines Overlay */}
      <div className="scanlines"></div>
      
      {/* Main Content Canvas */}
      <main className="relative z-20 w-full h-full flex flex-col items-center justify-center p-margin-mobile md:p-margin-desktop">
        {/* System Status Header */}
        <div className="absolute top-10 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2">
          <h1 className="font-headline-lg text-headline-lg text-primary drop-shadow-[0_0_8px_rgba(210,187,255,0.8)] uppercase tracking-widest chromatic-aberration" data-text="NEO_KOSMOS_OS">NEO_KOSMOS_OS</h1>
          <div className="flex items-center gap-2 text-secondary-fixed-dim font-label-caps text-label-caps bg-surface-container/50 px-4 py-1 rounded-full border border-secondary/20 backdrop-blur-md">
            <span className="w-2 h-2 rounded-full bg-secondary-container animate-pulse shadow-[0_0_8px_var(--secondary-container)]"></span>
            <span>SYSTEM BREACH IN PROGRESS</span>
          </div>
        </div>
        {/* Central Progress HUD */}
        <div className="relative w-80 h-80 flex items-center justify-center mt-10">
          <div className="absolute inset-0 rounded-full border border-primary/20 border-dashed animate-[spin_20s_linear_infinite]"></div>
          <div className="absolute inset-4 rounded-full border-2 border-secondary/10 border-dotted animate-[spin_15s_linear_infinite_reverse]"></div>
          <svg className="absolute inset-0 w-full h-full -rotate-90 transform" viewBox="0 0 100 100">
            <circle className="text-surface-variant/50" cx="50" cy="50" fill="none" r="45" stroke="currentColor" strokeWidth="2"></circle>
            <circle className="text-primary-container" cx="50" cy="50" fill="none" r="45" stroke="currentColor" strokeDasharray="283" strokeDashoffset="10" strokeWidth="4"></circle>
          </svg>
          <div className="relative z-10 flex flex-col items-center bg-surface-container-lowest/80 backdrop-blur-xl w-48 h-48 rounded-full border border-primary/30 shadow-[0_0_30px_rgba(124,58,237,0.2)] justify-center">
            <span className="material-symbols-outlined text-4xl text-secondary-container mb-2" style={{ fontVariationSettings: "'FILL' 1" }}>terminal</span>
            <div className="font-display-lg text-display-lg text-on-primary-container leading-none chromatic-aberration relative glitch-text" data-text="99%">
              99%
            </div>
            <div className="font-terminal-code text-terminal-code text-secondary mt-1 uppercase text-center max-w-[120px] leading-tight">
              DECRYPTION<br />STATUS
            </div>
          </div>
        </div>
        {/* Access Prompt & Action */}
        <div className="mt-16 flex flex-col items-center gap-6 z-30">
          <div className="font-headline-lg text-headline-lg-mobile text-secondary-fixed-dim uppercase tracking-widest text-center">
            &gt; ACCESS GRANTED <span className="animate-pulse">_</span>
          </div>
          <Link to="/home" className="group relative px-8 py-4 bg-primary-container/20 border border-primary text-primary font-label-caps text-label-caps uppercase tracking-wider overflow-hidden rounded-md backdrop-blur-md transition-all duration-300 hover:bg-primary-container hover:text-on-primary-container hover:shadow-[0_0_20px_rgba(124,58,237,0.6)] hover:border-transparent cursor-pointer active:scale-95 inline-block">
            <div className="absolute inset-0 bg-secondary/20 translate-x-[-100%] group-hover:translate-x-[100%] transition-transform duration-700 ease-in-out pointer-events-none"></div>
            <div className="relative z-10 flex items-center gap-2">
              <span className="material-symbols-outlined" style={{ fontVariationSettings: "'FILL' 1" }}>login</span>
              ENTER SYSTEM
            </div>
            <div className="absolute inset-0 border border-secondary opacity-0 group-hover:opacity-100 group-hover:scale-105 transition-all duration-300 pointer-events-none"></div>
          </Link>
        </div>
        {/* Decorative UI Elements */}
        <div className="absolute bottom-margin-desktop left-margin-desktop font-terminal-code text-terminal-code text-outline-variant flex flex-col gap-1 hidden md:flex">
          <span>[LAT]: 45.9281 N</span>
          <span>[LON]: 11.2390 E</span>
          <span>[NODE]: SW-00</span>
        </div>
        <div className="absolute bottom-margin-desktop right-margin-desktop hidden md:flex gap-2">
          <div className="w-10 h-10 border border-secondary/30 flex items-center justify-center text-secondary/50 backdrop-blur-sm">
            <span className="material-symbols-outlined text-sm">wifi_tethering</span>
          </div>
          <div className="w-10 h-10 border border-primary/30 flex items-center justify-center text-primary/50 backdrop-blur-sm bg-primary/10">
            <span className="material-symbols-outlined text-sm" style={{ fontVariationSettings: "'FILL' 1" }}>security</span>
          </div>
        </div>
      </main>
    </div>
  );
}
