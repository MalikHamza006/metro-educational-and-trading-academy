import React, { useState } from 'react';
import { Course } from '../types';
import { Clock, GraduationCap, Award, BookOpen, Star, UserCheck, ShieldCheck, Mail, Send, CheckCircle, ChevronRight, ChevronDown } from 'lucide-react';
import { AvatarDoodle } from './AvatarDoodle';

interface CourseDetailProps {
  course: Course;
  onEnrollSuccess: () => void;
}

export default function CourseDetail({ course, onEnrollSuccess }: CourseDetailProps) {
  const [activeTab, setActiveTab] = useState<number>(0);
  const [formData, setFormData] = useState({ name: '', email: '', phone: '', comments: '' });
  const [submitted, setSubmitted] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(null);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!formData.name || !formData.email || !formData.phone) return;
    setSubmitted(true);
    setTimeout(() => {
      onEnrollSuccess();
    }, 1500);
  };

  const toggleFaq = (idx: number) => {
    setOpenFaq(prev => prev === idx ? null : idx);
  };

  return (
    <div className="min-h-screen bg-[#030712] pt-8 pb-16">
      {/* Premium Dynamic Hero Banner */}
      <div className="relative border-b border-white/5 bg-[#070b19] overflow-hidden py-16 md:py-24">
        {/* Glow accent */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-red-600/5 rounded-full filter blur-[120px] pointer-events-none" />
        <div className="absolute bottom-0 left-10 w-64 h-64 bg-slate-900 rounded-full filter blur-[100px] pointer-events-none" />

        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            {/* Banner Titles */}
            <div className="lg:col-span-7 space-y-5 text-left">
              <div className="flex flex-wrap items-center gap-2">
                <span className="text-xs font-mono font-bold tracking-widest uppercase bg-red-600/10 text-primary-red border border-red-500/20 px-3 py-1 rounded-full">
                  {course.category} program
                </span>
                {course.isFlagship && (
                  <span className="text-xs font-mono font-bold tracking-widest uppercase bg-amber-500/10 text-amber-400 border border-amber-500/20 px-3 py-1 rounded-full">
                    Flagship Offering
                  </span>
                )}
              </div>

              <h1 className="font-display font-extrabold text-3xl sm:text-4xl md:text-5xl text-white tracking-tight leading-tight md:leading-none">
                {course.title}
              </h1>

              <p className="text-[#94A3B8] text-base md:text-lg leading-relaxed max-w-2xl font-sans">
                {course.shortDesc}
              </p>

              {/* Badges strip */}
              <div className="flex flex-wrap items-center gap-6 pt-2 font-mono text-xs text-slate-400">
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-primary-red" />
                  <span>Duration: <strong className="text-white">{course.duration}</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <GraduationCap className="w-4 h-4 text-primary-red" />
                  <span>Level: <strong className="text-white">{course.level}</strong></span>
                </div>
                <div className="flex items-center gap-2">
                  <Star className="w-4 h-4 text-amber-400 fill-amber-400" />
                  <span>Rating: <strong className="text-white">{course.rating} / 5.0</strong></span>
                </div>
              </div>
            </div>

            {/* Quick Pricing widget card */}
            <div className="lg:col-span-5">
              <div className="glass-card rounded-2xl p-6 border-red-500/15 relative">
                <span className="text-[10px] font-mono tracking-wider text-slate-400 uppercase block mb-1">Academic Investment</span>
                <div className="text-3xl font-mono font-bold text-white mb-2">
                  {course.price}
                </div>
                <div className="flex items-center gap-2 text-[#94A3B8] text-xs font-sans mb-5 pb-5 border-b border-white/5">
                  <Award className="w-4 h-4 text-emerald-400 shrink-0" />
                  <span>Includes international: <strong>{course.certification}</strong></span>
                </div>

                <div className="space-y-2.5 text-left text-xs font-mono">
                  <div className="flex items-center gap-2 text-slate-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                    <span>Permanent Live Dashboard Access</span>
                  </div>
                  <div className="flex items-center gap-2 text-slate-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-500" />
                    <span>Free examiner mock assessments</span>
                  </div>
                </div>
              </div>
            </div>

          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mt-12">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
          
          {/* Detailed Course Content */}
          <div className="lg:col-span-7 space-y-10 text-left">
            
            {/* Overview section */}
            <div className="space-y-4">
              <h2 className="font-display font-bold text-xl text-white border-l-2 border-primary-red pl-3">Program Overview</h2>
              <p className="text-[#94A3B8] text-sm leading-relaxed font-sans whitespace-pre-line">
                {course.overview}
              </p>
            </div>

            {/* Learning outcomes bento block */}
            <div className="space-y-4">
              <h3 className="font-display font-semibold text-lg text-white">What You Will Achieve</h3>
              <div className="grid grid-cols-1 gap-3.5">
                {course.outcomes.map((outcome, idx) => (
                  <div key={idx} className="flex items-start gap-3 p-4 bg-slate-900/30 rounded-xl border border-white/5">
                    <div className="p-1 bg-red-600/10 text-primary-red rounded-lg mt-0.5">
                      <CheckCircle className="w-4 h-4" />
                    </div>
                    <span className="text-xs text-slate-300 leading-normal font-sans">{outcome}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Specialized Curriculum Tabs */}
            <div className="space-y-4">
              <h3 className="font-display font-semibold text-lg text-white">Interactive Curriculum Roadmap</h3>
              <div className="flex gap-2 sm:gap-2.5 overflow-x-auto pb-2 border-b border-white/5 scrollbar-thin scrollbar-thumb-white/10 scrollbar-track-transparent">
                {course.curriculum.map((section, idx) => (
                  <button
                    key={idx}
                    onClick={() => setActiveTab(idx)}
                    className={`px-3.5 sm:px-4 py-2 rounded-lg text-xs font-mono shrink-0 cursor-pointer transition-all duration-200 ${
                      activeTab === idx 
                        ? 'bg-primary-red text-white shadow-lg shadow-red-950/40 border border-primary-red/50 scale-[1.02]' 
                        : 'bg-slate-900/50 text-[#94A3B8] hover:text-white border border-white/5'
                    }`}
                  >
                    Phase {idx + 1}
                  </button>
                ))}
              </div>

              <div className="p-4 sm:p-5 bg-slate-900/40 rounded-xl border border-white/5 space-y-3">
                <span className="text-xs font-mono text-primary-red block uppercase font-bold tracking-wider">
                  {course.curriculum[activeTab]?.section}
                </span>
                <ul className="space-y-3 font-sans text-xs text-slate-300">
                  {course.curriculum[activeTab]?.items.map((item, idx) => (
                    <li key={idx} className="flex items-start gap-2.5 leading-relaxed">
                      <ChevronRight className="w-3.5 h-3.5 text-primary-red opacity-70 shrink-0 mt-0.5" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            {/* Certified Lead Instructor card */}
            <div className="p-5 sm:p-6 bg-[#0F172A]/50 rounded-2xl border border-white/5 flex flex-col sm:flex-row gap-4 sm:gap-5 items-center sm:items-start text-center sm:text-left">
              <div className="shrink-0">
                <AvatarDoodle name={course.instructor.name} size={64} />
              </div>
              <div className="space-y-2 w-full font-sans">
                <div className="flex flex-col xs:flex-row items-center sm:items-start gap-1.5 sm:gap-2 justify-center sm:justify-start">
                  <h4 className="font-display font-medium text-white text-base leading-snug">{course.instructor.name}</h4>
                  <span className="text-[8px] xs:text-[9px] font-mono tracking-wider text-primary-red uppercase border border-red-500/10 bg-red-600/5 px-2 py-0.5 rounded w-fit">Faculty chair</span>
                </div>
                <p className="text-xs text-[#94A3B8] leading-none font-sans mt-0.5">{course.instructor.title}</p>
                <p className="text-xs text-slate-400 leading-normal font-sans">
                  {course.instructor.bio}
                </p>
              </div>
            </div>

            {/* Course Specific FAQs */}
            {course.faq.length > 0 && (
              <div className="space-y-4 pt-4">
                <h3 className="font-display font-semibold text-lg text-white">Course Queries & Answers</h3>
                <div className="space-y-3">
                  {course.faq.map((fq, idx) => {
                    const isOpen = openFaq === idx;
                    return (
                      <div key={idx} className="bg-slate-900/30 rounded-xl border border-white/5 overflow-hidden">
                        <button 
                          onClick={() => toggleFaq(idx)}
                          className="w-full p-4 flex justify-between items-center text-left text-xs font-display font-medium text-white cursor-pointer"
                        >
                          <span>{fq.q}</span>
                          <ChevronDown className={`w-4 h-4 text-primary-red transition-transform duration-200 ${isOpen ? 'rotate-180' : ''}`} />
                        </button>
                        {isOpen && (
                          <p className="px-4 pb-4.5 text-xs text-slate-400 leading-relaxed font-sans">
                            {fq.a}
                          </p>
                        )}
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

          </div>

          {/* Secure Enrollment Contact side widget */}
          <div className="lg:col-span-5">
            <div className="sticky top-28 glass-card rounded-2xl p-6 relative border-red-500/10">
              <div className="absolute top-0 right-0 w-32 h-32 bg-red-600/5 rounded-full filter blur-2xl pointer-events-none" />

              <div className="flex items-center gap-2 border-b border-white/5 pb-4.5 mb-5 text-left">
                <div className="p-2 bg-red-600/10 text-primary-red rounded-xl border border-red-500/20">
                  <UserCheck className="w-5 h-5" />
                </div>
                <div>
                  <h3 className="font-display font-bold text-white text-base">Admissions Directory</h3>
                  <p className="text-[11px] text-slate-500 font-sans">Secure custom reservation seat and counselor slot.</p>
                </div>
              </div>

              {submitted ? (
                <div className="text-center py-10 space-y-3 bg-red-600/5 rounded-xl border border-red-500/10 p-4">
                  <ShieldCheck className="w-10 h-10 text-emerald-400 mx-auto animate-pulse" />
                  <h4 className="font-display font-bold text-white text-sm">Application Logged</h4>
                  <p className="text-xs text-slate-400 font-sans leading-relaxed">
                    An academic advisor has booked a placement routing for the client profile. A secure SMS/Email ticket has registered to your phone.
                  </p>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-4 text-left">
                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono tracking-wider text-slate-400 uppercase">Your Professional Name</label>
                    <input 
                      type="text" 
                      required
                      placeholder="e.g. Abdullah Khan"
                      value={formData.name}
                      onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                      className="w-full bg-[#030712] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-primary-red font-sans"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono tracking-wider text-slate-400 uppercase">Secure Contact Number</label>
                    <input 
                      type="tel" 
                      required
                      placeholder="e.g. +92 300 1234567"
                      value={formData.phone}
                      onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                      className="w-full bg-[#030712] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-primary-red font-mono"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono tracking-wider text-slate-400 uppercase">Email Address</label>
                    <input 
                      type="email" 
                      required
                      placeholder="admissions@student.com"
                      value={formData.email}
                      onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                      className="w-full bg-[#030712] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-primary-red font-mono"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-mono tracking-wider text-slate-400 uppercase">Aspirations or Prior Experience (Optional)</label>
                    <textarea 
                      placeholder="Provide previous asset exposure or current goals..."
                      rows={3}
                      value={formData.comments}
                      onChange={(e) => setFormData({ ...formData, comments: e.target.value })}
                      className="w-full bg-[#030712] border border-white/10 rounded-xl px-4 py-2.5 text-xs text-white focus:outline-none focus:border-primary-red font-sans"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full bg-[#E31E24] hover:bg-red-700 text-white font-display font-semibold text-xs py-3 rounded-xl transition-all shadow-lg hover:shadow-red-950/25 flex items-center justify-center gap-2 cursor-pointer"
                  >
                    <Send className="w-4 h-4" />
                    <span>Submit Executive Reservation</span>
                  </button>
                </form>
              )}

            </div>
          </div>

        </div>
      </div>
    </div>
  );
}
