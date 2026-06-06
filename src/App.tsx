import { useState, useEffect } from 'react';
import { motion } from 'motion/react';
import { 
  ArrowRight, Star, GraduationCap, DollarSign, Sparkles, AlertTriangle, 
  TrendingUp, Cpu, Award, MessageSquare, BookOpen, ChevronDown, Check, 
  ShieldCheck, RefreshCw, Layers, CheckCircle2, Search, ExternalLink, HelpCircle
} from 'lucide-react';

// Static Assets & Data
import { COURSES, REVIEWS, ROADMAP, FAQS } from './data';

// Components
import Navbar from './components/Navbar';
import Footer from './components/Footer';
import TradingDashboard from './components/TradingDashboard';
import CourseDetail from './components/CourseDetail';
import AboutUs from './components/AboutUs';
import ContactSection from './components/ContactSection';
import { AvatarDoodle } from './components/AvatarDoodle';

export default function App() {
  const [currentPath, setPath] = useState<string>('home');
  const [selectedCategory, setSelectedCategory] = useState<string>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [openFaqIdx, setOpenFaqIdx] = useState<number | null>(null);
  
  // Modal Advisor
  const [advisorModal, setAdvisorModal] = useState<boolean>(false);
  const [advisorStep, setAdvisorStep] = useState<number>(0);
  const [advisorAnswers, setAdvisorAnswers] = useState<Record<string, string>>({});
  const [advisorResult, setAdvisorResult] = useState<string>('');

  // Scroll back to top on path state changes
  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
    if (currentPath === 'menu') {
      // Allow scroll
    }
  }, [currentPath]);

  // Handle Advisor quiz logic
  const handleAdvisorNext = (key: string, value: string) => {
    const nextAnswers = { ...advisorAnswers, [key]: value };
    setAdvisorAnswers(nextAnswers);

    if (advisorStep < 2) {
      setAdvisorStep(advisorStep + 1);
    } else {
      // Calculate resulting course matching
      const targetCategory = nextAnswers['goal'] === 'forex' ? 'forex' : nextAnswers['prio'] === 'tech' ? 'tech' : nextAnswers['prio'] === 'creative' ? 'creative' : 'academic';
      const matched = COURSES.find(c => c.category === targetCategory) || COURSES[0];
      setAdvisorResult(matched.id);
      setAdvisorStep(3);
    }
  };

  const resetAdvisor = () => {
    setAdvisorStep(0);
    setAdvisorAnswers({});
    setAdvisorResult('');
  };

  // Nav actions
  const triggerCounselor = () => {
    resetAdvisor();
    setAdvisorModal(true);
  };

  // Filter courses criteria
  const filteredCourses = COURSES.filter(course => {
    const matchesCategory = selectedCategory === 'all' || course.category === selectedCategory;
    const matchesSearch = course.title.toLowerCase().includes(searchQuery.toLowerCase()) || 
                          course.shortDesc.toLowerCase().includes(searchQuery.toLowerCase());
    return matchesCategory && matchesSearch;
  });

  return (
    <div className="min-h-screen bg-[#030712] text-white flex flex-col justify-between selection:bg-red-600/30 font-sans antialiased relative overflow-x-hidden">
      {/* Decorative High-tech Global Grid & Glow Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none z-0" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[1px] bg-gradient-to-r from-transparent via-red-500/10 to-transparent pointer-events-none z-0" />
      
      {/* Soft atmospheric red & slate glows spread globally across vertical sections for immersive premium scaling */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-red-600/5 rounded-full filter blur-[140px] pointer-events-none z-0" />
      <div className="absolute top-[25%] left-[-10%] w-[450px] h-[450px] bg-red-600/3 rounded-full filter blur-[120px] pointer-events-none z-0" />
      <div className="absolute top-[55%] right-[-10%] w-[500px] h-[500px] bg-red-600/3 rounded-full filter blur-[130px] pointer-events-none z-0" />
      <div className="absolute bottom-[10%] left-[5%] w-[600px] h-[600px] bg-slate-900/30 rounded-full filter blur-[160px] pointer-events-none z-0" />

      {/* Navigation Layer */}
      <Navbar 
        currentPath={currentPath} 
        setPath={(path) => {
          if (path.startsWith('course-')) {
            setPath(path);
          } else {
            setPath(path);
          }
        }} 
        onEnrollClick={triggerCounselor} 
      />

      <main className="flex-1 relative z-10">
        {(() => {
          // Dynamic router mapping

          // 1. Separate Dynamic Course Detail Pages
          if (currentPath.startsWith('course-')) {
            const courseSlug = currentPath.substring(7); // remove "course-"
            const matchedCourse = COURSES.find(c => c.slug === courseSlug);
            if (matchedCourse) {
              return (
                <CourseDetail 
                  course={matchedCourse} 
                  onEnrollSuccess={() => {
                    alert("Admissions submission received. A regional representative will reach you shortly with a desk placement confirmation.");
                    setPath('home');
                  }} 
                />
              );
            }
          }

          switch (currentPath) {
            
            // ================== ABOUT US VIEW ==================
            case 'about':
              return <AboutUs />;

            // ================== ADMISSIONS/CONTACT VIEW ==================
            case 'contact':
              return <ContactSection />;

            // ================== SUCCESS PORTFOLIOS VIEW ==================
            case 'success':
              return (
                <div className="py-16 space-y-16">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sans">
                    <span className="text-xs font-mono font-bold text-[#E31E24] uppercase tracking-widest block mb-3">Student Reviews</span>
                    <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-tight md:leading-none">
                      Student Success Stories & Testimonials
                    </h2>
                    <p className="text-sm md:text-base text-slate-400 max-w-2xl mx-auto mt-4 font-sans">
                      Our interactive classroom learning focuses on real development, independent execution, and pure financial literacy concepts in Islamabad. Here is what our alumni achieve.
                    </p>
                  </div>

                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {REVIEWS.map((r, idx) => (
                      <div key={idx} className="bg-slate-900/30 border border-white/5 p-6 rounded-2xl glass-card text-left space-y-4">
                        <div className="flex items-center gap-4">
                          <AvatarDoodle name={r.name} size={48} />
                          <div>
                            <h4 className="font-display font-bold text-sm text-white leading-none">{r.name}</h4>
                            <span className="text-[10px] font-mono text-slate-500 block mt-1">{r.role}</span>
                          </div>
                        </div>

                        <p className="text-xs text-slate-400 leading-relaxed font-sans">{r.text}</p>

                        <div className="flex items-center gap-1.5 p-2 bg-emerald-500/5 rounded-lg border border-emerald-500/10 font-mono text-[9px] text-emerald-400 font-semibold w-fit">
                          <ShieldCheck className="w-4 h-4" />
                          <span>ALUMNI STANDING: {r.achievement}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 bg-slate-950/50 p-8 rounded-2xl border border-white/5">
                    <h3 className="font-display font-bold text-lg text-white mb-6">METRO Educational & Trading Academy Framework</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 font-mono text-left">
                      <div className="p-4 bg-slate-900/20 rounded-xl border border-white/5">
                        <span className="text-slate-500 text-[10px] uppercase block mb-1">Active Alumni</span>
                        <span className="text-2xl font-bold text-white">2,400+ Enrolled</span>
                      </div>
                      <div className="p-4 bg-slate-900/20 rounded-xl border border-white/5">
                        <span className="text-slate-500 text-[10px] uppercase block mb-1">Interactive Drills</span>
                        <span className="text-2xl font-bold text-white">100% On-Site</span>
                      </div>
                      <div className="p-4 bg-slate-900/20 rounded-xl border border-white/5">
                        <span className="text-slate-500 text-[10px] uppercase block mb-1">Live Sessions</span>
                        <span className="text-2xl font-bold text-emerald-400">Daily Batches</span>
                      </div>
                    </div>
                  </div>
                </div>
              );

            // ================== COURSES CATALOG VIEW ==================
            case 'courses':
              return (
                <div className="py-16 space-y-12">
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sans">
                    <span className="text-xs font-mono font-bold text-primary-red uppercase tracking-widest block mb-2.5">
                      Academic Roadmap
                    </span>
                    <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-tight">
                      Explore Professional Pathways
                    </h2>
                    <p className="text-slate-400 text-xs md:text-sm max-w-2xl mx-auto mt-4 leading-normal">
                      Whether targeting professional Forex trading mastery or future-ready technical, creative, or language bands, METRO Educational & Trading Academy supports your advancement.
                    </p>
                  </div>

                  {/* Directory controls */}
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
                    <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-slate-900/40 p-4 rounded-2xl border border-white/5">
                      
                      {/* Search box */}
                      <div className="relative w-full md:w-80">
                        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                        <input
                          type="text"
                          placeholder="Search for program details..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="w-full bg-[#030712] border border-white/10 rounded-xl pl-10 pr-4 py-2 text-xs focus:outline-none focus:border-red-500 text-white font-sans"
                        />
                      </div>

                      {/* Tabs switches */}
                      <div className="flex flex-wrap gap-1.5 self-start md:self-auto overflow-x-auto max-w-full">
                        {[
                          { id: 'all', label: 'All programs' },
                          { id: 'forex', label: 'Forex Flagship' },
                          { id: 'tech', label: 'Tech Shield' },
                          { id: 'marketing', label: 'Marketing' },
                          { id: 'creative', label: 'Creative Media' },
                          { id: 'academic', label: 'Academics & IELTS' }
                        ].map(tab => (
                          <button
                            key={tab.id}
                            onClick={() => setSelectedCategory(tab.id)}
                            className={`px-3.5 py-1.5 rounded-lg text-[11px] font-mono tracking-wider uppercase shrink-0 cursor-pointer ${selectedCategory === tab.id ? 'bg-primary-red text-white' : 'bg-slate-950/50 text-[#94A3B8] hover:text-white'}`}
                          >
                            {tab.label}
                          </button>
                        ))}
                      </div>

                    </div>

                    {/* Filtered grid output */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {filteredCourses.map((c) => (
                        <div 
                          key={c.id} 
                          className={`bg-slate-900/25 border rounded-2xl p-6 text-left flex flex-col justify-between overflow-hidden relative group ${c.isFlagship ? 'border-primary-red/30 shadow-lg shadow-red-950/10' : 'border-white/5 hover:border-white/10'}`}
                        >
                          {c.isFlagship && (
                            <div className="absolute top-0 right-0 bg-[#E31E24] text-white text-[9px] font-mono px-3.5 py-1 rounded-bl-xl font-bold tracking-widest leading-none">
                              FLAGSHIP OFFERING
                            </div>
                          )}

                          <div className="space-y-4">
                            <span className="text-[10px] font-mono tracking-widest text-[#94A3B8] uppercase block mt-1">
                              {c.category} program
                            </span>
                            <h3 className="font-display font-bold text-base text-white">{c.title}</h3>
                            <p className="text-xs text-slate-400 leading-relaxed font-sans line-clamp-3">{c.shortDesc}</p>

                            <div className="flex items-center gap-4 text-[11px] font-mono text-slate-400 pt-1">
                              <span>Dur: <strong className="text-white">{c.duration}</strong></span>
                              <span>•</span>
                              <span>Level: <strong className="text-white">{c.level}</strong></span>
                            </div>
                          </div>

                          <div className="mt-6 pt-5 border-t border-white/5 flex items-center justify-between">
                            <span className="font-mono text-xs font-bold text-[#FF4D4D]">{c.price}</span>
                            <button
                              onClick={() => setPath(`course-${c.slug}`)}
                              className="text-white bg-slate-800 text-xs font-medium font-display px-3.5 py-1.5 rounded-xl hover:bg-primary-red transition-all cursor-pointer inline-flex items-center gap-1 group-hover:translate-x-1"
                            >
                              <span>Explore course</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>

                    {filteredCourses.length === 0 && (
                      <div className="text-center py-16 space-y-2">
                        <HelpCircle className="w-8 h-8 text-slate-600 mx-auto" />
                        <h4 className="font-display font-medium text-slate-300">No Match Found</h4>
                        <p className="text-xs text-slate-500 font-sans">Modify filters or search term parameters.</p>
                      </div>
                    )}

                  </div>
                </div>
              );

            // ================== TRADING ACADEMY DETAILED PATH VIEW ==================
            case 'trading':
              return (
                <div className="py-16 space-y-16">
                  
                  {/* Hero Intro */}
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center text-sans relative">
                    <span className="text-xs font-mono font-bold text-[#E31E24] uppercase tracking-widest block mb-3">Institutional Authority</span>
                    <h2 className="font-display font-extrabold text-[#ffffff] text-4xl md:text-5xl tracking-normal max-w-4xl mx-auto leading-none">
                      The Flagship Forex Trading Mastery System
                    </h2>
                    <p className="text-sm md:text-base text-slate-400 max-w-2xl mx-auto mt-4 font-sans leading-relaxed">
                      We train candidates on advanced interbank metrics, Smart Money Concepts (SMC) order flow, and strict risk parameters to build consistent independent strategies.
                    </p>
                  </div>

                  {/* Terminal Render */}
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <TradingDashboard />
                  </div>

                  {/* Course Highlights pillars */}
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
                    <div className="p-6 bg-[#0F172A]/40 rounded-2xl border border-white/5 space-y-3.5">
                      <div className="w-10 h-10 rounded-xl bg-red-600/10 border border-red-500/20 flex items-center justify-center text-primary-red">
                        <Layers className="w-5 h-5" />
                      </div>
                      <h3 className="font-display font-bold text-base text-white">Smart Money Concepts (SMC)</h3>
                      <p className="text-xs text-slate-400 leading-relaxed font-sans">
                        Retire simple support and resistance configurations. Trace market maker stops sweeps, Fair Value Gaps (FVG), interbank order pools, and institutional block deliveries.
                      </p>
                    </div>

                    <div className="p-6 bg-[#0F172A]/40 rounded-2xl border border-white/5 space-y-3.5">
                      <div className="w-10 h-10 rounded-xl bg-red-600/10 border border-red-500/20 flex items-center justify-center text-primary-red">
                        <Award className="w-5 h-5" />
                      </div>
                      <h3 className="font-display font-bold text-base text-white">On-Site Live Practice</h3>
                      <p className="text-xs text-slate-400 leading-relaxed font-sans">
                        Our Phase 4 coordinates explicitly on live real-time execution in classroom terminals, aligning with tight risk ratios, strict volume control rules, and execution tracking.
                      </p>
                    </div>

                    <div className="p-6 bg-[#0F172A]/40 rounded-2xl border border-white/5 space-y-3.5">
                      <div className="w-10 h-10 rounded-xl bg-red-600/10 border border-red-500/20 flex items-center justify-center text-primary-red">
                        <ShieldCheck className="w-5 h-5" />
                      </div>
                      <h3 className="font-display font-bold text-base text-white">Advanced Portfolio Guard</h3>
                      <p className="text-xs text-slate-400 leading-relaxed font-sans">
                        Understand leverage fractions, dynamic pip value ratios, correlative hedging mechanisms, and neural psychology designed to enforce trade discipline.
                      </p>
                    </div>
                  </div>

                  {/* Call to action card */}
                  <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
                    <div className="p-8 bg-[#0F172A]/60 border border-primary-red/10 rounded-2xl flex flex-col md:flex-row gap-6 items-center justify-between text-left">
                      <div className="space-y-1.5">
                        <h4 className="font-display font-bold text-[#ffffff] text-lg leading-tight">Explore The 12-Week Curriculum Agenda</h4>
                        <p className="text-xs text-[#94A3B8] font-sans">Get detailed section targets, outcomes lists, fees configurations, and certification requirements.</p>
                      </div>
                      <button 
                        onClick={() => setPath('course-forex-trading')}
                        className="bg-[#E31E24] hover:bg-red-700 text-white font-display text-xs font-extrabold px-6 py-3.5 rounded-xl transition-all cursor-pointer shrink-0"
                      >
                        Enroll To Program Now
                      </button>
                    </div>
                  </div>

                </div>
              );

            // ================== HOMEPAGE (DEFAULT VIEW) ==================
            case 'home':
            default:
              return (
                <div className="space-y-16 sm:space-y-24 md:space-y-28">
                  
                  {/* Hero Layout */}
                  <div className="relative pt-6 pb-16 sm:pt-12 sm:pb-20 md:py-28 overflow-hidden border-b border-white/5">
                    {/* Glowing grid overlay and decorative elements */}
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,#ffffff02_1px,transparent_1px),linear-gradient(to_bottom,#ffffff02_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_80%,transparent_100%)] pointer-events-none" />
                    <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-red-600/5 rounded-full filter blur-[140px] pointer-events-none" />
                    <div className="absolute bottom-10 left-10 w-[300px] h-[300px] bg-slate-950/80 rounded-full filter blur-[100px] pointer-events-none" />
                    
                    {/* High-tech ambient diagonal lights */}
                    <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-red-500/15 to-transparent pointer-events-none" />

                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                        
                        {/* Hero Text */}
                        <div className="lg:col-span-6 space-y-6 sm:space-y-7 text-left">
                          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-red-600/10 text-primary-red border border-red-500/15 rounded-full font-mono text-[9px] xs:text-[10px] uppercase font-bold tracking-widest leading-none shadow-lg shadow-red-950/15 backdrop-blur-sm w-fit">
                            <span className="flex h-2 w-2 relative shrink-0">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                            </span>
                            <span className="truncate">Pakistan's Leading Trading Authority</span>
                          </div>

                          <h2 className="font-display font-extrabold text-3xl sm:text-5xl xl:text-6xl text-white tracking-tight leading-[1.1] md:leading-[1.05] max-w-xl">
                            Master Forex Trading & <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-500 via-rose-500 to-accent-red relative">Future-Ready<span className="absolute -bottom-1 left-0 right-0 h-1 bg-gradient-to-r from-red-500/0 via-red-500/40 to-red-500/0"></span></span> Skills
                          </h2>

                          <p className="text-xs sm:text-sm md:text-base text-slate-400 font-sans leading-relaxed max-w-xl">
                            Learn Forex Trading from experienced mentors while gaining access to technology, marketing, creative, and academic programs designed for career growth. Bypassing traditional theoretical frameworks, our pathways prioritize live market order block tracking and physical on-site classroom workshops in Islamabad.
                          </p>

                          <div className="flex flex-col xs:flex-row items-stretch xs:items-center gap-3.5 pt-2">
                            <button
                              onClick={() => setPath('course-forex-trading')}
                              className="bg-gradient-to-r from-primary-red to-red-700 hover:from-red-600 hover:to-red-800 text-white font-display font-bold text-xs px-6 py-4 rounded-xl shadow-xl hover:shadow-red-950/40 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 transform cursor-pointer flex items-center justify-center gap-2 group w-full xs:w-auto"
                            >
                              <span>Start Trading Journey</span>
                              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </button>
                            <button
                              onClick={() => setPath('courses')}
                              className="bg-slate-900/40 hover:bg-slate-900/85 text-white font-display font-semibold text-xs px-6 py-4 rounded-xl border border-white/10 hover:border-white/20 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 transform cursor-pointer text-center w-full xs:w-auto"
                            >
                              Explore Courses
                            </button>
                          </div>

                          {/* Stat items */}
                          <div className="grid grid-cols-3 gap-2 sm:gap-3 border-t border-white/5 pt-6 mt-6 max-w-md font-mono">
                            <div className="p-2 sm:p-3 bg-white/[0.01] border border-white/[0.03] rounded-xl hover:border-red-500/10 transition-colors">
                              <span className="text-lg sm:text-2xl font-bold text-white block tracking-tight">12+</span>
                              <span className="text-[8px] xs:text-[9px] text-slate-500 uppercase font-medium mt-1 block leading-normal">Active Courses</span>
                            </div>
                            <div className="p-2 sm:p-3 bg-white/[0.01] border border-white/[0.03] rounded-xl hover:border-red-500/10 transition-colors">
                              <span className="text-lg sm:text-2xl font-bold text-white block tracking-tight">100%</span>
                              <span className="text-[8px] xs:text-[9px] text-slate-500 uppercase font-medium mt-1 block leading-normal">On-Site Focus</span>
                            </div>
                            <div className="p-2 sm:p-3 bg-white/[0.01] border border-white/[0.03] rounded-xl hover:border-red-500/10 transition-colors">
                              <span className="text-lg sm:text-2xl font-bold text-emerald-400 block tracking-tight">Daily</span>
                              <span className="text-[8px] xs:text-[9px] text-slate-500 uppercase font-medium mt-1 block leading-normal">Live Drill Rooms</span>
                            </div>
                          </div>
                        </div>

                        {/* Hero Right Visuals: Interactive dashboard panel */}
                        <div className="lg:col-span-6 w-full mt-6 lg:mt-0">
                          <div className="relative">
                            {/* Glowing shadow under terminal card */}
                            <div className="absolute inset-x-2 -inset-y-2 bg-gradient-to-r from-red-600 to-red-900 rounded-2xl opacity-15 blur-2xl pointer-events-none" />
                            <TradingDashboard isHeroCompact={true} />
                          </div>
                        </div>

                      </div>
                    </div>
                  </div>

                  {/* Trading Education Area features */}
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                    <motion.div 
                      className="text-center max-w-3xl mx-auto space-y-3"
                      initial={{ opacity: 0, y: 20 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-100px" }}
                      transition={{ duration: 0.6 }}
                    >
                      <span className="text-xs font-mono font-bold tracking-widest text-[#E31E24] uppercase block">
                        Advanced FX Capabilities
                      </span>
                      <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-tight">
                        Trading Education Methodology
                      </h3>
                      <p className="text-[#94A3B8] text-xs md:text-sm font-sans leading-relaxed">
                        Say goodbye to generic oscillators and trendline breakout templates. Our structural program guides candidates straight through interbank mechanics.
                      </p>
                    </motion.div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
                      {[
                        { title: 'Technical Analysis', desc: 'Surgical candlestick study, Break of Structure patterns, Fair Value Gaps (FVG), order allocations, and price delivery algorithm indicators.' },
                        { title: 'Fundamental Analysis', desc: 'Central bank interest rates decisions, CPI macroeconomic matrices, G10 cross correlations, and G7 asset reports tracking.' },
                        { title: 'Risk Management', desc: 'Mathematical position size formulas, dynamic leverage caps, maximum daily drawdown ceilings, and strict loss-to-profit matrices.' },
                        { title: 'Trading Psychology', desc: 'Neuromorphic behavioral analysis designed to eliminate fear, FOMO, and emotional discretionary overrides.' },
                        { title: 'Live Market Sessions', desc: 'Permanent daily access to our physical and virtual Live Trading Rooms to trace Haris Munir executing actual orders real-time.' },
                        { title: 'Market Structure Concepts', desc: 'Smart Money Concepts (SMC) deconstructing institutional liquidity swings, stop hunts sweeps, and session flow matrices.' }
                      ].map((item, idx) => (
                        <motion.div 
                          key={idx} 
                          className="bg-slate-900/30 border border-white/5 p-5 sm:p-6 rounded-2xl glass-card transition-all hover:border-red-500/20 font-sans group cursor-default"
                          initial={{ opacity: 0, y: 24 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, margin: "-60px" }}
                          transition={{ duration: 0.5, delay: idx * 0.08 }}
                          whileHover={{ 
                            y: -4, 
                            borderColor: "rgba(239, 68, 68, 0.25)",
                            backgroundColor: "rgba(15, 23, 42, 0.5)"
                          }}
                        >
                          <span className="font-mono text-xs text-primary-red font-semibold mb-2.5 block">Module 0{idx + 1}</span>
                          <h4 className="font-display font-bold text-base text-white mb-2">{item.title}</h4>
                          <p className="text-xs text-slate-400 leading-relaxed font-sans">{item.desc}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Forex Trading Mastery Program: Flagship Display */}
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div 
                      className="relative rounded-3xl border border-primary-red/15 bg-gradient-to-br from-[#0b0f1d] via-[#040813] to-[#01050d] p-5 sm:p-12 overflow-hidden text-left shadow-2xl"
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ duration: 0.6 }}
                    >
                      {/* Ambient visual background highlights */}
                      <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/10 rounded-full filter blur-[120px] pointer-events-none" />
                      <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-red-900/15 rounded-full filter blur-[100px] pointer-events-none" />

                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
                        {/* Program stats & information */}
                        <div className="lg:col-span-7 space-y-6">
                          <motion.div 
                            className="inline-flex items-center gap-1.5 px-3 py-1 bg-amber-500/10 text-amber-400 border border-amber-500/20 rounded-full font-mono text-[10px] uppercase font-bold tracking-widest leading-none w-fit"
                            whileHover={{ scale: 1.05 }}
                            transition={{ type: "spring", stiffness: 400, damping: 10 }}
                          >
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>Flagship Academic Program</span>
                          </motion.div>

                          <h3 className="font-display font-extrabold text-3xl sm:text-4xl text-white tracking-tight leading-tight md:leading-none">
                            The Forex Trading Mastery Program
                          </h3>

                          <p className="text-[#94A3B8] text-xs md:text-sm leading-relaxed font-sans">
                            Engineered for individuals targeting high-performance consistency or disciplined retail portfolio growth. Over 12 intensive weeks, you progress from order book mechanics directly to live session practice under expert on-site coaching.
                          </p>

                          {/* Quick checklist */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                            {[
                              'Smart Money Concepts (SMC) core',
                              'Dual international CFMP degree accreditation',
                              'Direct premium Live Trading Room entry',
                              'Live physical workshop simulation sessions'
                            ].map((li, idx) => (
                              <div key={idx} className="flex items-center gap-2 font-sans text-xs text-slate-300">
                                <Check className="w-4 h-4 text-primary-red shrink-0" />
                                <span>{li}</span>
                              </div>
                            ))}
                          </div>

                          <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-4">
                            <button
                              onClick={() => setPath('course-forex-trading')}
                              className="bg-[#E31E24] hover:bg-red-700 text-white font-display font-bold text-xs px-6 py-4 rounded-xl transition-all shadow-xl hover:shadow-red-950/25 cursor-pointer text-center"
                            >
                              Explore Curriculum Roadmap
                            </button>
                            <button
                              onClick={() => setPath('contact')}
                              className="text-white hover:text-primary-red font-display text-xs font-semibold hover:underline cursor-pointer flex items-center justify-center sm:justify-start gap-1.5 py-2 sm:py-0"
                            >
                              <span>Enroll in trading</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        {/* Dynamic visual badge */}
                        <div className="lg:col-span-5 flex justify-center">
                          <div className="w-full max-w-sm glass-card rounded-2xl border-white/5 p-6 space-y-4 font-mono relative">
                            <div className="absolute top-1 right-1 p-2 bg-red-600/10 rounded text-[9px] text-primary-red font-bold uppercase leading-none">
                              12 Weeks Course
                            </div>
                            <span className="text-[10px] text-slate-500 uppercase block">Curriculum Highlights</span>
                            
                            <div className="space-y-3 text-xs text-left">
                              <div className="p-3 bg-slate-950/60 rounded-xl border border-white/5">
                                <span className="text-primary-red text-[10px] font-bold block mb-0.5">Weeks 1-3: Market Mechanics</span>
                                <span className="text-slate-300">Spreads matrices, bidding, and interbank liquidity sweeps context.</span>
                              </div>
                              <div className="p-3 bg-slate-950/60 rounded-xl border border-white/5">
                                <span className="text-primary-red text-[10px] font-bold block mb-0.5">Weeks 4-7: SMC & Order Blocks</span>
                                <span className="text-slate-300">Mitigations, change of characters, and Fair Value Gaps.</span>
                              </div>
                              <div className="p-3 bg-slate-950/60 rounded-xl border border-white/5">
                                <span className="text-primary-red text-[10px] font-bold block mb-0.5">Weeks 8-12: Live Terminal Execution</span>
                                <span className="text-slate-300">Real-time chart execution, live simulator practice, and risk tracking on-site in Islamabad.</span>
                              </div>
                            </div>
                          </div>
                        </div>

                      </div>
                    </motion.div>
                  </div>

                  {/* Student Success Stories ledger */}
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                    <div className="text-center max-w-3xl mx-auto space-y-3">
                      <span className="text-xs font-mono font-bold text-primary-red uppercase tracking-widest block">Classroom Feedback</span>
                      <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-tight">Verified Student Reviews</h3>
                      <p className="text-xs md:text-sm text-slate-400 font-sans leading-relaxed">
                        Read authentic feedback logged by our student community in Islamabad. Bypassing boring theoretical slides, our physical classes focus on interactive drills and risk management rules.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {REVIEWS.map((review) => (
                        <div key={review.id} className="bg-[#0F172A]/30 border border-white/5 p-5 sm:p-6 rounded-2xl glass-card text-left flex flex-col justify-between">
                          <div className="space-y-4">
                            <div className="flex items-center gap-1">
                              {[...Array(review.rating)].map((_, i) => (
                                <Star key={i} className="w-4 h-4 text-amber-400 fill-amber-400" />
                              ))}
                            </div>
                            <p className="text-xs text-slate-300 leading-relaxed font-sans">
                              "{review.text}"
                            </p>
                          </div>
                          
                          <div className="flex items-center gap-3.5 mt-6 pt-5 border-t border-white/5">
                            <AvatarDoodle name={review.name} size={40} />
                            <div>
                              <h4 className="font-display font-bold text-xs text-white leading-none">{review.name}</h4>
                              <span className="text-[10px] font-mono text-slate-500 block mt-1 tracking-wide">{review.role}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Additional Professional Courses section */}
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                    <div className="text-center max-w-3xl mx-auto space-y-3">
                      <span className="text-xs font-mono text-primary-red uppercase tracking-widest block">Supplementary Programs</span>
                      <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-tight">Supporting Skill Pathways</h3>
                      <p className="text-xs md:text-sm text-slate-400 font-sans leading-relaxed">
                        While our primary focal priority targets Forex trading excellence, we offer high-demand courses in technology, marketing, creative direction, and IELTS language prep.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 text-left">
                      
                      {/* Tech Card */}
                      <div className="p-5 sm:p-6 bg-[#0E1325]/50 rounded-2xl border border-white/5 relative flex flex-col justify-between">
                        <div className="space-y-4">
                          <span className="text-[9px] font-mono font-bold text-primary-red uppercase block">01 / TECHNOLOGY</span>
                          <h4 className="font-display font-bold text-base text-white">Engineering Shield</h4>
                          <ul className="space-y-2 text-xs text-slate-400 font-sans">
                            <li><button onClick={() => setPath('course-cyber-security')} className="hover:text-primary-red text-left cursor-pointer transition-colors block">Cyber Security & Network Defense</button></li>
                            <li><button onClick={() => setPath('course-web-development')} className="hover:text-primary-red text-left cursor-pointer transition-colors block">Full Stack Web Engineering</button></li>
                          </ul>
                        </div>
                        <button onClick={() => setPath('courses')} className="text-white hover:text-primary-red text-xs font-mono font-medium mt-6 cursor-pointer block flex items-center gap-1 p-0 bg-transparent text-left">
                          <span>Explore Technology</span> <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Marketing Card */}
                      <div className="p-5 sm:p-6 bg-[#0E1325]/50 rounded-2xl border border-white/5 relative flex flex-col justify-between">
                        <div className="space-y-4">
                          <span className="text-[9px] font-mono font-bold text-primary-red uppercase block">02 / MARKETING</span>
                          <h4 className="font-display font-bold text-base text-white">Growth & Funnels</h4>
                          <ul className="space-y-2 text-xs text-slate-400 font-sans">
                            <li><button onClick={() => setPath('course-digital-marketing')} className="hover:text-primary-red text-left cursor-pointer transition-colors block">Digital Marketing & Growth Hacking</button></li>
                            <li><button onClick={() => setPath('course-e-commerce')} className="hover:text-primary-red text-left cursor-pointer transition-colors block">Shopify & Overseas Sourcing</button></li>
                          </ul>
                        </div>
                        <button onClick={() => setPath('courses')} className="text-white hover:text-primary-red text-xs font-mono font-medium mt-6 cursor-pointer block flex items-center gap-1 p-0 bg-transparent text-left">
                          <span>Explore Marketing</span> <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Creative Card */}
                      <div className="p-5 sm:p-6 bg-[#0E1325]/50 rounded-2xl border border-white/5 relative flex flex-col justify-between">
                        <div className="space-y-4">
                          <span className="text-[9px] font-mono font-bold text-primary-red uppercase block">03 / CREATIVE LAYOUTS</span>
                          <h4 className="font-display font-bold text-base text-white">Design & Motion</h4>
                          <ul className="space-y-2 text-xs text-slate-400 font-sans">
                            <li><button onClick={() => setPath('course-graphic-designing')} className="hover:text-primary-red text-left cursor-pointer transition-colors block">Corporate Brand Architecture</button></li>
                            <li><button onClick={() => setPath('course-video-editing')} className="hover:text-primary-red text-left cursor-pointer transition-colors block">Cinematic Editing & Sound Design</button></li>
                          </ul>
                        </div>
                        <button onClick={() => setPath('courses')} className="text-white hover:text-primary-red text-xs font-mono font-medium mt-6 cursor-pointer block flex items-center gap-1 p-0 bg-transparent text-left">
                          <span>Explore Creative</span> <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>

                      {/* Academic Card */}
                      <div className="p-5 sm:p-6 bg-[#0E1325]/50 rounded-2xl border border-white/5 relative flex flex-col justify-between">
                        <div className="space-y-4">
                          <span className="text-[9px] font-mono font-bold text-primary-red uppercase block">04 / ACADEMICS</span>
                          <h4 className="font-display font-bold text-base text-white">CIE & Language Base</h4>
                          <ul className="space-y-2 text-xs text-slate-400 font-sans">
                            <li><button onClick={() => setPath('course-ielts')} className="hover:text-primary-red text-left cursor-pointer transition-colors block">IELTS Band 8.0 Prep</button></li>
                            <li><button onClick={() => setPath('course-cambridge-o-levels')} className="hover:text-primary-red text-left cursor-pointer transition-colors block">Cambridge O / A Levels Elite</button></li>
                            <li><button onClick={() => setPath('course-test-series-9-10')} className="hover:text-primary-red text-left cursor-pointer transition-colors block">Matric 9th & 10th Test Series</button></li>
                          </ul>
                        </div>
                        <button onClick={() => setPath('courses')} className="text-white hover:text-primary-red text-xs font-mono font-medium mt-6 cursor-pointer block flex items-center gap-1 p-0 bg-transparent text-left">
                          <span>Explore Academics</span> <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      </div>

                    </div>
                  </div>

                  {/* Why Choose Metro Section (Integrates pillars nicely) */}
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                    <div className="text-center max-w-3xl mx-auto space-y-3">
                      <span className="text-xs font-mono font-bold text-primary-red uppercase block">Institute Pillars</span>
                      <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-tight">The Academy Framework</h3>
                      <p className="text-xs md:text-sm text-[#94A3B8] font-sans leading-relaxed">
                        METRO Educational & Trading Academy treats professional education with corporate rigor. We provide dual credentials and live on-site practice sessions to build true independent trading skills.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
                      {[
                        { title: 'Expert Mentors', desc: 'Curriculums authored and led directly by certified portfolio managers, security analysts, and senior CIE faculty.' },
                        { title: 'Practical Learning', desc: 'Bypassing generic lectures, students build active portfolio directories, execution charts, and diagnostic codes.' },
                        { title: 'Industry-Oriented', desc: 'Funnels mapping exactly to real-world interbank mechanics, NIST cyber specifications, CEH standards, and CAIE grade rubrics.' },
                        { title: 'Career Guidance', desc: 'Coordinate placement tracks, register credentials under corporate portfolios, and build independent trade journals.' },
                        { title: 'Official Certifications', desc: 'Secure stamped dual certifications backing your conceptual execution on the global financial market structures.' },
                        { title: 'Flexible Schedulings', desc: 'Attend on physical regional labs or stream live digital lecture portals with logged dynamic archives.' }
                      ].map((p, idx) => (
                        <div key={idx} className="p-5 bg-slate-900/30 rounded-2xl border border-white/5 space-y-2 font-sans">
                          <CheckCircle2 className="w-5 h-5 text-primary-red mb-2" />
                          <h4 className="font-display font-bold text-sm text-white">{p.title}</h4>
                          <p className="text-xs text-[#94A3B8] leading-relaxed font-sans">{p.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Career & Trading Roadmap Progressions */}
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
                    <div className="text-center max-w-3xl mx-auto space-y-3">
                      <span className="text-xs font-mono font-bold text-primary-red uppercase block">Trading Progression</span>
                      <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-tight">Career & Trading Roadmap</h3>
                      <p className="text-xs md:text-sm text-slate-400 font-sans leading-relaxed">
                        Follow the tested progression from raw market introduction to disciplined independent execution.
                      </p>
                    </div>

                    <div className="relative max-w-4xl mx-auto text-left pl-6 border-l border-white/10 space-y-10">
                      {ROADMAP.map((point, idx) => (
                        <motion.div 
                          key={idx} 
                          className="relative group"
                          initial={{ opacity: 0, x: -20 }}
                          whileInView={{ opacity: 1, x: 0 }}
                          viewport={{ once: true, margin: "-50px" }}
                          transition={{ duration: 0.5, delay: idx * 0.12 }}
                        >
                          {/* Circle step pin with pulsing glow */}
                          <div className="absolute -left-[31px] top-1.5 w-[11px] h-[11px] bg-primary-red rounded-full border border-white group-hover:scale-130 transition-transform duration-300 shadow-[0_0_8px_rgba(239,68,68,0.8)]" />
                          
                          <motion.div 
                            className="bg-slate-900/35 border border-white/5 rounded-2xl p-5 space-y-3 cursor-default transition-shadow"
                            whileHover={{ 
                              y: -4, 
                              borderColor: "rgba(239, 68, 68, 0.25)", 
                              backgroundColor: "rgba(15, 23, 42, 0.55)",
                              boxShadow: "0 10px 30px -10px rgba(0,0,0,0.7)"
                            }}
                            transition={{ type: "spring", stiffness: 400, damping: 25 }}
                          >
                            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
                              <span className="text-[9px] sm:text-[10px] font-mono font-bold text-primary-red bg-red-600/10 border border-red-500/15 px-2 py-1 rounded uppercase tracking-wider leading-none w-fit shrink-0">
                                {point.step}
                              </span>
                              <h4 className="font-display font-bold text-xs sm:text-sm text-white leading-snug tracking-tight">
                                {point.title}
                              </h4>
                            </div>
                            
                            <p className="text-xs text-slate-400 leading-relaxed font-sans">{point.desc}</p>
                            
                            <div className="font-mono text-[9px] sm:text-[10px] text-[#FF4D4D] font-semibold pt-1 uppercase tracking-wider leading-normal flex items-start sm:items-center gap-1.5 flex-wrap">
                              <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-500 animate-pulse mt-1 sm:mt-0 shrink-0" />
                              <span className="leading-snug">Target milestone: {point.milestone}</span>
                            </div>
                          </motion.div>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Core FAQ accordions Section */}
                  <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
                    <div className="text-center space-y-3">
                      <span className="text-xs font-mono font-bold text-primary-red uppercase block">Queries Desk</span>
                      <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-white tracking-tight">Frequently Asked Questions</h3>
                    </div>

                    <div className="space-y-4 text-left font-sans">
                      {FAQS.map((faq, idx) => {
                        const isOpen = openFaqIdx === idx;
                        return (
                          <div key={idx} className="bg-slate-900/40 rounded-2xl border border-white/5 overflow-hidden transition-all duration-200 hover:border-white/10">
                            <button
                              onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                              className="w-full p-5 flex justify-between items-center text-left cursor-pointer"
                            >
                              <span className="font-display font-bold text-xs sm:text-sm text-white">{faq.q}</span>
                              <ChevronDown className={`w-4 h-4 text-primary-red shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                            </button>
                            {isOpen && (
                              <div className="px-5 pb-5 text-xs text-slate-400 leading-relaxed border-t border-white/5 pt-3.5 font-sans">
                                {faq.a}
                              </div>
                            )}
                          </div>
                        );
                      })}
                    </div>
                  </div>

                  {/* Enrollment Call Section */}
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pb-10">
                    <ContactSection />
                  </div>

                </div>
              );
          }
        })()}
      </main>

      {/* FOOTER LAYER */}
      <Footer setPath={setPath} />

      {/* MATRIX LIGHT MODAL ADVISOR COMPONENT */}
      {advisorModal && (
        <div className="fixed inset-0 z-50 bg-[#030712]/90 backdrop-blur-md flex items-center justify-center p-4">
          <div className="glass-card max-w-md w-full rounded-2xl p-6 text-left border-red-500/20 relative space-y-5 animate-scaleUp">
            
            <div className="flex justify-between items-center border-b border-white/5 pb-3.5">
              <div className="flex items-center gap-2">
                <Cpu className="w-5 h-5 text-primary-red animate-pulse" />
                <h3 className="font-display font-bold text-sm text-white">AI Consultation Matrix</h3>
              </div>
              <button 
                onClick={() => setAdvisorModal(false)}
                className="text-xs text-slate-400 hover:text-white px-2 py-1 bg-slate-800 rounded-lg cursor-pointer"
              >
                CLOSE [X]
              </button>
            </div>

            {advisorStep === 0 && (
              <div className="space-y-4">
                <p className="text-xs text-slate-400 font-sans leading-relaxed">
                  Welcome to METRO Educational & Trading Academy\'s automated counselor routing. Identify your flagship objectives to determine matching certifications.
                </p>
                <div className="space-y-2">
                  <span className="text-[10px] font-mono text-slate-500 block uppercase font-bold">What is your primary academic goal?</span>
                  <button 
                    onClick={() => handleAdvisorNext('goal', 'forex')}
                    className="w-full text-left p-3.5 rounded-xl bg-slate-900/60 border border-white/10 hover:border-primary-red text-xs text-white cursor-pointer transition-all block font-display font-medium"
                  >
                    📈 Master Forex Technical Analysis & Risk Controls
                  </button>
                  <button 
                    onClick={() => handleAdvisorNext('goal', 'skills')}
                    className="w-full text-left p-3.5 rounded-xl bg-slate-900/60 border border-white/10 hover:border-primary-red text-xs text-white cursor-pointer transition-all block font-display font-medium"
                  >
                    🛠️ Gain Technical or Creative Career Skills
                  </button>
                </div>
              </div>
            )}

            {advisorStep === 1 && (
              <div className="space-y-4">
                <span className="text-[10px] font-mono text-slate-500 block uppercase font-bold">Rate your prior market exposure:</span>
                <div className="space-y-2">
                  {['None (Absolute Beginner)', 'Some Exposure (Retail trading charts)', 'Experienced (Struggling to be consistent)'].map((opt) => (
                    <button 
                      key={opt}
                      onClick={() => handleAdvisorNext('experience', opt)}
                      className="w-full text-left p-3 rounded-xl bg-slate-900/50 border border-white/5 hover:border-primary-red text-xs text-white cursor-pointer transition-all block font-sans"
                    >
                      {opt}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {advisorStep === 2 && (
              <div className="space-y-4">
                <span className="text-[10px] font-mono text-slate-500 block uppercase font-bold">Which category carries highest interest?</span>
                <div className="space-y-2">
                  {[
                    { id: 'tech', label: '🛡️ Cyber Security & Networks' },
                    { id: 'marketing', label: '📊 Growth Sourcing & Funnels' },
                    { id: 'creative', label: '🎬 Cinematic Media Post-Production' },
                    { id: 'academic', label: '🇬🇧 IELTS Language / CIE O&A Levels' }
                  ].map((cat) => (
                    <button 
                      key={cat.id}
                      onClick={() => handleAdvisorNext('prio', cat.id)}
                      className="w-full text-left p-3 rounded-xl bg-slate-900/50 border border-white/5 hover:border-primary-red text-xs text-white cursor-pointer transition-all block font-sans"
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {advisorStep === 3 && (
              <div className="space-y-4 text-center py-4 bg-red-600/5 rounded-2xl border border-red-500/15 p-4">
                <CheckCircle2 className="w-10 h-10 text-emerald-400 mx-auto" />
                <h4 className="font-display font-extrabold text-sm text-white">Advisory Matrix Complete</h4>
                <p className="text-xs text-slate-400 font-sans leading-normal">
                  Based on your goals, our algorithm matches you perfectly to:
                </p>
                <div className="p-3 bg-[#0F172A] border border-white/5 rounded-xl font-semibold text-xs text-white mb-2 font-display">
                  {COURSES.find(c => c.id === advisorResult)?.title || 'Forex Trading Mastery'}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setAdvisorModal(false);
                      setPath(`course-${COURSES.find(c => c.id === advisorResult)?.slug || 'forex-trading'}`);
                    }}
                    className="flex-1 bg-primary-red hover:bg-red-700 text-white font-display text-xs font-bold py-2.5 rounded-xl transition-all cursor-pointer"
                  >
                    Go to Selected Course
                  </button>
                  <button
                    onClick={() => setAdvisorModal(false)}
                    className="px-4 py-2.5 bg-slate-800 hover:bg-slate-700 text-slate-300 text-xs rounded-xl cursor-pointer"
                  >
                    Done
                  </button>
                </div>
              </div>
            )}

          </div>
        </div>
      )}

    </div>
  );
}
