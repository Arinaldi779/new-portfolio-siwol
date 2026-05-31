import { useState, useEffect } from 'react';

export default function Projects() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetch('https://api.github.com/users/Arinaldi779/repos?sort=updated&per_page=6')
      .then(response => response.json())
      .then(data => {
        setRepos(data);
        setLoading(false);
      })
      .catch(error => {
        console.error('Error fetching repos:', error);
        setLoading(false);
      });
  }, []);

  return (
    <div className="flex-1 w-full h-full relative z-10">
      {/* Page Header */}
      <header className="mb-12 flex flex-col md:flex-row md:items-end justify-between gap-6 border-b border-primary/20 pb-6 relative">
        {/* Decorative Ghost element */}
        <div className="absolute -left-4 -top-4 w-12 h-12 border-l border-t border-secondary/20 pointer-events-none"></div>
        <div>
          <div className="font-terminal-code text-label-caps text-secondary mb-2 flex items-center gap-2">
            <span className="material-symbols-outlined text-[14px]">folder_special</span>
            [ DIR // ROOT / ARCHIVES ]
          </div>
          <h1 className="font-headline-lg text-headline-lg-mobile md:text-headline-lg text-primary-fixed-dim uppercase tracking-tight">Database Archive</h1>
        </div>
        <div className="font-terminal-code text-terminal-code text-on-surface-variant text-right">
          ENTRIES: <span className="text-secondary">042</span> <br />
          SECURITY_CLEARANCE: <span className="text-error">LEVEL_9</span>
        </div>
      </header>
      <div className="flex flex-col xl:flex-row gap-8">
        {/* Sidebar Filters (HUD Tactical Readout style) */}
        <aside className="w-full xl:w-64 shrink-0 flex flex-col gap-4">
          <div className="font-label-caps text-label-caps text-outline uppercase tracking-widest mb-2 border-b border-outline-variant/30 pb-2">
            REPOSITORY_STATS
          </div>
          <div className="group flex items-center justify-between p-3 border border-secondary/30 bg-surface-container-low/50 transition-all text-left">
            <span className="font-terminal-code text-terminal-code text-secondary group-hover:text-secondary-container">PUBLIC_REPOS</span>
            <span className="font-label-caps text-label-caps text-secondary/50">[ {repos.length} ]</span>
          </div>
          <div className="group flex items-center justify-between p-3 border border-outline-variant/30 bg-surface-container-lowest transition-all text-left">
            <span className="font-terminal-code text-terminal-code text-on-surface-variant group-hover:text-primary">DATA_STREAM</span>
            <span className="font-label-caps text-label-caps text-outline group-hover:text-primary/50">[ LIVE ]</span>
          </div>
          {/* Decorative Status Hex */}
          <div className="mt-8 p-4 border border-tertiary-container/30 bg-tertiary-container/5 relative overflow-hidden flex items-center justify-center">
            <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_center,rgba(189,0,162,0.1)_0%,transparent_70%)]"></div>
            <div className="text-center relative z-10">
              <span className="material-symbols-outlined text-tertiary text-display-lg opacity-80" style={{ fontVariationSettings: "'FILL' 1" }}>hexagon</span>
              <div className="font-label-caps text-label-caps text-tertiary mt-2">SYSTEM_INTEGRITY</div>
              <div className="font-terminal-code text-terminal-code text-on-surface-variant mt-1">OPTIMAL</div>
            </div>
          </div>
        </aside>
        {/* Grid Canvas */}
        <div className="flex-1 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-2 xl:grid-cols-3 gap-panel-gap">
          {loading ? (
            <div className="col-span-full flex items-center justify-center h-[300px] text-primary-fixed font-terminal-code">
              <span className="material-symbols-outlined animate-spin mr-2">sync</span>
              FETCHING_DATA...
            </div>
          ) : (
            repos.map((repo, index) => (
              <div key={repo.id} className="group relative rounded-DEFAULT overflow-hidden h-[300px] border border-primary/20 bg-surface-container-low/60 backdrop-blur-md shadow-[0_0_10px_rgba(124,58,237,0.1)] transition-all hover:shadow-[0_0_20px_rgba(0,227,253,0.3)] hover:border-secondary">
                {/* HUD Metadata Top Bar */}
                <div className="absolute top-0 left-0 w-full px-4 py-2 flex justify-between items-center border-b border-primary/20 bg-surface-container/80 z-20 font-label-caps text-label-caps">
                  <span className="text-secondary-fixed-dim">[SYS_LOG // PROJ_{String(index + 1).padStart(3, '0')}]</span>
                  <span className="text-secondary">ACCESSIBLE</span>
                </div>
                
                {/* Default State Overlay (Before Hover) */}
                <div className="absolute inset-0 z-10 flex flex-col items-center justify-center bg-surface-container-highest/90 backdrop-blur-xl transition-opacity duration-500 group-hover:opacity-0">
                  <span className="material-symbols-outlined text-[64px] text-primary/50 mb-4">folder_data</span>
                  <div className="font-terminal-code text-terminal-code text-primary/70 text-center px-6">
                    <p className="mb-2 uppercase text-lg text-primary-fixed">{repo.name}</p>
                    <p className="text-[10px] opacity-50">HOVER_TO_DECRYPT_DATA</p>
                  </div>
                </div>

                {/* Decrypted State Content */}
                <div className="absolute inset-0 pt-12 p-6 z-0 flex flex-col opacity-0 group-hover:opacity-100 transition-opacity duration-500 bg-background/90">
                  <h3 className="font-headline-lg text-headline-lg-mobile text-secondary mb-2 break-words">{repo.name}</h3>
                  <div className="flex gap-2 mb-4 flex-wrap">
                    {repo.language && (
                      <span className="font-label-caps text-label-caps text-primary border border-primary/50 px-2 py-1 uppercase">[ {repo.language} ]</span>
                    )}
                    <span className="font-label-caps text-label-caps text-tertiary border border-tertiary/50 px-2 py-1">
                      <span className="material-symbols-outlined text-[12px] align-middle mr-1">star</span>
                      {repo.stargazers_count}
                    </span>
                  </div>
                  <p className="font-body-md text-body-md text-on-surface-variant flex-1 overflow-hidden line-clamp-4">
                    {repo.description || "No description provided for this repository."}
                  </p>
                  <div className="mt-auto flex justify-end">
                    <a href={repo.html_url} target="_blank" rel="noreferrer" className="w-10 h-10 border border-secondary text-secondary flex items-center justify-center hover:bg-secondary hover:text-on-secondary transition-colors cursor-pointer">
                      <span className="material-symbols-outlined text-[20px]">arrow_forward</span>
                    </a>
                  </div>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
}
