'use client';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import ProjectCard from '../components/ProjectCard';
import AboutSection from '../components/AboutSection';
import ExperienceSection from '../components/ExperienceSection';
import Footer from '../components/Footer';

export default function Home() {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [showScrollTop, setShowScrollTop] = useState(false);

  // Scroll spy for active nav + scroll to top button
  useEffect(() => {
    const handleScroll = () => {
      const sections = ['home', 'experience', 'projects', 'about', 'contact'];
      const scrollPosition = window.scrollY + 100;

      for (const section of sections) {
        const element = document.getElementById(section);
        if (element) {
          const { offsetTop, offsetHeight } = element;
          if (scrollPosition >= offsetTop && scrollPosition < offsetTop + offsetHeight) {
            setActiveSection(section);
            break;
          }
        }
      }

      setShowScrollTop(window.scrollY > 500);
    };

    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const projects = [
    {
      title: "RescueNet-Segformer",
      description: "Automated flood-damage assessment using semantic segmentation on satellite imagery. Achieved 74.67% mIoU on the RescueNet dataset, outperforming standard baselines by ~30% using SegFormer with OHEM and Compound Loss strategies.",
      techStack: ["PyTorch", "SegFormer", "Docker", "Python", "Jetstream Cloud"],
      liveUrl: null,
      githubUrl: "https://github.com/KevinZhu223/RescueNet-Segformer-BinaLabs",
      category: "AI / ML Research"
    },
    {
      title: "Stock Market Intelligence Platform",
      description: "Full-stack research platform for data-driven investment decisions, featuring risk-adjusted metrics (Sharpe/Sortino ratios), a batch-fetching pipeline for 1,000+ tickers with SQLite caching, and a custom backtesting engine.",
      techStack: ["Python", "FastAPI", "React", "SQLite", "pandas"],
      liveUrl: null,
      githubUrl: "https://github.com/KevinZhu223/trading",
      category: "Full Stack"
    },
    {
      title: "LexiLens",
      description: "Platform bridging the legal literacy gap for immigrants by translating complex documents into plain Spanish. Won \"Most Likely to be VC Funded\" at a Google-sponsored hackathon.",
      techStack: ["Python", "FastAPI", "OpenAI GPT", "Google Cloud Vision", "JavaScript"],
      liveUrl: "https://drive.google.com/file/d/1v8LuXYSE5VxvMRy685G5gt2h7SlbD5li/view?usp=sharing",
      githubUrl: "https://github.com/KevinZhu223/Nautica",
      category: "AI / NLP"
    },
    {
      title: "Resume Tailor",
      description: "AI-powered resume tailoring tool that analyzes job descriptions, rewrites bullet points for relevance, and generates skill gap recommendations using NLP.",
      techStack: ["Python", "Streamlit", "OpenAI API", "NLP", "Regex"],
      liveUrl: null,
      githubUrl: "https://github.com/KevinZhu223/Resume-Tailor",
      category: "AI / NLP"
    }
  ];

  const navLinks = [
    { href: '#home', label: 'Home', id: 'home' },
    { href: '#experience', label: 'Experience', id: 'experience' },
    { href: '#projects', label: 'Projects', id: 'projects' },
    { href: '#about', label: 'About', id: 'about' },
    { href: '#contact', label: 'Contact', id: 'contact' },
  ];

  return (
    <div className="min-h-screen" style={{ background: 'var(--background)' }}>
      {/* Navigation */}
      <header className="fixed top-0 w-full z-50 glass-strong">
        <div className="flex justify-between items-center px-6 py-4 max-w-6xl mx-auto w-full">
          <Link href="#home" className="text-lg font-bold text-gradient font-mono tracking-tight">
            KZ
          </Link>

          <nav className="hidden md:flex gap-8">
            {navLinks.map((link) => (
              <Link
                key={link.id}
                href={link.href}
                className={`nav-link ${activeSection === link.id ? 'active' : ''}`}
              >
                {link.label}
              </Link>
            ))}
          </nav>

          {/* Mobile menu button */}
          <button
            onClick={() => setIsMenuOpen(!isMenuOpen)}
            className="md:hidden relative w-8 h-8 flex flex-col justify-center items-center gap-1.5"
            aria-label="Toggle menu"
          >
            <span className={`block w-5 h-0.5 bg-neutral-300 transition-all duration-300 ${isMenuOpen ? 'rotate-45 translate-y-2' : ''}`}></span>
            <span className={`block w-5 h-0.5 bg-neutral-300 transition-all duration-300 ${isMenuOpen ? 'opacity-0' : ''}`}></span>
            <span className={`block w-5 h-0.5 bg-neutral-300 transition-all duration-300 ${isMenuOpen ? '-rotate-45 -translate-y-2' : ''}`}></span>
          </button>
        </div>

        {/* Mobile menu */}
        <div className={`md:hidden overflow-hidden transition-all duration-300 ${isMenuOpen ? 'max-h-80' : 'max-h-0'}`}>
          <nav className="px-6 py-4 space-y-3 border-t border-neutral-800/50">
            {navLinks.map((link) => (
              <Link
                key={link.id}
                href={link.href}
                className={`block py-2 text-sm font-medium transition-colors ${activeSection === link.id ? 'text-amber-400' : 'text-neutral-400 hover:text-neutral-200'}`}
                onClick={() => setIsMenuOpen(false)}
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      </header>

      {/* Hero Section */}
      <section id="home" className="relative flex flex-col items-center justify-center min-h-screen pt-20 bg-gradient-hero">
        <div className="mx-auto max-w-3xl px-6 relative z-10">
          <div className="text-center">
            {/* Status */}
            <div className="animate-fade-in-down opacity-0" style={{ animationDelay: '0.1s', animationFillMode: 'forwards' }}>
              <span className="section-badge">
                <span className="w-1.5 h-1.5 rounded-full bg-emerald-400 animate-pulse"></span>
                Open to opportunities
              </span>
            </div>

            {/* Name */}
            <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold tracking-tight mt-6 mb-6 animate-fade-in-up opacity-0" style={{ animationDelay: '0.2s', animationFillMode: 'forwards' }}>
              <span className="text-white">Kevin </span>
              <span className="text-gradient">Zhu</span>
            </h1>

            {/* Role */}
            <p className="text-lg sm:text-xl text-neutral-400 max-w-xl mx-auto leading-relaxed mb-10 animate-fade-in-up opacity-0" style={{ animationDelay: '0.35s', animationFillMode: 'forwards' }}>
              <span className="text-neutral-200 font-medium">Software Engineer</span> &amp; <span className="text-neutral-200 font-medium">Data Scientist</span> building solutions that bridge technology and real-world impact.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 justify-center items-center animate-fade-in-up opacity-0" style={{ animationDelay: '0.5s', animationFillMode: 'forwards' }}>
              <Link
                href="#projects"
                className="btn-primary inline-flex items-center gap-2 text-sm"
              >
                View Projects
                <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                  <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
                </svg>
              </Link>
              <Link
                href="https://github.com/KevinZhu223"
                target="_blank"
                rel="noopener noreferrer"
                className="btn-secondary inline-flex items-center gap-2 text-sm"
              >
                <svg className="w-4 h-4" fill="currentColor" viewBox="0 0 20 20">
                  <path fillRule="evenodd" d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0110 4.844c.85.004 1.705.115 2.504.337 1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.203 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.942.359.31.678.921.678 1.856 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.019 10.019 0 0020 10.017C20 4.484 15.522 0 10 0z" clipRule="evenodd" />
                </svg>
                GitHub
              </Link>
            </div>
          </div>

          {/* Quick Stats */}
          <div className="mt-20 grid grid-cols-3 gap-4 max-w-lg mx-auto animate-fade-in-up opacity-0" style={{ animationDelay: '0.65s', animationFillMode: 'forwards' }}>
            <div className="text-center py-4 border-r border-neutral-800">
              <div className="text-2xl font-bold text-gradient">4+</div>
              <div className="text-xs text-neutral-500 mt-1 font-medium">Projects</div>
            </div>
            <div className="text-center py-4 border-r border-neutral-800">
              <div className="text-2xl font-bold text-gradient">3.41</div>
              <div className="text-xs text-neutral-500 mt-1 font-medium">GPA</div>
            </div>
            <div className="text-center py-4">
              <div className="text-2xl font-bold text-gradient">2027</div>
              <div className="text-xs text-neutral-500 mt-1 font-medium">Graduation</div>
            </div>
          </div>

          {/* Scroll indicator */}
          <div className="absolute -bottom-24 left-1/2 transform -translate-x-1/2 animate-scroll-indicator">
            <div className="flex flex-col items-center gap-2 text-neutral-600">
              <span className="text-xs font-medium uppercase tracking-widest">Scroll</span>
              <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 14l-7 7m0 0l-7-7m7 7V3" />
              </svg>
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section */}
      <ExperienceSection />

      {/* Projects Section */}
      <section id="projects" className="py-24" style={{ background: 'var(--background)' }}>
        <div className="mx-auto max-w-6xl px-6">
          <div className="text-center mb-16">
            <span className="section-badge">
              Featured Work
            </span>
            <h2 className="section-title">
              Projects
            </h2>
            <p className="section-subtitle">
              Recent work in AI/ML, full-stack development, and data science
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            {projects.map((project, index) => (
              <ProjectCard
                key={index}
                title={project.title}
                description={project.description}
                techStack={project.techStack}
                liveUrl={project.liveUrl}
                githubUrl={project.githubUrl}
                category={project.category}
                index={index}
              />
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <AboutSection />

      {/* Footer */}
      <Footer />

      {/* Scroll to top button */}
      <button
        onClick={scrollToTop}
        className={`scroll-top-btn ${showScrollTop ? 'visible' : ''}`}
        aria-label="Scroll to top"
      >
        <svg className="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2.5} d="M5 10l7-7m0 0l7 7m-7-7v18" />
        </svg>
      </button>
    </div>
  );
}
