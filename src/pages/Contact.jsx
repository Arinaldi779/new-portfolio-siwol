export default function Contact() {
  return (
    <div className="flex-1 w-full h-full relative z-10 flex flex-col max-w-[1600px] mx-auto">
      <div className="mb-6 flex items-center gap-3">
        <div className="h-1 w-12 bg-secondary rounded-full shadow-[0_0_8px_rgba(0,227,253,0.8)]"></div>
        <h1 className="font-headline-lg-mobile md:text-headline-lg text-primary uppercase tracking-widest">Secure Channel</h1>
      </div>
      <div className="grid grid-cols-1 xl:grid-cols-3 gap-6 lg:gap-8 flex-1">
        {/* Terminal Interface Panel */}
        <div className="xl:col-span-2 flex flex-col bg-surface-container/60 backdrop-blur-xl border border-primary/30 rounded-lg shadow-[0_0_20px_rgba(124,58,237,0.15)] relative overflow-hidden h-[600px] md:h-[700px]">
          {/* HUD Decorators */}
          <div className="absolute top-0 left-0 w-8 h-8 border-t-2 border-l-2 border-secondary-container rounded-tl-lg opacity-50"></div>
          <div className="absolute top-0 right-0 w-8 h-8 border-t-2 border-r-2 border-secondary-container rounded-tr-lg opacity-50"></div>
          <div className="absolute bottom-0 left-0 w-8 h-8 border-b-2 border-l-2 border-secondary-container rounded-bl-lg opacity-50"></div>
          <div className="absolute bottom-0 right-0 w-8 h-8 border-b-2 border-r-2 border-secondary-container rounded-br-lg opacity-50"></div>
          {/* Panel Header */}
          <div className="bg-surface-variant/80 border-b border-outline-variant px-4 py-3 flex justify-between items-center z-10">
            <div className="flex items-center gap-2">
              <span className="material-symbols-outlined text-secondary text-sm">lock</span>
              <span className="font-label-caps text-label-caps text-secondary uppercase tracking-wider">[SYS_COMMS // ENCRYPTED_LINK]</span>
            </div>
            <div className="flex gap-2">
              <div className="w-3 h-3 rounded-full bg-error/80"></div>
              <div className="w-3 h-3 rounded-full bg-tertiary/80"></div>
              <div className="w-3 h-3 rounded-full bg-primary/80"></div>
            </div>
          </div>
          {/* Terminal Output Area */}
          <div className="flex-1 p-6 overflow-y-auto font-terminal-code text-terminal-code text-on-surface-variant flex flex-col gap-4">
            <div className="text-secondary opacity-70">Establishing secure connection...</div>
            <div className="text-secondary opacity-70">Handshake complete. RSA 4096-bit encryption active.</div>
            <div className="text-secondary opacity-70">Waiting for incoming transmission...</div>
            <div className="mt-4 p-4 border-l-2 border-tertiary bg-surface-container-high/50 relative">
              <div className="absolute -left-[5px] top-4 w-2 h-2 bg-tertiary rounded-full shadow-[0_0_8px_rgba(255,173,228,0.8)]"></div>
              <span className="text-tertiary-fixed font-bold">[INCOMING]</span> <span className="opacity-90">Agent 04: The package is secured. Awaiting extraction coordinates.</span>
            </div>
            <div className="p-4 border-l-2 border-primary bg-surface-container-high/50 relative ml-8">
              <div className="absolute -left-[5px] top-4 w-2 h-2 bg-primary rounded-full shadow-[0_0_8px_rgba(210,187,255,0.8)]"></div>
              <span className="text-primary-fixed-dim font-bold">[SYSTEM]</span> <span className="opacity-90">Coordinates validating... Standby.</span>
            </div>
          </div>
          {/* Terminal Input Area */}
          <div className="p-4 border-t border-primary/20 bg-surface-container-highest/80 z-10">
            <form className="flex flex-col gap-4">
              <div className="flex items-center gap-2 font-terminal-code text-terminal-code">
                <span className="text-secondary-container">root@silverwolf:~#</span>
                <span className="text-primary">send_msg</span>
                <span className="text-outline-variant">--target agent_04</span>
              </div>
              <div className="flex flex-col md:flex-row gap-4">
                <input className="flex-1 bg-surface-container-lowest/50 border border-outline-variant/50 focus:border-secondary-container focus:ring-1 focus:ring-secondary-container rounded p-3 font-terminal-code text-terminal-code text-on-surface placeholder:text-outline outline-none transition-all" placeholder="Enter transmission data..." type="text" />
                <button className="bg-primary-container/20 border border-primary text-primary hover:bg-primary-container/50 hover:text-primary-fixed transition-all duration-300 font-label-caps text-label-caps py-3 px-8 text-center uppercase tracking-wider rounded whitespace-nowrap" type="button">
                  Transmit Data
                </button>
              </div>
            </form>
          </div>
        </div>
        {/* Network Nodes Sidebar */}
        <div className="flex flex-col gap-6 h-full">
          <div className="bg-surface-container/60 backdrop-blur-xl border border-secondary/20 rounded-lg p-6 shadow-[0_0_15px_rgba(0,227,253,0.1)]">
            <h2 className="font-label-caps text-label-caps text-secondary mb-4 uppercase tracking-widest border-b border-secondary/20 pb-2">Network Nodes</h2>
            <div className="grid grid-cols-2 gap-4">
              <div className="group relative flex flex-col items-center justify-center p-6 border border-outline-variant/50 rounded bg-surface-container-low/50 hover:border-secondary hover:bg-secondary/10 transition-all cursor-pointer overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-secondary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <span className="material-symbols-outlined text-3xl text-on-surface-variant group-hover:text-secondary mb-2 transition-colors">language</span>
                <span className="font-label-caps text-label-caps text-on-surface-variant group-hover:text-secondary transition-colors">Global Net</span>
              </div>
              <div className="group relative flex flex-col items-center justify-center p-6 border border-outline-variant/50 rounded bg-surface-container-low/50 hover:border-primary hover:bg-primary/10 transition-all cursor-pointer overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-primary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <span className="material-symbols-outlined text-3xl text-on-surface-variant group-hover:text-primary mb-2 transition-colors">hub</span>
                <span className="font-label-caps text-label-caps text-on-surface-variant group-hover:text-primary transition-colors">Dark Hub</span>
              </div>
              <div className="group relative flex flex-col items-center justify-center p-6 border border-outline-variant/50 rounded bg-surface-container-low/50 hover:border-tertiary hover:bg-tertiary/10 transition-all cursor-pointer overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-tertiary/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <span className="material-symbols-outlined text-3xl text-on-surface-variant group-hover:text-tertiary mb-2 transition-colors">alternate_email</span>
                <span className="font-label-caps text-label-caps text-on-surface-variant group-hover:text-tertiary transition-colors">Direct Pings</span>
              </div>
              <div className="group relative flex flex-col items-center justify-center p-6 border border-outline-variant/50 rounded bg-surface-container-low/50 hover:border-secondary-container hover:bg-secondary-container/10 transition-all cursor-pointer overflow-hidden">
                <div className="absolute inset-0 bg-gradient-to-br from-secondary-container/5 to-transparent opacity-0 group-hover:opacity-100 transition-opacity"></div>
                <span className="material-symbols-outlined text-3xl text-on-surface-variant group-hover:text-secondary-container mb-2 transition-colors">share</span>
                <span className="font-label-caps text-label-caps text-on-surface-variant group-hover:text-secondary-container transition-colors">Data Share</span>
              </div>
            </div>
          </div>
          {/* Status Readout */}
          <div className="bg-surface-container/60 backdrop-blur-xl border border-tertiary/20 rounded-lg p-6 flex-1 flex flex-col justify-end relative overflow-hidden">
            <div className="absolute top-0 right-0 w-32 h-32 bg-tertiary/5 rounded-full blur-2xl -mr-10 -mt-10"></div>
            <div className="font-label-caps text-label-caps text-outline uppercase tracking-wider mb-2">Signal Strength</div>
            <div className="flex gap-1 mb-4">
              <div className="h-8 w-4 bg-tertiary/80 rounded-sm shadow-[0_0_5px_rgba(255,173,228,0.5)]"></div>
              <div className="h-8 w-4 bg-tertiary/80 rounded-sm shadow-[0_0_5px_rgba(255,173,228,0.5)]"></div>
              <div className="h-8 w-4 bg-tertiary/80 rounded-sm shadow-[0_0_5px_rgba(255,173,228,0.5)]"></div>
              <div className="h-8 w-4 bg-tertiary/40 rounded-sm"></div>
              <div className="h-8 w-4 bg-surface-variant rounded-sm"></div>
            </div>
            <div className="font-terminal-code text-terminal-code text-on-surface opacity-80 text-sm">
              &gt; Routing via proxy 7... <br />
              &gt; Encryption overhead: 12% <br />
              &gt; Integrity verified.
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
