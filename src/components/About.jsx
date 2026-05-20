import { motion } from 'framer-motion';
import { skills, personal } from '../data/portfolio';
import { Github, Linkedin } from 'lucide-react';

const skillCategories = Object.entries(skills);

export default function About() {
  return (
    <section id="about" className="py-28 bg-ink noise-overlay overflow-hidden">
      <div className="relative z-10 max-w-7xl mx-auto px-6">
        {/* Header */}
        <div className="mb-16">
          <motion.p
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-muted mb-3"
          >
            02 — About Me
          </motion.p>
          <motion.h2
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="font-serif text-hero text-cream"
          >
            The Developer{' '}
            <em className="text-gradient">Behind the Code</em>
          </motion.h2>
        </div>

        {/* Main content split */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 items-start mb-20">
          {/* Left — Bio */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          >
            <p className="font-serif text-2xl text-cream/90 leading-relaxed mb-6 italic">
              "I build things for the web — from robust backends to polished UIs."
            </p>
            <p className="font-sans text-base text-cream/60 leading-relaxed mb-8">
              {personal.bio}
            </p>

            {/* Quick stats */}
            <div className="grid grid-cols-3 gap-4 mb-8">
              {[
                { num: '3+', label: 'Years of\nExploring' },
                { num: '10+', label: 'Projects\nCompleted' },
                { num: '100%', label: 'Passion for\nCoding' },
              ].map((s) => (
                <div key={s.label} className="bg-white/5 rounded-2xl p-4 border border-white/10">
                  <div className="font-serif text-2xl text-accent font-bold mb-1">{s.num}</div>
                  <div className="text-xs text-cream/50 font-sans whitespace-pre-line leading-snug">{s.label}</div>
                </div>
              ))}
            </div>

            {/* Social */}
            <div className="flex gap-3">
              <motion.a
                href={personal.github}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, y: -2 }}
                className="flex items-center gap-2 border border-white/20 text-cream/70 hover:text-cream hover:border-white/50 text-sm font-sans px-4 py-2.5 rounded-full transition-all cursor-none"
              >
                <Github size={14} /> GitHub
              </motion.a>
              <motion.a
                href={personal.linkedin}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.05, y: -2 }}
                className="flex items-center gap-2 border border-white/20 text-cream/70 hover:text-cream hover:border-white/50 text-sm font-sans px-4 py-2.5 rounded-full transition-all cursor-none"
              >
                <Linkedin size={14} /> LinkedIn
              </motion.a>
            </div>
          </motion.div>

          {/* Right — Avatar placeholder */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
            className="relative"
          >
            {/* Avatar card */}
            <div className="relative rounded-3xl overflow-hidden aspect-[4/5] bg-gradient-to-br from-accent/20 to-accent-pink/20 border border-white/10">
              {/* Decorative avatar placeholder */}
              <div className="absolute inset-0 flex flex-col items-center justify-center">
                <div className="w-32 h-32 rounded-full bg-gradient-to-br from-accent to-accent-pink flex items-center justify-center text-5xl font-serif font-bold text-white mb-4 shadow-glow">
                  AR
                </div>
                <p className="font-serif text-cream/70 text-lg italic">Photo coming soon</p>
                <p className="font-sans text-cream/40 text-sm mt-1">Aman Rawat</p>
              </div>

              {/* Floating badges */}
              <motion.div
                animate={{ y: [0, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
                className="absolute top-6 right-6 glass rounded-2xl px-4 py-2.5 border border-white/20"
              >
                <p className="text-xs text-cream/60 font-sans">Currently</p>
                <p className="text-sm font-medium text-cream font-sans">Learning Kafka & Docker ⚡</p>
              </motion.div>

              <motion.div
                animate={{ y: [0, 8, 0] }}
                transition={{ duration: 3.5, repeat: Infinity, ease: 'easeInOut', delay: 0.5 }}
                className="absolute bottom-6 left-6 glass rounded-2xl px-4 py-2.5 border border-white/20"
              >
                <p className="text-xs text-cream/60 font-sans">Stack</p>
                <p className="text-sm font-medium text-cream font-sans">MERN 🚀</p>
              </motion.div>
            </div>
          </motion.div>
        </div>

        {/* Skills grid */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7 }}
        >
          <p className="text-xs font-sans font-semibold tracking-[0.2em] uppercase text-muted mb-8">
            — Skills & Technologies
          </p>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map(([category, items], catIdx) => (
              <motion.div
                key={category}
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: catIdx * 0.08, duration: 0.5 }}
                className="bg-white/5 rounded-2xl p-5 border border-white/10 hover:border-accent/30 transition-colors duration-300"
              >
                <h4 className="text-xs font-sans font-semibold text-accent tracking-widest uppercase mb-4">
                  {category}
                </h4>
                <div className="flex flex-wrap gap-2">
                  {items.map((skill, i) => (
                    <motion.span
                      key={skill}
                      initial={{ scale: 0, opacity: 0 }}
                      whileInView={{ scale: 1, opacity: 1 }}
                      viewport={{ once: true }}
                      transition={{ delay: catIdx * 0.06 + i * 0.04, type: 'spring', stiffness: 200 }}
                      className="text-xs font-sans text-cream/70 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full hover:text-cream hover:border-white/30 transition-all cursor-default"
                    >
                      {skill}
                    </motion.span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  );
}
