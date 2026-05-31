export default function Layout({ children }) {
  return (
    <>
      {/* Background Particles */}
      <div className="fixed inset-0 pointer-events-none z-0 overflow-hidden">
        <div className="absolute top-[15%] left-[25%] w-3 h-3 bg-secondary-container rounded-full blur-[4px] particle-1"></div>
        <div className="absolute top-[60%] left-[85%] w-2 h-2 bg-primary rounded-full blur-[2px] particle-2"></div>
        <div className="absolute top-[80%] left-[10%] w-4 h-4 bg-tertiary-container rounded-full blur-[6px] particle-3"></div>
        <div className="absolute top-[30%] left-[75%] w-1.5 h-1.5 bg-secondary rounded-full blur-[1px] particle-1" style={{ animationDelay: '-3s' }}></div>
        <div className="absolute top-[85%] left-[45%] w-2.5 h-2.5 bg-primary-fixed rounded-full blur-[3px] particle-2" style={{ animationDelay: '-5s' }}></div>
      </div>

      {/* Unified TopAppBar */}
      <header className="fixed top-0 w-full z-50 flex flex-wrap justify-between items-center px-margin-mobile lg:px-margin-desktop py-4 bg-[#0a0d17]/80 backdrop-blur-xl border-b border-primary/30 shadow-[0_4px_30px_rgba(124,58,237,0.15)]">
        <div className="flex items-center gap-6">
          <div className="font-headline-lg-mobile text-[20px] md:text-[24px] text-primary-fixed-dim drop-shadow-[0_0_10px_rgba(210,187,255,0.8)] hidden sm:block">My Portfolio</div>
          <div className="flex items-center gap-3 bg-surface-container-high/40 rounded-full pr-4 pl-1 py-1 border border-secondary-container/30 shadow-[0_0_15px_rgba(0,227,253,0.1)]">
            <div className="w-10 h-10 rounded-full border border-secondary-container p-0.5 relative group cursor-pointer">
              <div className="absolute inset-0 rounded-full border-t border-primary animate-[spin_4s_linear_infinite] transition-all"></div>
              <img alt="Silver Wolf Avatar" className="w-full h-full rounded-full object-cover filter contrast-125 saturate-150" src="https://lh3.googleusercontent.com/aida-public/AB6AXuCewQ8tUNRf5AEWkZWs5X8xBqAS3W_6C_7dH2Bkijlr2WxtNbknQWQoXXiqn6aZauiSFeKrs_jl10vTEp7tcUguP_PZODosJyXTNC_hGwBp_ydzCFRqdPHZ5PtX1ca5MlhZFX5AiWd7dH8M3emnQfkVB29jsmq68m8ohPzrQLX_D7RzH8zy80URSGqmLDCzo6NG21bTHT7XH_QR96uZqFlZo2_14iXw3Uqf_-8yoQzmOsaMWoWXnskcm0-LbOaRgh7U0nsue1siccmc" />
            </div>
            <div className="flex flex-col">
              <div className="font-headline-lg text-[12px] text-primary-fixed leading-tight drop-shadow-[0_0_5px_rgba(210,187,255,0.5)]">USER_ID: 7611</div>
              <div className="font-terminal-code text-[10px] uppercase text-secondary-fixed-dim">STATUS: INFILTRATING</div>
            </div>
          </div>
        </div>

        <div className="hidden lg:flex items-center gap-1">
          <a href="#console" className="px-4 py-2 font-terminal-code text-[14px] uppercase flex items-center gap-2 transition-all duration-300 ease-in-out cursor-pointer text-on-surface-variant hover:text-secondary hover:bg-surface-variant/20 hover:border-b-2 hover:border-primary group">
            <span className="material-symbols-outlined text-[18px] group-hover:text-primary transition-colors">terminal</span>
            <span>CONSOLE</span>
          </a>
          <a href="#projects" className="px-4 py-2 font-terminal-code text-[14px] uppercase flex items-center gap-2 transition-all duration-300 ease-in-out cursor-pointer text-on-surface-variant hover:text-secondary hover:bg-surface-variant/20 hover:border-b-2 hover:border-primary group">
            <span className="material-symbols-outlined text-[18px] group-hover:text-primary transition-colors">storage</span>
            <span>DATABASE</span>
          </a>
          <a href="#contact" className="px-4 py-2 font-terminal-code text-[14px] uppercase flex items-center gap-2 transition-all duration-300 ease-in-out cursor-pointer text-on-surface-variant hover:text-secondary hover:bg-surface-variant/20 hover:border-b-2 hover:border-primary group">
            <span className="material-symbols-outlined text-[18px] group-hover:text-primary transition-colors">forum</span>
            <span>COMMS</span>
          </a>
        </div>

        <div className="flex items-center gap-4">
          <button className="hidden md:flex py-1.5 px-3 bg-background/40 backdrop-blur-sm border border-error/50 text-error hover:text-on-error hover:bg-error hover:border-error hover:shadow-[0_0_20px_rgba(255,180,171,0.4)] transition-all duration-400 font-label-caps text-[12px] items-center gap-2 relative overflow-hidden group rounded">
            <span className="material-symbols-outlined text-[16px] relative z-10">power_settings_new</span>
            <span className="relative z-10">TERMINATE</span>
          </button>
          <div className="flex lg:hidden gap-3">
            <span className="material-symbols-outlined text-primary cursor-pointer active:scale-95 hover:animate-pulse hover:bg-primary-container/30 hover:text-primary-fixed transition-all duration-300 rounded p-1">settings_input_component</span>
            <span className="material-symbols-outlined text-primary cursor-pointer active:scale-95 hover:animate-pulse hover:bg-primary-container/30 hover:text-primary-fixed transition-all duration-300 rounded p-1">terminal</span>
          </div>
        </div>
      </header>

      {/* Main Content Canvas */}
      <main className="relative z-10 pt-28 pb-24 lg:pt-32 lg:px-margin-desktop lg:pb-margin-desktop min-h-screen px-margin-mobile">
        {children}
      </main>

      {/* BottomNavBar (Mobile) */}
      <nav className="lg:hidden fixed bottom-0 left-0 w-full z-50 flex justify-around items-center px-4 py-2 border-t border-primary/30 bg-background/60 backdrop-blur-xl shadow-[0_-8px_30px_rgba(124,58,237,0.3)] rounded-t-2xl">
        <a href="#console" className="flex flex-col items-center justify-center rounded-xl p-2 active:scale-90 transition-all duration-300 text-outline hover:text-primary-fixed hover:-translate-y-1">
          <span className="material-symbols-outlined text-[24px]">grid_view</span>
          <span className="font-label-caps text-[10px] mt-1">CORE</span>
        </a>
        <a href="#projects" className="flex flex-col items-center justify-center rounded-xl p-2 active:scale-90 transition-all duration-300 text-outline hover:text-primary-fixed hover:-translate-y-1">
          <span className="material-symbols-outlined text-[24px]">folder_open</span>
          <span className="font-label-caps text-[10px] mt-1">FILES</span>
        </a>
        <a href="#contact" className="flex flex-col items-center justify-center rounded-xl p-2 active:scale-90 transition-all duration-300 text-outline hover:text-primary-fixed hover:-translate-y-1">
          <span className="material-symbols-outlined text-[24px]">chat_bubble</span>
          <span className="font-label-caps text-[10px] mt-1">MSG</span>
        </a>
      </nav>

      {/* Back to Top FAB */}
      <a href="#hero" className="fixed bottom-20 lg:bottom-12 right-6 lg:right-12 z-50 p-4 bg-primary-container/80 backdrop-blur-md border border-primary text-primary-fixed rounded-full shadow-[0_0_20px_rgba(124,58,237,0.4)] hover:scale-110 hover:bg-primary-container transition-all flex items-center justify-center cursor-pointer group">
        <span className="material-symbols-outlined text-[24px] group-hover:-translate-y-1 transition-transform">keyboard_double_arrow_up</span>
      </a>
    </>
  );
}
