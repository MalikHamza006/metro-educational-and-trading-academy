import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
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

// Dedicated data for the 11 professional academy courses matching requested layout list
const ACADEMY_PROGRAMS = [
  {
    title: "Forex Trading",
    category: "MARKETS & SMC",
    desc: "Master Smart Money Concepts, interbank liquidity patterns, and advanced risk engineering frameworks.",
    image: "https://i.postimg.cc/PqTq8YG4/trading-teaches1.jpg",
    slug: "forex-trading",
    duration: "12 Weeks",
    isHot: true
  },
  {
    title: "Cyber Security",
    category: "ENGINEERING SHIELD",
    desc: "Deploy penetration architectures, perform OWASP threat scans, and secure server networking structures.",
    image: "https://images.unsplash.com/photo-1550751827-4bd374c3f58b?auto=format&fit=crop&q=80&w=600",
    slug: "cyber-security",
    duration: "8 Weeks"
  },
  {
    title: "Web Development",
    category: "SOFTWARE DEVELOPMENT",
    desc: "Build lightning-fast responsive full-stack applications with React, Tailwind CSS, Express, and databases.",
    image: "https://i.postimg.cc/8CNCrM8m/website-coding.jpg",
    slug: "web-development",
    duration: "10 Weeks"
  },
  {
    title: "Graphic Designing",
    category: "CREATIVE MEDIA",
    desc: "Understand typographical contrast ratios, asymmetrical vector alignments, and corporate brand manuals.",
    image: "https://images.unsplash.com/photo-1626785774573-4b799315345d?auto=format&fit=crop&q=80&w=600",
    slug: "graphic-designing",
    duration: "8 Weeks"
  },
  {
    title: "Video Editing",
    category: "CREATIVE MEDIA",
    desc: "Edit retention-optimized short-form footage, apply Lumetri color correction, and craft detailed soundscapes.",
    image: "https://images.unsplash.com/photo-1626814026160-2237a95fc5a0?auto=format&fit=crop&q=80&w=600",
    slug: "video-editing",
    duration: "8 Weeks"
  },
  {
    title: "Digital Marketing",
    category: "MARKETING FUNNELS",
    desc: "Deploy Conversion Pixel API routines, advanced search optimization, and program campaign logic.",
    image: "https://images.unsplash.com/photo-1460925895917-afdab827c52f?auto=format&fit=crop&q=80&w=600",
    slug: "digital-marketing",
    duration: "6 Weeks"
  },
  {
    title: "E-commerce",
    category: "MARKETING FUNNELS",
    desc: "Manage high-turnover dropshipping campaigns, overseas suppliers, Shopify stores, and inventory pipelines.",
    image: "https://api.pnytrainings.com/uploads/images/courseimages/1755857403917-E-commerce marketing speacilist.png",
    slug: "e-commerce",
    duration: "6 Weeks"
  },
  {
    title: "IELTS",
    category: "ACADEMICS",
    desc: "Clear 8.0+ thresholds using systemic essay blueprints, mock review sessions, and examiner guidelines.",
    image: "https://images.unsplash.com/photo-1434030216411-0b793f4b4173?auto=format&fit=crop&q=80&w=600",
    slug: "ielts",
    duration: "6 Weeks"
  },
  {
    title: "Basic Computer Course",
    category: "ACADEMICS",
    desc: "Establish direct OS command, advanced spreadsheets layouts, digital data indexing, and office workflows.",
    image: "https://images.unsplash.com/photo-1531403009284-440f080d1e12?auto=format&fit=crop&q=80&w=600",
    slug: "basic-computer",
    duration: "4 Weeks"
  },
  {
    title: "Cambridge A & O Levels",
    category: "ACADEMICS",
    desc: "Secure top marks with elite examiner blueprints, conceptual workshops, and intensive past-paper drills.",
    image: "https://i.postimg.cc/43s3hVCv/classroom-pictures.jpg",
    slug: "cambridge-o-levels",
    duration: "Full Session"
  },
  {
    title: "9th & 10th Test Series",
    category: "ACADEMICS",
    desc: "Pass board exams with comprehensive syllabus diagnostics, scheduled revisions, and board paper mock reviews.",
    image: "https://images.unsplash.com/photo-1456513080510-7bf3a84b82f8?auto=format&fit=crop&q=80&w=600",
    slug: "test-series-9-10",
    duration: "3 Months"
  }
];

const getCourseImage = (slug: string): string => {
  const match = ACADEMY_PROGRAMS.find(p => p.slug === slug);
  if (match) return match.image;
  if (slug === 'cambridge-a-levels') {
    return "https://images.unsplash.com/photo-1523050854058-8df90110c9f1?auto=format&fit=crop&q=80&w=600";
  }
  return "https://images.unsplash.com/photo-1516321318423-f06f85e504b3?auto=format&fit=crop&q=80&w=600";
};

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
    <div className="min-h-screen bg-white text-slate-800 flex flex-col justify-between selection:bg-red-100 selection:text-primary-red font-sans antialiased relative overflow-x-hidden">
      {/* Decorative High-tech Global Grid & Glow Background */}
      <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(227,30,36,0.03)_1px,transparent_1px),linear-gradient(to_bottom,rgba(227,30,36,0.03)_1px,transparent_1px)] bg-[size:32px_32px] [mask-image:radial-gradient(ellipse_80%_80%_at_50%_0%,#000_70%,transparent_100%)] pointer-events-none z-0" />
      <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full max-w-7xl h-[1px] bg-gradient-to-r from-transparent via-red-500/10 to-transparent pointer-events-none z-0" />
      
      {/* Soft atmospheric red & slate glows spread globally across vertical sections for immersive premium scaling */}
      <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-red-600/[0.015] rounded-full filter blur-[140px] pointer-events-none z-0" />
      <div className="absolute top-[25%] left-[-10%] w-[450px] h-[450px] bg-red-600/[0.01] rounded-full filter blur-[120px] pointer-events-none z-0" />
      <div className="absolute top-[55%] right-[-10%] w-[500px] h-[500px] bg-red-600/[0.01] rounded-full filter blur-[130px] pointer-events-none z-0" />
      <div className="absolute bottom-[10%] left-[5%] w-[600px] h-[600px] bg-red-600/[0.005] rounded-full filter blur-[160px] pointer-events-none z-0" />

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
        <AnimatePresence mode="wait">
          <motion.div
            key={currentPath}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.3, ease: 'easeInOut' }}
          >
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
                    <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-slate-950 tracking-tight leading-tight md:leading-none">
                      Student Success Stories & Testimonials
                    </h2>
                    <p className="text-sm md:text-base text-slate-600 max-w-2xl mx-auto mt-4 font-sans">
                      Our interactive classroom learning focuses on real development, independent execution, and pure financial literacy concepts in Islamabad. Here is what our alumni achieve.
                    </p>
                  </div>

                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {REVIEWS.map((r, idx) => (
                      <div key={idx} className="bg-[#FAF9F9] border border-red-500/10 p-6 rounded-2xl text-left space-y-4 shadow-sm hover:border-primary-red/25 transition-colors">
                        <div className="flex items-center gap-4">
                          <AvatarDoodle name={r.name} size={48} />
                          <div>
                            <h4 className="font-display font-bold text-sm text-slate-900 leading-none">{r.name}</h4>
                            <span className="text-[10px] font-mono text-slate-500 block mt-1">{r.role}</span>
                          </div>
                        </div>

                        <p className="text-xs text-slate-600 leading-relaxed font-sans">{r.text}</p>

                        <div className="flex items-center gap-1.5 p-2 bg-red-500/5 rounded-lg border border-red-500/10 font-mono text-[9px] text-primary-red font-semibold w-fit">
                          <ShieldCheck className="w-4 h-4" />
                          <span>ALUMNI STANDING: {r.achievement}</span>
                        </div>
                      </div>
                    ))}
                  </div>

                  <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 bg-[#FAF9F9] p-8 rounded-2xl border border-red-500/10">
                    <h3 className="font-display font-bold text-lg text-slate-900 mb-6">METRO Educational & Trading Academy Framework</h3>
                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-6 font-mono text-left">
                      <div className="p-4 bg-white rounded-xl border border-red-500/10">
                        <span className="text-slate-500 text-[10px] uppercase block mb-1">Active Alumni</span>
                        <span className="text-2xl font-bold text-slate-900">2,400+ Enrolled</span>
                      </div>
                      <div className="p-4 bg-white rounded-xl border border-red-500/10">
                        <span className="text-slate-500 text-[10px] uppercase block mb-1">Interactive Drills</span>
                        <span className="text-2xl font-bold text-slate-900">100% On-Site</span>
                      </div>
                      <div className="p-4 bg-white rounded-xl border border-red-500/10">
                        <span className="text-slate-500 text-[10px] uppercase block mb-1">Live Sessions</span>
                        <span className="text-2xl font-bold text-primary-red">Daily Batches</span>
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
                    <h2 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-slate-950 tracking-tight leading-tight">
                      Explore Professional Pathways
                    </h2>
                    <p className="text-slate-600 text-xs md:text-sm max-w-2xl mx-auto mt-4 leading-normal font-sans">
                      Whether targeting professional Forex trading mastery or future-ready technical, creative, or language bands, METRO Educational & Trading Academy supports your advancement.
                    </p>
                  </div>

                  {/* Directory controls */}
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-6">
                    <div className="flex flex-col md:flex-row gap-4 justify-between items-center bg-[#FAF9F9] p-4 rounded-2xl border border-red-500/10 shadow-sm">
                      
                      {/* Search box */}
                      <div className="relative w-full md:w-80">
                        <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                        <input
                          type="text"
                          placeholder="Search for program details..."
                          value={searchQuery}
                          onChange={(e) => setSearchQuery(e.target.value)}
                          className="w-full bg-white border border-red-500/15 rounded-xl pl-10 pr-4 py-2 text-xs focus:outline-none focus:border-red-500 text-slate-800 font-sans"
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
                            className={`px-3.5 py-1.5 rounded-lg text-[11px] font-mono tracking-wider uppercase shrink-0 cursor-pointer transition-colors ${selectedCategory === tab.id ? 'bg-primary-red text-white' : 'bg-white text-slate-600 border border-red-500/10 hover:border-red-500/20 hover:text-primary-red'}`}
                          >
                            {tab.label}
                          </button>
                        ))}
                      </div>

                    </div>

                    {/* Filtered grid output */}
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                      {filteredCourses.map((c) => (
                        <div 
                          key={c.id} 
                          className="cursor-pointer group relative flex h-full flex-col overflow-hidden outline-none rounded-3xl border border-red-200/40 bg-white/60 p-1 backdrop-blur-xl shadow-[0_25px_60px_-25px_rgba(227,30,36,0.12)] transition-all duration-350 hover:-translate-y-1 hover:shadow-[0_35px_80px_-30px_rgba(227,30,36,0.22)] focus-within:-translate-y-1 focus-within:shadow-[0_35px_80px_-30px_rgba(227,30,36,0.22)]"
                          onClick={() => setPath(`course-${c.slug}`)}
                        >
                          <span className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-red-400/50 to-transparent"></span>
                          
                          <div className="flex h-full flex-col overflow-hidden rounded-[calc(1.5rem-4px)] bg-white/95">
                            <div className="relative aspect-[4/3] w-full overflow-hidden">
                              <img 
                                alt={c.title} 
                                loading="lazy" 
                                referrerPolicy="no-referrer"
                                className="object-cover w-full h-full transition duration-700 group-hover:scale-105" 
                                src={getCourseImage(c.slug)} 
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-white/70 via-white/10 to-transparent"></div>
                              <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.15em] text-[#E31E24] shadow-sm">
                                Course spotlight<span className="h-1.5 w-1.5 rounded-full bg-[#E31E24] animate-pulse"></span>
                              </div>
                              {c.isFlagship && (
                                <div className="absolute right-4 top-4 bg-[#E31E24] text-white text-[9px] font-mono px-2.5 py-1 rounded-full font-bold tracking-widest uppercase shadow">
                                  FLAGSHIP
                                </div>
                              )}
                            </div>

                            <div className="flex flex-1 flex-col gap-3 px-5 py-6">
                              <div className="space-y-1.5 text-center flex-1">
                                <span className="text-[9px] font-mono tracking-widest text-[#E31E24] uppercase font-bold block">
                                  {c.category} PATHWAY
                                </span>
                                <h3 className="text-base font-display font-extrabold leading-tight text-slate-900 transition-colors group-hover:text-primary-red" title={c.title}>
                                  {c.title}
                                </h3>
                                <p className="text-xs leading-relaxed text-slate-600 line-clamp-3 font-sans mt-2">
                                  {c.shortDesc}
                                </p>
                              </div>

                              <div className="mt-auto flex flex-col gap-3 pt-3 border-t border-red-500/5">
                                <div className="flex items-center justify-center gap-4 text-[10px] font-mono text-slate-500">
                                  <span>Duration: <strong className="text-slate-800">{c.duration}</strong></span>
                                  <span>•</span>
                                  <span>Level: <strong className="text-slate-800">{c.level}</strong></span>
                                </div>
                                
                                <div className="flex items-center justify-center gap-1.5 text-[9px] font-mono uppercase tracking-[0.2em] text-[#E31E24] font-bold">
                                  <span className="h-1.5 w-1.5 rounded-full bg-[#E31E24] animate-pulse"></span>
                                  Ready to explore
                                </div>

                                <button
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setPath(`course-${c.slug}`);
                                  }}
                                  className="group/button relative inline-flex items-center justify-center overflow-hidden rounded-full border border-red-400/35 bg-red-50/50 px-5 py-2 text-[11px] font-bold text-primary-red transition-all duration-300 hover:border-[#E31E24] hover:bg-[#E31E24] hover:text-white focus:outline-none cursor-pointer"
                                  aria-label={`View details of ${c.title}`}
                                >
                                  <span className="relative z-10 tracking-wide font-display">View Course Details</span>
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>

                    {filteredCourses.length === 0 && (
                      <div className="text-center py-16 space-y-2">
                        <HelpCircle className="w-8 h-8 text-red-500/30 mx-auto" strokeWidth={1.5} />
                        <h4 className="font-display font-medium text-slate-800">No Match Found</h4>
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
                        <p className="text-xs text-[#94A3B8] font-sans">Get detailed section targets, outcomes lists, curriculum structures, and certification requirements.</p>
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
                  <div className="relative pt-6 pb-16 sm:pt-12 sm:pb-20 md:py-28 overflow-hidden border-b border-red-500/10">
                    {/* Glowing grid overlay and decorative elements */}
                    <div className="absolute inset-0 bg-[linear-gradient(to_right,rgba(227,30,36,0.015)_1px,transparent_1px),linear-gradient(to_bottom,rgba(227,30,36,0.015)_1px,transparent_1px)] bg-[size:24px_24px] [mask-image:radial-gradient(ellipse_60%_50%_at_50%_0%,#000_80%,transparent_100%)] pointer-events-none" />
                    <div className="absolute top-0 right-1/4 w-[500px] h-[500px] bg-red-600/[0.008] rounded-full filter blur-[140px] pointer-events-none" />
                    
                    {/* High-tech ambient diagonal lights */}
                    <div className="absolute top-12 left-1/2 -translate-x-1/2 w-[600px] h-[1px] bg-gradient-to-r from-transparent via-red-500/15 to-transparent pointer-events-none" />

                    <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
                        
                        {/* Hero Text */}
                        <div className="lg:col-span-6 space-y-6 sm:space-y-7 text-left">
                          <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-red-600/10 text-primary-red border border-red-500/15 rounded-full font-mono text-[9px] xs:text-[10px] uppercase font-bold tracking-widest leading-none shadow-md shadow-red-200/10 backdrop-blur-sm w-fit">
                            <span className="flex h-2 w-2 relative shrink-0">
                              <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-red-400 opacity-75"></span>
                              <span className="relative inline-flex rounded-full h-2 w-2 bg-red-500"></span>
                            </span>
                            <span className="truncate">Pakistan's Leading Trading Authority</span>
                          </div>

                          <h2 className="font-display font-extrabold text-3xl sm:text-5xl xl:text-6xl text-slate-950 tracking-tight leading-[1.1] md:leading-[1.05] max-w-xl">
                            Master Forex Trading & <span className="text-transparent bg-clip-text bg-gradient-to-r from-red-600 to-primary-red relative">Future-Ready</span> Skills
                          </h2>

                          <p className="text-xs sm:text-sm md:text-base text-slate-600 font-sans leading-relaxed max-w-xl">
                            Master professional Forex trading and critical digital disciplines live on-site in Islamabad. Build real execution portfolios, command SMC pathways, and bypass dry theoretical handouts under senior mentors.
                          </p>

                          <div className="flex flex-col xs:flex-row items-stretch xs:items-center gap-3.5 pt-2">
                            <button
                              onClick={() => setPath('course-forex-trading')}
                              className="bg-primary-red hover:bg-red-700 text-white font-display font-bold text-xs px-6 py-4 rounded-xl shadow-lg shadow-red-200 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 transform cursor-pointer flex items-center justify-center gap-2 group w-full xs:w-auto"
                            >
                              <span>Start Trading Journey</span>
                              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
                            </button>
                            <button
                              onClick={() => setPath('courses')}
                              className="bg-[#FAF9F9] hover:bg-zinc-100 text-slate-800 font-display font-bold text-xs px-6 py-4 rounded-xl border border-red-500/10 hover:border-red-500/20 transition-all duration-300 hover:-translate-y-0.5 active:translate-y-0 transform cursor-pointer text-center w-full xs:w-auto"
                            >
                              Explore Courses
                            </button>
                          </div>

                          {/* Stat items */}
                          <div className="grid grid-cols-3 gap-2 sm:gap-3 border-t border-red-500/10 pt-6 mt-6 max-w-md font-mono">
                            <div className="p-2 sm:p-3 bg-[#FAF9F9] border border-red-500/10 rounded-xl hover:border-primary-red/15 transition-colors">
                              <span className="text-lg sm:text-2xl font-bold text-slate-950 block tracking-tight">12+</span>
                              <span className="text-[8px] xs:text-[9px] text-slate-500 uppercase font-bold mt-1 block leading-normal">Active Courses</span>
                            </div>
                            <div className="p-2 sm:p-3 bg-[#FAF9F9] border border-red-500/10 rounded-xl hover:border-primary-red/15 transition-colors">
                              <span className="text-lg sm:text-2xl font-bold text-slate-950 block tracking-tight">100%</span>
                              <span className="text-[8px] xs:text-[9px] text-slate-500 uppercase font-bold mt-1 block leading-normal">On-Site Focus</span>
                            </div>
                            <div className="p-2 sm:p-3 bg-[#FAF9F9] border border-red-500/10 rounded-xl hover:border-primary-red/15 transition-colors">
                              <span className="text-lg sm:text-2xl font-bold text-primary-red block tracking-tight">Daily</span>
                              <span className="text-[8px] xs:text-[9px] text-slate-500 uppercase font-bold mt-1 block leading-normal">Live Drill Rooms</span>
                            </div>
                          </div>
                        </div>

                        {/* Hero Right Visuals: Interactive dashboard panel */}
                        <div className="lg:col-span-6 w-full mt-6 lg:mt-0">
                          <div className="relative">
                            {/* Glowing shadow under terminal card */}
                            <div className="absolute inset-x-2 -inset-y-2 bg-gradient-to-r from-red-600 to-red-900 rounded-2xl opacity-5 blur-2xl pointer-events-none" />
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
                      <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-950 tracking-tight">
                        Trading Education Methodology
                      </h3>
                      <p className="text-slate-600 text-xs md:text-sm font-sans leading-relaxed">
                        Say goodbye to generic oscillators and trendline breakout templates. Our structural program guides candidates straight through interbank mechanics.
                      </p>
                    </motion.div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 text-left">
                      {[
                        { title: 'Technical Analysis', desc: 'Surgical candlestick study, Break of Structure patterns, Fair Value Gaps, and price algorithms.' },
                        { title: 'Fundamental Analysis', desc: 'Central bank interest rates, CPI macroeconomic tables, and G10 asset report tracking.' },
                        { title: 'Risk Management', desc: 'Mathematical position sizing, dynamic leverage guidelines, and strict capital drawdowns.' },
                        { title: 'Trading Psychology', desc: 'Behavioral templates to master emotional control and eliminate fear or FOMO.' },
                        { title: 'Live Sessions', desc: 'Join physical trading rooms to track live execution and order blocks in real time.' },
                        { title: 'Market Structure', desc: 'Deconstruct smart money concepts, liquidity sweeps, and systemic stop hunts.' }
                      ].map((item, idx) => (
                        <motion.div 
                          key={idx} 
                          className="bg-[#FAF9F9] border border-red-500/10 p-5 sm:p-6 rounded-2xl transition-all hover:border-red-500/20 font-sans group cursor-default"
                          initial={{ opacity: 0, y: 24 }}
                          whileInView={{ opacity: 1, y: 0 }}
                          viewport={{ once: true, margin: "-60px" }}
                          transition={{ duration: 0.5, delay: idx * 0.08 }}
                          whileHover={{ 
                            y: -4, 
                            borderColor: "rgba(227, 30, 36, 0.25)",
                            backgroundColor: "#ffffff"
                          }}
                        >
                          <span className="font-mono text-xs text-primary-red font-bold mb-2.5 block">Module 0{idx + 1}</span>
                          <h4 className="font-display font-extrabold text-base text-slate-950 mb-2">{item.title}</h4>
                          <p className="text-xs text-slate-600 leading-relaxed font-sans">{item.desc}</p>
                        </motion.div>
                      ))}
                    </div>
                  </div>

                  {/* Forex Trading Mastery Program: Flagship Display */}
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                    <motion.div 
                      className="relative rounded-3xl border border-primary-red/15 bg-white p-5 sm:p-12 overflow-hidden text-left shadow-md shadow-red-100"
                      initial={{ opacity: 0, y: 30 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true, margin: "-50px" }}
                      transition={{ duration: 0.6 }}
                    >
                      {/* Ambient visual background highlights */}
                      <div className="absolute top-0 right-0 w-96 h-96 bg-red-600/[0.015] rounded-full filter blur-[120px] pointer-events-none" />
                      <div className="absolute -bottom-10 -left-10 w-64 h-64 bg-red-900/[0.015] rounded-full filter blur-[100px] pointer-events-none" />

                      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center relative z-10">
                        {/* Program stats & information */}
                        <div className="lg:col-span-7 space-y-6">
                          <motion.div 
                            className="inline-flex items-center gap-1.5 px-3 py-1 bg-red-600/10 text-primary-red border border-red-500/20 rounded-full font-mono text-[10px] uppercase font-bold tracking-widest leading-none w-fit"
                            whileHover={{ scale: 1.05 }}
                            transition={{ type: "spring", stiffness: 400, damping: 10 }}
                          >
                            <Sparkles className="w-3.5 h-3.5" />
                            <span>Flagship Academic Program</span>
                          </motion.div>

                          <h3 className="font-display font-extrabold text-3xl sm:text-4xl text-slate-950 tracking-tight leading-tight md:leading-none">
                            The Forex Trading Mastery Program
                          </h3>

                          <p className="text-slate-600 text-xs md:text-sm leading-relaxed font-sans">
                            Designed for disciplined retail portfolio growth. Over 12 weeks, progress from raw order book mechanics straight to active on-site physical terminal practice under senior coaches.
                          </p>

                          {/* Quick checklist */}
                          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3.5 pt-2">
                            {[
                              'Smart Money Concepts (SMC) core',
                              'Dual international CFMP degree accreditation',
                              'Direct premium Live Trading Room entry',
                              'Live physical workshop simulation sessions'
                            ].map((li, idx) => (
                              <div key={idx} className="flex items-center gap-2 font-sans text-xs text-slate-700">
                                <Check className="w-4 h-4 text-primary-red shrink-0" />
                                <span>{li}</span>
                              </div>
                            ))}
                          </div>

                          <div className="flex flex-col sm:flex-row sm:items-center gap-4 pt-4">
                            <button
                              onClick={() => setPath('course-forex-trading')}
                              className="bg-[#E31E24] hover:bg-red-700 text-white font-display font-bold text-xs px-6 py-4 rounded-xl transition-all shadow-md shadow-red-200 cursor-pointer text-center"
                            >
                              Explore Curriculum Roadmap
                            </button>
                            <button
                              onClick={() => setPath('contact')}
                              className="text-slate-800 hover:text-primary-red font-display text-xs font-semibold hover:underline cursor-pointer flex items-center justify-center sm:justify-start gap-1.5 py-2 sm:py-0"
                            >
                              <span>Enroll in trading</span>
                              <ArrowRight className="w-3.5 h-3.5" />
                            </button>
                          </div>
                        </div>

                        {/* Dynamic visual badge */}
                        <div className="lg:col-span-5 flex justify-center">
                          <div className="w-full max-w-sm bg-[#FAF9F9] rounded-2xl border border-red-500/10 p-6 space-y-4 font-mono relative">
                            <div className="absolute top-1 right-1 p-2 bg-red-600/10 rounded text-[9px] text-primary-red font-bold uppercase leading-none">
                              12 Weeks Course
                            </div>
                            <span className="text-[10px] text-slate-500 uppercase font-bold block">Curriculum Highlights</span>
                            
                            <div className="space-y-3 text-xs text-left">
                              <div className="p-3 bg-white rounded-xl border border-red-500/10">
                                <span className="text-primary-red text-[10px] font-bold block mb-0.5">Weeks 1-3: Market Mechanics</span>
                                <span className="text-slate-600">Spreads matrices, bidding, and interbank liquidity sweeps context.</span>
                              </div>
                              <div className="p-3 bg-white rounded-xl border border-red-500/10">
                                <span className="text-primary-red text-[10px] font-bold block mb-0.5">Weeks 4-7: SMC & Order Blocks</span>
                                <span className="text-slate-600">Mitigations, change of characters, and Fair Value Gaps.</span>
                              </div>
                              <div className="p-3 bg-white rounded-xl border border-red-500/10">
                                <span className="text-primary-red text-[10px] font-bold block mb-0.5">Weeks 8-12: Live Terminal Execution</span>
                                <span className="text-slate-600">Real-time chart execution, live simulator practice, and risk tracking on-site in Islamabad.</span>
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
                      <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-950 tracking-tight">Verified Student Reviews</h3>
                      <p className="text-xs md:text-sm text-slate-600 font-sans leading-relaxed">
                        Read authentic feedback logged by our student community in Islamabad. Bypassing boring theoretical slides, our physical classes focus on interactive drills and risk management rules.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                      {REVIEWS.map((review) => (
                        <div key={review.id} className="bg-[#FAF9F9] border border-red-500/10 p-5 sm:p-6 rounded-2xl text-left flex flex-col justify-between shadow-sm">
                          <div className="space-y-4">
                            <div className="flex items-center gap-1">
                              {[...Array(review.rating)].map((_, i) => (
                                <Star key={i} className="w-4 h-4 text-primary-red fill-primary-red" />
                              ))}
                            </div>
                            <p className="text-xs text-slate-600 leading-relaxed font-sans">
                              "{review.text}"
                            </p>
                          </div>
                          
                          <div className="flex items-center gap-3.5 mt-6 pt-5 border-t border-red-500/10">
                            <AvatarDoodle name={review.name} size={40} />
                            <div>
                              <h4 className="font-display font-bold text-xs text-slate-900 leading-none">{review.name}</h4>
                              <span className="text-[10px] font-mono text-slate-500 block mt-1 tracking-wide">{review.role}</span>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Islamabad On-Site Campus & Live Labs Tour Showcase - Interactive Gallery with professional adjustments */}
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                    <div className="text-center max-w-3xl mx-auto space-y-3">
                      <span className="text-xs font-mono font-bold text-primary-red uppercase tracking-widest block">PHYSICAL CAMPUS FACILITIES</span>
                      <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-950 tracking-tight">On-Site Campus & Live Interactive Labs</h3>
                      <p className="text-xs md:text-sm text-slate-600 font-sans leading-relaxed">
                        Step inside Pakistan's gold-standard practical learning space in Islamabad. Explore our high-fidelity computer systems, personalized mentorship desks, and live trading screen environments built for independent mastery.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
                      {[
                        { 
                          title: "Modern Training Terminals", 
                          badge: "Interactive Classroom", 
                          desc: "Equipped with state-of-the-art workstations, high-speed networking, and synchronous mentor monitors mapping structures.", 
                          image: "https://i.postimg.cc/43s3hVCv/classroom-pictures.jpg",
                          sourceUrl: "https://postimg.cc/NKCt3yjL",
                          icon: <GraduationCap className="w-4 h-4 text-primary-red" />
                        },
                        { 
                          title: "Mentor-Student Coaching", 
                          badge: "Live Mentorship Session", 
                          desc: "One-on-one trade log inspections, rule-based setup reviews, and high-discipline live market practice directly with Haris Munir.", 
                          image: "https://i.postimg.cc/43s3hVCv/classroom-pictures.jpg",
                          sourceUrl: "https://postimg.cc/NKCt3yjL",
                          icon: <Sparkles className="w-4 h-4 text-primary-red" />
                        },
                        { 
                          title: "Multi-Screen Live Trading", 
                          badge: "Execution Workspace", 
                          desc: "Interactive visual screens tracking institutional order flow, Smart Money Concepts (SMC) triggers, and daily volume metrics.", 
                          image: "https://i.postimg.cc/PqTq8YG4/trading-teaches1.jpg",
                          sourceUrl: "https://postimg.cc/mPp4vcgz",
                          icon: <TrendingUp className="w-4 h-4 text-primary-red" />
                        },
                        { 
                          title: "Full-Stack Code Station", 
                          badge: "Syntax Terminal", 
                          desc: "Crafting multi-tier React dashboards, configuring secure API systems, and deploying optimized cloud database queries.", 
                          image: "https://i.postimg.cc/8CNCrM8m/website-coding.jpg",
                          sourceUrl: "https://postimg.cc/3kfhsyxk",
                          icon: <Cpu className="w-4 h-4 text-primary-red" />
                        }
                      ].map((item, idx) => (
                        <div 
                          key={idx}
                          className="group relative flex h-full flex-col overflow-hidden outline-none rounded-3xl border border-red-200/40 bg-white/60 p-1 backdrop-blur-xl shadow-[0_25px_60px_-25px_rgba(227,30,36,0.12)] transition-all duration-350 hover:-translate-y-1 hover:shadow-[0_35px_80px_-30px_rgba(227,30,36,0.22)] focus-within:-translate-y-1 focus-within:shadow-[0_35px_80px_-30px_rgba(227,30,36,0.22)]"
                        >
                          <span className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-red-400/50 to-transparent"></span>
                          
                          <div className="flex h-full flex-col overflow-hidden rounded-[calc(1.5rem-4px)] bg-white/95">
                            <div className="relative aspect-[4/3] w-full overflow-hidden">
                              <img 
                                alt={item.title} 
                                loading="lazy" 
                                className="object-cover w-full h-full transition duration-700 group-hover:scale-105" 
                                src={item.image} 
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-white/70 via-white/10 to-transparent"></div>
                              <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.15em] text-[#E31E24] shadow-sm">
                                {item.badge}<span className="h-1.5 w-1.5 rounded-full bg-[#E31E24] animate-pulse"></span>
                              </div>
                            </div>

                            <div className="flex flex-1 flex-col gap-3 px-5 py-5 text-left">
                              <div className="space-y-1 w-full">
                                <div className="flex items-center gap-1.5">
                                  {item.icon}
                                  <h4 className="text-sm font-display font-extrabold text-slate-900 transition-colors group-hover:text-primary-red leading-none">
                                    {item.title}
                                  </h4>
                                </div>
                                <p className="text-[11px] leading-relaxed text-slate-600 font-sans mt-2">
                                  {item.desc}
                                </p>
                              </div>

                              <div className="mt-auto pt-3 border-t border-red-500/5 flex items-center justify-between">
                                <span className="text-[9px] font-mono text-slate-400 font-bold uppercase tracking-wider">
                                  Professional Grade
                                </span>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Dedicated Professional Course Academies Grid - 11 requested items */}
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                    <div className="text-center max-w-3xl mx-auto space-y-3">
                      <span className="text-xs font-mono text-primary-red uppercase tracking-widest block">Featured Academies</span>
                      <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-950 tracking-tight">Explore Our Professional Pathways</h3>
                      <p className="text-xs md:text-sm text-slate-600 font-sans leading-relaxed">
                        Join Pakistan's premier professional institute. Gain actual-world, terminal-directed execution skills across 11 key industry domains.
                      </p>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8">
                      {ACADEMY_PROGRAMS.map((p, idx) => (
                        <div 
                          key={idx}
                          className="cursor-pointer group relative flex h-full flex-col overflow-hidden outline-none rounded-3xl border border-red-200/40 bg-white/60 p-1 backdrop-blur-xl shadow-[0_25px_60px_-25px_rgba(227,30,36,0.12)] transition-all duration-350 hover:-translate-y-1 hover:shadow-[0_35px_80px_-30px_rgba(227,30,36,0.22)] focus-within:-translate-y-1 focus-within:shadow-[0_35px_80px_-30px_rgba(227,30,36,0.22)]"
                          onClick={() => setPath(`course-${p.slug}`)}
                        >
                          <span className="pointer-events-none absolute inset-x-10 top-0 h-px bg-gradient-to-r from-transparent via-red-400/50 to-transparent"></span>
                          
                          <div className="flex h-full flex-col overflow-hidden rounded-[calc(1.5rem-4px)] bg-white/95">
                            <div className="relative aspect-[4/3] w-full overflow-hidden">
                              <img 
                                alt={p.title} 
                                loading="lazy" 
                                referrerPolicy="no-referrer"
                                className="object-cover w-full h-full transition duration-500 group-hover:scale-105"
                                src={p.image}
                              />
                              <div className="absolute inset-0 bg-gradient-to-t from-white/70 via-white/10 to-transparent"></div>
                              <div className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full bg-white/90 px-3 py-1 text-[9px] font-bold uppercase tracking-[0.15em] text-[#E31E24] shadow-sm">
                                Course spotlight<span className="h-1.5 w-1.5 rounded-full bg-[#E31E24] animate-pulse"></span>
                              </div>
                              {p.isHot && (
                                <div className="absolute right-4 top-4 bg-[#E31E24] text-white text-[9px] font-mono px-2.5 py-1 rounded-full font-bold tracking-widest uppercase shadow">
                                  FLAGSHIP
                                </div>
                              )}
                            </div>
                            
                            <div className="flex flex-1 flex-col gap-3 px-5 py-6">
                              <div className="space-y-1.5 text-center flex-1">
                                <span className="text-[9px] font-mono tracking-widest text-[#E31E24] uppercase font-bold block">
                                  {p.category} PATHWAY
                                </span>
                                <h3 className="text-base font-display font-extrabold leading-tight text-slate-900 transition-colors group-hover:text-primary-red" title={p.title}>
                                  {p.title}
                                </h3>
                                <p className="text-xs leading-relaxed text-slate-600 line-clamp-3 font-sans mt-2">
                                  {p.desc}
                                </p>
                              </div>
                              
                              <div className="mt-auto flex flex-col gap-3 pt-3 border-t border-red-500/5">
                                <div className="flex items-center justify-center gap-4 text-[10px] font-mono text-slate-500">
                                  <span>Duration: <strong className="text-slate-800">{p.duration}</strong></span>
                                </div>
                                <div className="flex items-center justify-center gap-1.5 text-[9px] font-mono uppercase tracking-[0.2em] text-[#E31E24] font-bold">
                                  <span className="h-1.5 w-1.5 rounded-full bg-[#E31E24] animate-pulse"></span>
                                  Ready to explore
                                </div>
                                <button 
                                  type="button"
                                  onClick={(e) => {
                                    e.stopPropagation();
                                    setPath(`course-${p.slug}`);
                                  }}
                                  className="group/button relative inline-flex items-center justify-center overflow-hidden rounded-full border border-red-400/35 bg-red-50/50 px-5 py-2 text-[11px] font-bold text-primary-red transition-all duration-300 hover:border-[#E31E24] hover:bg-[#E31E24] hover:text-white focus:outline-none cursor-pointer"
                                >
                                  <span className="relative z-10 tracking-wide font-display">View Course Details</span>
                                </button>
                              </div>
                            </div>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Why Choose Metro Section (Integrates pillars nicely) */}
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
                    <div className="text-center max-w-3xl mx-auto space-y-3">
                      <span className="text-xs font-mono font-bold text-primary-red uppercase block">Institute Pillars</span>
                      <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-950 tracking-tight">The Academy Framework</h3>
                      <p className="text-xs md:text-sm text-slate-600 font-sans leading-relaxed">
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
                        <div key={idx} className="p-5 bg-[#FAF9F9] rounded-2xl border border-red-500/10 space-y-2 font-sans shadow-sm">
                          <CheckCircle2 className="w-5 h-5 text-primary-red mb-2" />
                          <h4 className="font-display font-bold text-sm text-slate-905">{p.title}</h4>
                          <p className="text-xs text-slate-600 leading-relaxed font-sans">{p.desc}</p>
                        </div>
                      ))}
                    </div>
                  </div>

                  {/* Career & Trading Roadmap Progressions */}
                  <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-14">
                    <div className="text-center max-w-3xl mx-auto space-y-3">
                      <span className="text-xs font-mono font-bold text-primary-red uppercase block">Trading Progression</span>
                      <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-950 tracking-tight">Career & Trading Roadmap</h3>
                      <p className="text-xs md:text-sm text-slate-600 font-sans leading-relaxed">
                        Follow the tested progression from raw market introduction to disciplined independent execution.
                      </p>
                    </div>

                    <div className="relative max-w-4xl mx-auto text-left pl-6 border-l border-red-500/15 space-y-10">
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
                          <div className="absolute -left-[31px] top-1.5 w-[11px] h-[11px] bg-primary-red rounded-full border border-white group-hover:scale-130 transition-transform duration-300 shadow-[0_0_8px_rgba(227,30,36,0.35)]" />
                          
                          <motion.div 
                            className="bg-[#FAF9F9] border border-red-500/10 rounded-2xl p-5 space-y-3 cursor-default transition-shadow"
                            whileHover={{ 
                              y: -4, 
                              borderColor: "rgba(227, 30, 36, 0.3)", 
                              backgroundColor: "#ffffff",
                              boxShadow: "0 10px 30px -10px rgba(0,0,0,0.05)"
                            }}
                            transition={{ type: "spring", stiffness: 400, damping: 25 }}
                          >
                            <div className="flex flex-col sm:flex-row sm:items-center gap-2 sm:gap-3">
                              <span className="text-[9px] sm:text-[10px] font-mono font-extrabold text-primary-red bg-red-600/10 border border-red-500/15 px-2 py-1 rounded uppercase tracking-wider leading-none w-fit shrink-0">
                                {point.step}
                              </span>
                              <h4 className="font-display font-bold text-xs sm:text-sm text-slate-950 leading-snug tracking-tight">
                                {point.title}
                              </h4>
                            </div>
                            
                            <p className="text-xs text-slate-600 leading-relaxed font-sans">{point.desc}</p>
                            
                            <div className="font-mono text-[9px] sm:text-[10px] text-primary-red font-bold pt-1 uppercase tracking-wider leading-normal flex items-start sm:items-center gap-1.5 flex-wrap">
                              <span className="inline-block w-1.5 h-1.5 rounded-full bg-red-600 animate-pulse mt-1 sm:mt-0 shrink-0" />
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
                      <h3 className="font-display font-extrabold text-2xl sm:text-3xl text-slate-950 tracking-tight">Frequently Asked Questions</h3>
                    </div>

                    <div className="space-y-4 text-left font-sans">
                      {FAQS.map((faq, idx) => {
                        const isOpen = openFaqIdx === idx;
                        return (
                          <div key={idx} className="bg-[#FAF9F9] rounded-2xl border border-red-500/10 overflow-hidden transition-all duration-200 hover:border-red-500/20 shadow-sm">
                            <button
                              onClick={() => setOpenFaqIdx(isOpen ? null : idx)}
                              className="w-full p-5 flex justify-between items-center text-left cursor-pointer"
                            >
                              <span className="font-display font-bold text-xs sm:text-sm text-slate-900">{faq.q}</span>
                              <ChevronDown className={`w-4 h-4 text-primary-red shrink-0 transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                            </button>
                            {isOpen && (
                              <div className="px-5 pb-5 text-xs text-slate-600 leading-relaxed border-t border-red-500/10 pt-3.5 font-sans">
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
          </motion.div>
        </AnimatePresence>
      </main>

      {/* FOOTER LAYER */}
      <Footer setPath={setPath} />

      {/* MATRIX LIGHT MODAL ADVISOR COMPONENT */}
      {advisorModal && (
        <div className="fixed inset-0 z-50 bg-slate-900/60 backdrop-blur-md flex items-center justify-center p-4">
          <div className="bg-white max-w-md w-full rounded-2xl p-6 text-left border border-red-500/15 relative space-y-5 animate-scaleUp shadow-2xl">
            
            <div className="flex justify-between items-center border-b border-red-500/10 pb-3.5">
              <div className="flex items-center gap-2">
                <Cpu className="w-5 h-5 text-primary-red animate-pulse" />
                <h3 className="font-display font-extrabold text-sm text-slate-950 font-bold">AI Consultation Matrix</h3>
              </div>
              <button 
                onClick={() => setAdvisorModal(false)}
                className="text-xs text-slate-600 hover:text-slate-900 px-2 py-1 bg-zinc-100 rounded-lg cursor-pointer"
              >
                CLOSE [X]
              </button>
            </div>

            {advisorStep === 0 && (
              <div className="space-y-4">
                <p className="text-xs text-slate-600 font-sans leading-relaxed">
                  Welcome to METRO Educational & Trading Academy's automated counselor routing. Identify your flagship objectives to determine matching certifications.
                </p>
                <div className="space-y-2">
                  <span className="text-[10px] font-mono text-slate-500 block uppercase font-bold">What is your primary academic goal?</span>
                  <button 
                    onClick={() => handleAdvisorNext('goal', 'forex')}
                    className="w-full text-left p-3.5 rounded-xl bg-[#FAF9F9] border border-red-500/10 hover:border-primary-red hover:bg-red-500/5 text-xs text-slate-800 cursor-pointer transition-all block font-display font-bold"
                  >
                    📈 Master Forex Technical Analysis & Risk Controls
                  </button>
                  <button 
                    onClick={() => handleAdvisorNext('goal', 'skills')}
                    className="w-full text-left p-3.5 rounded-xl bg-[#FAF9F9] border border-red-500/10 hover:border-primary-red hover:bg-red-500/5 text-xs text-slate-800 cursor-pointer transition-all block font-display font-bold"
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
                      className="w-full text-left p-3 rounded-xl bg-[#FAF9F9] border border-red-500/10 hover:border-primary-red hover:bg-red-500/5 text-xs text-slate-800 cursor-pointer transition-all block font-sans font-medium"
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
                      className="w-full text-left p-3 rounded-xl bg-[#FAF9F9] border border-red-500/10 hover:border-primary-red hover:bg-red-500/5 text-xs text-slate-800 cursor-pointer transition-all block font-sans font-medium"
                    >
                      {cat.label}
                    </button>
                  ))}
                </div>
              </div>
            )}

            {advisorStep === 3 && (
              <div className="space-y-4 text-center py-4 bg-red-600/5 rounded-2xl border border-red-500/15 p-4">
                <CheckCircle2 className="w-10 h-10 text-primary-red mx-auto" />
                <h4 className="font-display font-extrabold text-sm text-slate-950">Advisory Matrix Complete</h4>
                <p className="text-xs text-slate-600 font-sans leading-normal">
                  Based on your goals, our algorithm matches you perfectly to:
                </p>
                <div className="p-3 bg-white border border-red-500/10 rounded-xl font-bold text-xs text-primary-red mb-2 font-display">
                  {COURSES.find(c => c.id === advisorResult)?.title || 'Forex Trading Mastery'}
                </div>
                <div className="flex gap-2">
                  <button
                    onClick={() => {
                      setAdvisorModal(false);
                      setPath(`course-${COURSES.find(c => c.id === advisorResult)?.slug || 'forex-trading'}`);
                    }}
                    className="flex-1 bg-primary-red hover:bg-red-700 text-white font-display text-xs font-bold py-2.5 rounded-xl transition-all cursor-pointer shadow-sm"
                  >
                    Go to Selected Course
                  </button>
                  <button
                    onClick={() => setAdvisorModal(false)}
                    className="px-4 py-2.5 bg-zinc-100 hover:bg-zinc-200 text-slate-800 text-xs rounded-xl cursor-pointer font-bold"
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
