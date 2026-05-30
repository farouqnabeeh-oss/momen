'use client';
import { motion } from 'framer-motion';
import Link from 'next/link';

export default function HomeCTA() {
  return (
    <section className="relative py-40 px-6 bg-background overflow-hidden flex items-center justify-center border-t border-[var(--border-tone)]">
      {/* Ambient */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[800px] h-[400px] bg-gold/5 rounded-full blur-[120px] pointer-events-none animate-pulse" />

      <div className="relative z-10 text-center max-w-4xl">
        <motion.p
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2 }}
          className="font-mono text-[10px] tracking-[0.4em] text-foreground/40 uppercase mb-6"
        >
          Available For Projects
        </motion.p>

        <motion.h2
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.4, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="font-serif text-4xl md:text-6xl lg:text-7xl text-foreground font-light leading-tight mb-12"
        >
          Have A Story<br />Worth Telling?
        </motion.h2>

        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.3 }}
          className="flex flex-col sm:flex-row gap-6 items-center justify-center"
        >
          <Link
            href="/contact"
            className="px-12 py-5 bg-foreground hover:bg-gold text-background hover:text-black font-mono text-[10px] tracking-[0.3em] uppercase font-bold transition-all duration-500"
          >
            Start A Conversation
          </Link>
          <Link
            href="/videos"
            className="px-12 py-5 border border-[var(--border-tone)] hover:border-foreground font-mono text-[10px] tracking-[0.3em] uppercase text-foreground/60 hover:text-foreground transition-all duration-500"
          >
            Watch Showreel
          </Link>
        </motion.div>
      </div>
    </section>
  );
}
