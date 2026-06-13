import { useState, useEffect, lazy, Suspense } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import Navbar from './components/layout/Navbar';
import Footer from './components/layout/Footer';
import GlowBackground from './components/shared/GlowBackground';

// Lazy load pages for performance
const HomePage = lazy(() => import('./pages/HomePage'));
const TradingPage = lazy(() => import('./pages/TradingPage'));
const CoursesPage = lazy(() => import('./pages/CoursesPage'));
const AboutPage = lazy(() => import('./pages/AboutPage'));
const SuccessPage = lazy(() => import('./pages/SuccessStoriesPage'));
const ContactPage = lazy(() => import('./pages/ContactPage'));
const CourseDetailsPage = lazy(() => import('./pages/CourseDetailsPage')); // ← ADD THIS LINE

function LoadingFallback() {
  return (
    <div className="min-h-[50vh] flex items-center justify-center">
      <div className="w-8 h-8 border-2 border-primary-red border-t-transparent rounded-full animate-spin" />
    </div>
  );
}

export default function App() {
  const [currentPath, setPath] = useState<string>('home');
  const [advisorModal, setAdvisorModal] = useState<boolean>(false);

  useEffect(() => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  }, [currentPath]);

  const handleNavigation = (path: string) => {
    setPath(path);
    if (path === 'menu') return;
  };

  // This function handles navigation to course details
  const handleCourseView = (slug: string) => {
    console.log('Navigating to course:', slug); // For debugging
    setPath(`course-${slug}`);
  };

  const handleEnrollClick = () => {
    setAdvisorModal(true);
  };

  const renderPage = () => {
    // Check if current path is a course detail page
    if (currentPath.startsWith('course-')) {
      const courseSlug = currentPath.substring(7); // Remove 'course-' prefix
      console.log('Rendering course details for:', courseSlug); // For debugging
      return (
        <CourseDetailsPage 
          courseSlug={courseSlug} 
          onEnrollSuccess={() => setPath('courses')}
        />
      );
    }

    switch (currentPath) {
      case 'about':
        return <AboutPage setPath={setPath} />;
      case 'contact':
        return <ContactPage />;
      case 'success':
        return <SuccessPage />;
      case 'courses':
        return <CoursesPage onViewCourse={handleCourseView} />;
      case 'trading':
        return <TradingPage onEnroll={() => handleCourseView('forex-trading')} />;
      case 'home':
      default:
        return (
          <HomePage 
            onStartJourney={() => handleCourseView('forex-trading')}
            onExploreCourses={() => setPath('courses')}
            onViewCourse={handleCourseView}
            setPath={setPath}
          />
        );
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 flex flex-col justify-between selection:bg-red-100 selection:text-primary-red font-sans antialiased relative overflow-x-hidden">
      <GlowBackground />
      
      <Navbar 
        currentPath={currentPath} 
        setPath={handleNavigation} 
        onEnrollClick={handleEnrollClick} 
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
            <Suspense fallback={<LoadingFallback />}>
              {renderPage()}
            </Suspense>
          </motion.div>
        </AnimatePresence>
      </main>

      <Footer setPath={setPath} />
    </div>
  );
}