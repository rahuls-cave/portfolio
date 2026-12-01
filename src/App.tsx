import { MotionConfig } from 'motion/react';
import { About } from './components/About';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { GitHubProfiles } from './components/GitHubProfiles';
import { Hero } from './components/Hero';
import { Navbar } from './components/Navbar';
import { Projects } from './components/Projects';
import { Research } from './components/Research';
import { Skills } from './components/Skills';
import { useTheme } from './hooks/useTheme';

export default function App() {
  const { theme, toggleTheme } = useTheme();

  return (
    <MotionConfig reducedMotion="user">
      <div className="min-h-screen bg-[#F8FAFC] text-[#0F172A] dark:bg-[#0B0F14] dark:text-[#F1F5F9] transition-colors duration-200">
        <a
          href="#main-content"
          className="sr-only focus:not-sr-only focus:fixed focus:top-4 focus:left-4 focus:z-50 focus:rounded-lg focus:bg-[#1A73E8] dark:focus:bg-[#38BDF8] focus:px-4 focus:py-2 focus:text-xs focus:font-semibold focus:text-white dark:focus:text-[#0B0F14] focus:outline-none"
        >
          Skip to main content
        </a>

        <Navbar theme={theme} onToggleTheme={toggleTheme} />

        <main id="main-content">
          <Hero />
          <About />
          <Skills />
          <Projects />
          <Research />
          <GitHubProfiles />
          <Contact />
        </main>

        <Footer />
      </div>
    </MotionConfig>
  );
}
