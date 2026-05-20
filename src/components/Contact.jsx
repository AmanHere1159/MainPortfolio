import { motion } from 'framer-motion';
import { Mail, Github, Linkedin, Phone, ArrowUpRight } from 'lucide-react';
import { personal } from '../data/portfolio';

const socials = [
  {
    icon: Github,
    label: 'GitHub',
    handle: '@AmanHere1159',
    href: personal.github,
    color: 'hover:border-gray-400 hover:text-gray-800',
  },
  {
    icon: Linkedin,
    label: 'LinkedIn',
    handle: 'aman-rawat',
    href: personal.linkedin,
    color: 'hover:border-blue-400 hover:text-blue-700',
  },
  {
    icon: Mail,
    label: 'Email',
    handle: personal.email,
    href: `mailto:${personal.email}`,
    color: 'hover:border-accent hover:text-accent',
  },
  {
    icon: Phone,
    label: 'Phone',
    handle: personal.phone,
    href: `tel:${personal.phone}`,
    color: 'hover:border-green-400 hover:text-green-700',
  },
];

export default function Contact() {
  return (
    <section id="contact" className="py-28 bg-cream noise-overlay overflow-hidden">
      <div className="relative z-10 max-w-5xl mx-auto px-6 text-center">
        {/* Label */}
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="section-label mb-6"
        >
          04 — Get In Touch
        </motion.p>

        {/* Big CTA */}
        <motion.h2
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
          className="font-serif text-display text-ink mb-6 leading-[1.05]"
        >
          Let's Build{' '}
          <em className="text-gradient">Something</em>{' '}
          Great
        </motion.h2>

        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="font-sans text-muted text-base max-w-lg mx-auto leading-relaxed mb-12"
        >
          Open to full-time roles, freelance projects, and exciting collaborations. 
          Drop me a line and I'll respond within 24 hours.
        </motion.p>

        {/* Main email CTA */}
        <motion.div
          initial={{ opacity: 0, scale: 0.9 }}
          whileInView={{ opacity: 1, scale: 1 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5, delay: 0.3 }}
          className="mb-16"
        >
          <motion.a
            href={`mailto:${personal.email}`}
            whileHover={{ scale: 1.04 }}
            whileTap={{ scale: 0.97 }}
            className="group inline-flex items-center gap-3 bg-ink text-cream font-sans font-medium text-lg px-10 py-5 rounded-full transition-all duration-300 hover:bg-accent hover:shadow-glow cursor-none"
          >
            <Mail size={20} />
            {personal.email}
            <motion.span
              initial={{ x: 0, y: 0 }}
              whileHover={{ x: 3, y: -3 }}
              transition={{ duration: 0.2 }}
            >
              <ArrowUpRight size={18} />
            </motion.span>
          </motion.a>
        </motion.div>

        {/* Social cards */}
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {socials.map((s, i) => {
            const Icon = s.icon;
            return (
              <motion.a
                key={s.label}
                href={s.href}
                target={s.href.startsWith('http') ? '_blank' : undefined}
                rel="noopener noreferrer"
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: i * 0.08, duration: 0.5 }}
                whileHover={{ y: -5 }}
                className={`group flex flex-col items-center gap-3 bg-white rounded-2xl p-5 border border-border shadow-card hover:shadow-card-hover transition-all duration-300 cursor-none ${s.color}`}
              >
                <Icon size={22} />
                <div className="text-center">
                  <p className="text-xs font-semibold font-sans uppercase tracking-wider text-muted mb-0.5">
                    {s.label}
                  </p>
                  <p className="text-xs text-ink-light font-sans truncate max-w-[120px]">
                    {s.handle}
                  </p>
                </div>
              </motion.a>
            );
          })}
        </div>
      </div>

      {/* Decorative elements */}
      <div className="absolute -top-20 -right-20 w-64 h-64 rounded-full bg-accent/5 blur-3xl pointer-events-none" />
      <div className="absolute -bottom-20 -left-20 w-64 h-64 rounded-full bg-accent-pink/8 blur-3xl pointer-events-none" />
    </section>
  );
}
