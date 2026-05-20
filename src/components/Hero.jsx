import { motion } from 'framer-motion';
import { Link } from 'react-scroll';
import { ArrowDown, Github, Linkedin, Mail } from 'lucide-react';
import { personal } from '../data/portfolio';

const words = ["Full", "Stack", "Developer."];
const tagWords = personal.tagline.split(' ');

const container = {
  hidden: {},
  show: { transition: { staggerChildren: 0.06 } },
};

const wordVariant = {
  hidden: { y: 60, opacity: 0 },
  show: { y: 0, opacity: 1, transition: { duration: 0.7, ease: [0.22, 1, 0.36, 1] } },
};

const fadeUp = {
  hidden: { y: 30, opacity: 0 },
  show: (i) => ({
    y: 0,
    opacity: 1,
    transition: { duration: 0.6, delay: i * 0.08, ease: [0.22, 1, 0.36, 1] },
  }),
};

export default function Hero() {
  return (
    <section
      id="hero"
      className="relative min-h-screen flex flex-col justify-center overflow-hidden noise-overlay bg-cream"
    >
      {/* Background decorative blobs */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <motion.div
          animate={{ x: [0, 30, 0], y: [0, -20, 0] }}
          transition={{ duration: 12, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute -top-32 -right-32 w-[600px] h-[600px] rounded-full bg-accent/5 blur-3xl"
        />
        <motion.div
          animate={{ x: [0, -20, 0], y: [0, 30, 0] }}
          transition={{ duration: 14, repeat: Infinity, ease: 'easeInOut', delay: 2 }}
          className="absolute -bottom-48 -left-48 w-[700px] h-[700px] rounded-full bg-accent-pink/8 blur-3xl"
        />
        <motion.div
          animate={{ scale: [1, 1.1, 1] }}
          transition={{ duration: 10, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] rounded-full bg-accent-yellow/5 blur-3xl"
        />

        {/* Grid overlay */}
        <div
          className="absolute inset-0 opacity-[0.015]"
          style={{
            backgroundImage: 'linear-gradient(#1A1A1A 1px, transparent 1px), linear-gradient(90deg, #1A1A1A 1px, transparent 1px)',
            backgroundSize: '80px 80px',
          }}
        />
      </div>

      <div className="relative z-10 max-w-7xl mx-auto px-6 pt-28 pb-20 w-full">
        {/* Available badge */}
        <motion.div
          initial={{ opacity: 0, scale: 0.8 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="inline-flex items-center gap-2 glass rounded-full px-4 py-2 mb-10 border border-border"
        >
          <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse-slow" />
          <span className="text-xs font-sans font-medium text-ink-light">Available for new projects</span>
        </motion.div>

        {/* Greeting */}
        <motion.p
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="font-serif italic text-xl text-muted mb-3"
        >
          Hello, I'm
        </motion.p>

        {/* Name */}
        <motion.h1
          initial={{ opacity: 0, y: 30 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.7, delay: 0.4, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-display text-ink leading-[1] mb-4"
        >
          {personal.name.split(' ').map((word, i) => (
            <span key={i} className="inline-block mr-4">
              {i === 1 ? <em className="text-gradient not-italic">{word}</em> : word}
            </span>
          ))}
        </motion.h1>

        {/* Role */}
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-wrap gap-2 items-baseline mb-8"
        >
          {words.map((word, i) => (
            <motion.span
              key={i}
              variants={wordVariant}
              className={`font-sans text-hero font-light text-ink-light ${i === 2 ? 'text-gradient font-semibold' : ''}`}
            >
              {word}
            </motion.span>
          ))}
        </motion.div>

        {/* Bio */}
        <motion.p
          custom={0}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="font-sans text-base text-muted max-w-xl leading-relaxed mb-10"
        >
          {personal.tagline}
        </motion.p>

        {/* CTAs */}
        <motion.div
          custom={1}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="flex flex-wrap items-center gap-4 mb-16"
        >
          <Link to="work" smooth duration={700} offset={-80} className="cursor-none">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="btn-primary cursor-none"
            >
              View My Work
            </motion.button>
          </Link>
          <Link to="contact" smooth duration={700} offset={-80} className="cursor-none">
            <motion.button
              whileHover={{ scale: 1.04 }}
              whileTap={{ scale: 0.97 }}
              className="btn-outline cursor-none"
            >
              Let's Talk
            </motion.button>
          </Link>
        </motion.div>

        {/* Social Links + Stats */}
        <motion.div
          custom={2}
          variants={fadeUp}
          initial="hidden"
          animate="show"
          className="flex flex-wrap items-center gap-6"
        >
          <div className="flex items-center gap-3">
            <motion.a
              href={personal.github}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -2 }}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-ink-light hover:border-accent hover:text-accent transition-colors cursor-none"
            >
              <Github size={16} />
            </motion.a>
            <motion.a
              href={personal.linkedin}
              target="_blank"
              rel="noopener noreferrer"
              whileHover={{ scale: 1.1, y: -2 }}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-ink-light hover:border-accent hover:text-accent transition-colors cursor-none"
            >
              <Linkedin size={16} />
            </motion.a>
            <motion.a
              href={`mailto:${personal.email}`}
              whileHover={{ scale: 1.1, y: -2 }}
              className="w-10 h-10 rounded-full border border-border flex items-center justify-center text-ink-light hover:border-accent hover:text-accent transition-colors cursor-none"
            >
              <Mail size={16} />
            </motion.a>
          </div>

          <div className="w-px h-8 bg-border" />

          <div className="flex gap-6">
            {[
              { num: '3+', label: 'Years Learning' },
              { num: '10+', label: 'Projects Built' },
              { num: '6+', label: 'Technologies' },
            ].map((stat) => (
              <div key={stat.label} className="flex flex-col">
                <span className="font-serif text-xl font-bold text-ink">{stat.num}</span>
                <span className="text-xs text-muted font-sans">{stat.label}</span>
              </div>
            ))}
          </div>
        </motion.div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2"
      >
        <span className="text-xs text-muted font-sans tracking-widest uppercase">Scroll</span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ duration: 1.5, repeat: Infinity, ease: 'easeInOut' }}
        >
          <ArrowDown size={16} className="text-muted" />
        </motion.div>
      </motion.div>
    </section>
  );
}
