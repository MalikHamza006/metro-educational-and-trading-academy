import { ShieldCheck, Award, Zap, Users, GraduationCap, Clock, CheckCircle2, Star } from 'lucide-react';

export default function AboutUs() {
  const pillars = [
    {
      icon: <Users className="w-6 h-6 text-primary-red" />,
      title: 'Expert Mentors',
      desc: 'All training pathways are authored and led by active global portfolio analysts, forensic scientists, and Certified CIE instructors.'
    },
    {
      icon: <Zap className="w-6 h-6 text-primary-red" />,
      title: 'Practical Learning',
      desc: 'We bypass outdated theoretical lectures. Over 80% of our course milestones require live simulated trading or server scans.'
    },
    {
      icon: <Award className="w-6 h-6 text-primary-red" />,
      title: 'Certifications',
      desc: 'Graduates carry stamped dual-credentials valid under modern international industry standards.'
    },
    {
      icon: <Clock className="w-6 h-6 text-primary-red" />,
      title: 'Flexible Learning',
      desc: 'Our physical classroom setups are backed by active digital support groups and local terminal simulations.'
    }
  ];

  const statistics = [
    { value: '2,400+', label: 'Registered On-Site Alumni' },
    { value: '100%', label: 'Hands-On Practical Drill Labs' },
    { value: '18+', label: 'Executive Faculty Members' },
    { value: 'Daily', label: 'On-Site Live Session Batches' }
  ];

  return (
    <div className="min-h-screen bg-[#030712] py-16 space-y-20">
      
      {/* Structural Hero Banner */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sans relative">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-80 h-80 bg-red-600/5 rounded-full filter blur-[100px] pointer-events-none" />
        
        <span className="text-xs font-mono font-bold tracking-widest text-[#E31E24] uppercase block mb-3.5">
          Executive Institution
        </span>
        <h2 className="font-display font-extrabold text-4xl md:text-5xl text-white tracking-tight leading-none max-w-4xl mx-auto">
          Pakistan's Premier Professional Trading & Skills Academy
        </h2>
        <p className="text-sm md:text-base text-slate-400 max-w-3xl mx-auto mt-5 leading-relaxed font-sans">
          METRO Educational & Trading Academy was built to bridge the gap between traditional textbooks and active, hands-on professional skills inside our physical Islamabad campus. Bypassing theoretical frameworks, we engineer active execution portfolios inside Forex, cyber defense, web development, marketing, graphic design, and school/college academics.
        </p>

        {/* Dynamic counts grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 mt-12 bg-slate-900/30 p-8 rounded-2xl border border-white/5">
          {statistics.map((s, idx) => (
            <div key={idx} className="text-center font-mono">
              <span className="text-2xl md:text-4xl font-bold text-white tracking-tight block">{s.value}</span>
              <span className="text-[10px] text-slate-500 uppercase font-bold tracking-wider mt-1 block">{s.label}</span>
            </div>
          ))}
        </div>
      </div>

      {/* Why Choose Section pillars */}
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        <div className="text-center">
          <span className="text-xs font-mono font-bold text-slate-400 uppercase tracking-widest">Aesthetic Framework</span>
          <h3 className="font-display font-bold text-2xl sm:text-3xl text-white mt-1.5">Why Students Choose METRO Educational & Trading Academy</h3>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {pillars.map((p, idx) => (
            <div key={idx} className="bg-slate-900/30 border border-white/5 p-6 rounded-2xl glass-card-hover text-left flex flex-col justify-between">
              <div>
                <div className="p-2.5 bg-red-600/10 text-primary-red rounded-xl border border-red-500/20 w-fit mb-4">
                  {p.icon}
                </div>
                <h4 className="font-display font-bold text-base text-white mb-2">{p.title}</h4>
                <p className="text-xs text-[#94A3B8] leading-relaxed font-sans">{p.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>

      {/* Academy Core Intent values card */}
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="glass-card rounded-2xl p-8 relative border-red-500/10 text-left">
          <div className="absolute top-0 right-0 w-48 h-48 bg-red-600/5 rounded-full filter blur-[100px] pointer-events-none" />
          
          <div className="grid grid-cols-1 md:grid-cols-12 gap-8 items-center">
            <div className="md:col-span-8 space-y-4">
              <span className="text-xs font-mono uppercase tracking-wider text-primary-red font-bold">The Educational Vow</span>
              <h4 className="font-display font-bold text-xl text-white">Adhering To Strict Professional Sourcing Standards</h4>
              <p className="text-xs text-[#94A3B8] leading-relaxed font-sans">
                Our mission is modeled strictly on delivering professional knowledge, technical competency, and solid risk management principles on-site in Islamabad. We enforce capital defense ethics, explicitly advising that we never take personal capital, deposit holdings, or sell funds. Our candidates establish true diagnostic competency before independent market execution.
              </p>
              <div className="flex items-center gap-1.5 font-mono text-[10px] text-slate-400 bg-slate-950/40 px-3.5 py-1.5 rounded-lg border border-white/5 w-fit">
                <ShieldCheck className="w-4 h-4 text-emerald-400" />
                <span>Certified professional skills and training institute</span>
              </div>
            </div>
            
            {/* Visual seal block */}
            <div className="md:col-span-4 flex items-center justify-center">
              <div className="w-28 h-28 rounded-full border-2 border-red-500/20 flex flex-col items-center justify-center p-3 relative text-center">
                <div className="absolute inset-0 border-2 border-dashed border-red-500/40 rounded-full animate-spin-slow pointer-events-none" />
                <GraduationCap className="w-8 h-8 text-primary-red mb-1.5" />
                <span className="text-[8px] font-mono font-bold uppercase tracking-wider text-white">METRO SEAL</span>
              </div>
            </div>

          </div>
        </div>
      </div>
    </div>
  );
}
