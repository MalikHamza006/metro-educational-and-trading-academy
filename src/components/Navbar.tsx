import { Menu, X, ShieldAlert, LineChart, Cpu, Trophy, Sparkles } from 'lucide-react';

interface NavbarProps {
  currentPath: string;
  setPath: (path: string) => void;
  onEnrollClick: () => void;
}

export default function Navbar({ currentPath, setPath, onEnrollClick }: NavbarProps) {
  const navItems = [
    { label: 'Home', path: 'home' },
    { label: 'Trading Academy', path: 'trading' },
    { label: 'Courses', path: 'courses' },
    { label: 'About Us', path: 'about' },
    { label: 'Success Stories', path: 'success' },
    { label: 'Contact', path: 'contact' }
  ];

  return (
    <nav className="sticky top-0 z-50 bg-[#030712]/85 backdrop-blur-xl border-b border-white/5 shadow-lg">
      {/* Dynamic top news flashing ribbon */}
      <div className="bg-[#E31E24] text-white py-1.5 px-4 text-[9px] sm:text-[11px] font-mono font-medium overflow-hidden tracking-wider text-center flex items-center justify-center gap-2">
        <Sparkles className="w-3 h-3 animate-spin shrink-0" />
        <span className="truncate">LIMITED SLOTS: METRO PROP-TRADING MASTERY PHASE-4 ENROLLMENT OPEN NOW</span>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-20">
          
          {/* Main Logo & Branding */}
          <div className="flex items-center gap-3 cursor-pointer shrink-0" onClick={() => setPath('home')}>
            <div className="relative group">
              {/* Pulsing red ring under logo */}
              <div className="absolute inset-x-0 -inset-y-1 bg-gradient-to-r from-primary-red to-accent-red rounded-xl opacity-30 group-hover:opacity-60 blur-md transition duration-500" />
              <div className="relative p-1.5 bg-[#0F172A] rounded-xl border border-primary-red/30 flex items-center justify-center">
                <img 
                  src="https://i.postimg.cc/1XNjTcsL/717643e0-cde9-4c5f-a612-da3f119e068f.png" 
                  alt="METRO Educational & Trading Academy Logo" 
                  className="w-8 h-8 object-contain"
                  referrerPolicy="no-referrer"
                />
              </div>
            </div>
            <div>
              <div className="flex items-center gap-1.5">
                <h1 className="font-display font-bold text-lg tracking-tight text-white leading-none">METRO</h1>
              </div>
              <span className="text-[9px] text-[#94A3B8] uppercase tracking-widest font-medium hidden sm:block mt-0.5">Educational & Trading Academy</span>
              <span className="text-[8px] text-[#94A3B8] uppercase tracking-widest font-medium sm:hidden block mt-0.5">Educational & Trading Academy</span>
            </div>
          </div>

          {/* Center Navigation Links */}
          <div className="hidden lg:flex items-center gap-1.5 bg-slate-900/50 p-1.5 rounded-full border border-white/5">
            {navItems.map((item) => {
              const isActive = currentPath === item.path;
              return (
                <button
                  key={item.path}
                  onClick={() => setPath(item.path)}
                  className={`px-4.5 py-2 text-xs font-display font-medium rounded-full cursor-pointer transition-all duration-200 ${
                    isActive
                      ? 'bg-primary-red text-white shadow-lg shadow-red-950/25'
                      : 'text-[#94A3B8] hover:text-white hover:bg-white/5'
                  }`}
                >
                  {item.label}
                </button>
              );
            })}
          </div>

          {/* Call to Actions */}
          <div className="hidden lg:flex items-center gap-3">
            <button
              onClick={() => setPath('contact')}
              className="bg-primary-red hover:bg-red-700 text-white py-2 px-4 rounded-xl font-display text-xs font-bold shadow-lg shadow-red-950/30 cursor-pointer transition-all"
            >
              Start Trading Journey
            </button>
          </div>

          {/* Mobile responsive toggle button */}
          <div className="lg:hidden flex items-center gap-3">
            <button
              onClick={() => setPath('contact')}
              className="bg-primary-red hover:bg-[#B71C1C] text-white py-1.5 px-3 rounded-lg font-display text-[11px] font-bold cursor-pointer transition-all"
            >
              Join Free
            </button>
            <button 
              onClick={() => setPath(currentPath === 'menu' ? 'home' : 'menu')} 
              className="p-1.5 text-[#94A3B8] hover:text-white rounded-lg border border-white/5 cursor-pointer bg-slate-900/35"
            >
              {currentPath === 'menu' ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
            </button>
          </div>

        </div>
      </div>

      {/* Mobile Responsive Navigation overlay */}
      {currentPath === 'menu' && (
        <div className="lg:hidden bg-[#030712] border-b border-white/5 p-4 space-y-2 animate-fadeIn">
          {navItems.map((item) => (
            <button
              key={item.path}
              onClick={() => setPath(item.path)}
              className="w-full text-left p-3 rounded-xl bg-slate-900/20 text-[#94A3B8] hover:text-white hover:bg-slate-900/40 text-sm font-display font-medium border border-transparent hover:border-white/5 cursor-pointer block"
            >
              {item.label}
            </button>
          ))}
          <div className="pt-2 flex flex-col gap-2 border-t border-white/5">
            <button
              onClick={() => { setPath('contact'); }}
              className="w-full bg-primary-red text-center text-white py-2.5 rounded-xl font-display font-bold text-xs cursor-pointer block"
            >
              Start Trading Journey
            </button>
          </div>
        </div>
      )}
    </nav>
  );
}
