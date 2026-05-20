import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { Github, Linkedin, ArrowUp } from 'lucide-react';
import { personal } from '../data/portfolio';

const navLinks = ['Work', 'About', 'Services', 'Contact'];

export default function Footer() {
  return (
    <footer className="bg-ink border-t border-white/10 py-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="flex flex-col md:flex-row items-center justify-between gap-8">
          {/* Logo + tagline */}
          <div className="flex flex-col items-center md:items-start gap-2">
            <div className="flex items-center gap-2">
              <span className="font-serif text-xl font-bold text-cream italic">AR</span>
              <div className="w-1.5 h-1.5 rounded-full bg-accent" />
            </div>
            <p className="text-xs text-cream/40 font-sans">
              Full Stack Developer · MERN Stack
            </p>
          </div>

          {/* Nav links */}
          <div className="flex items-center gap-6">
            {navLinks.map((link) => (
              <Link
                key={link}
                to={link.toLowerCase()}
                smooth
                duration={600}
                offset={-80}
                className="text-xs font-sans text-cream/50 hover:text-cream transition-colors cursor-none uppercase tracking-widest"
              >
                {link}
              </Link>
            ))}
          </div>

          {/* Right side */}
          <div className="flex items-center gap-4">
            <a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cream/40 hover:text-cream transition-colors cursor-none"
            >
              <Github size={16} />
            </a>
            <a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              className="text-cream/40 hover:text-cream transition-colors cursor-none"
            >
              <Linkedin size={16} />
            </a>

            {/* Back to top */}
            <Link to="hero" smooth duration={800} className="cursor-none">
              <motion.button
                whileHover={{ y: -3, scale: 1.1 }}
                whileTap={{ scale: 0.9 }}
                className="w-8 h-8 rounded-full border border-white/20 flex items-center justify-center text-cream/50 hover:text-cream hover:border-cream/40 transition-all cursor-none ml-2"
              >
                <ArrowUp size={14} />
              </motion.button>
            </Link>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="mt-8 pt-6 border-t border-white/10 flex flex-col sm:flex-row items-center justify-between gap-2">
          <p className="text-xs text-cream/30 font-sans">
            © {new Date().getFullYear()} Aman Rawat. All rights reserved.
          </p>
          <p className="text-xs text-cream/20 font-sans">
            Built with React + Tailwind + Framer Motion ⚡
          </p>
        </div>
      </div>
    </footer>
  );
}
