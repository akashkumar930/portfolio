import { motion } from 'framer-motion';
import { ArrowDown, Code2, Sparkles, Github, Linkedin, Mail, Phone, Download } from 'lucide-react';

export default function Hero() {
    return (
        <section
            id="hero"
            className="relative min-h-screen flex items-center justify-center overflow-hidden"
        >
            {/* Subtle background grid */}
            <div
                className="absolute inset-0 opacity-[0.03]"
                style={{
                    backgroundImage: `linear-gradient(var(--color-border) 1px, transparent 1px),
                            linear-gradient(90deg, var(--color-border) 1px, transparent 1px)`,
                    backgroundSize: '60px 60px',
                }}
            />

            {/* Accent glow blobs */}
            <div className="absolute top-1/4 -left-32 h-64 w-64 rounded-full bg-accent/10 blur-[120px]" />
            <div className="absolute bottom-1/4 -right-32 h-64 w-64 rounded-full bg-accent/5 blur-[100px]" />

            <div className="relative z-10 mx-auto max-w-5xl px-6 text-center">
                {/* Tag line */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6 }}
                    className="mb-6 inline-flex items-center gap-2 rounded-full border border-border bg-surface/60 px-4 py-1.5 font-mono text-xs uppercase tracking-widest text-text-secondary"
                >
                    <Sparkles size={14} className="text-accent" />
                    Aspiring Data Engineer
                </motion.div>

                {/* Main heading — NAME */}
                <motion.h1
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.15 }}
                    className="font-serif text-5xl sm:text-6xl md:text-7xl lg:text-8xl tracking-tight leading-[1.05]"
                >
                    <span className="text-gradient">Hi, I'm</span>
                    <br />
                    <span className="text-accent">Akash Kumar</span>
                    <span className="text-text-muted">.</span>
                </motion.h1>

                {/* Sub-heading */}
                <motion.p
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.3 }}
                    className="mx-auto mt-8 max-w-2xl font-mono text-sm leading-relaxed text-text-secondary md:text-base"
                >
                    A passionate data engineer crafting robust, scalable data pipelines and analytics solutions.
                    Turning complex data into actionable insights.
                </motion.p>

                {/* Social links row */}
               

                {/* CTAs */}
                <motion.div
                    initial={{ opacity: 0, y: 30 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.7, delay: 0.45 }}
                    className="mt-10 flex flex-wrap items-center justify-center gap-4"
                >
                    <a
                        href="#projects"
                        className="inline-flex items-center gap-2 rounded-lg accent-gradient px-6 py-3 font-mono text-sm font-semibold text-white shadow-lg shadow-accent/20 transition-transform hover:scale-[1.03]"
                    >
                        <Code2 size={16} />
                        View My Work
                    </a>
                    <a
                        href="https://drive.google.com/uc?export=download&id=1fpmP6xvdoVO_p2a-iHbvg8sWY_pTscGC"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-2 rounded-lg border border-accent bg-accent/10 px-6 py-3 font-mono text-sm text-accent hover:bg-accent/20 transition-colors"
                    >
                        <Download size={16} />
                        Download CV
                    </a>
                    <a
                        href="#contact"
                        className="inline-flex items-center gap-2 rounded-lg border border-border px-6 py-3 font-mono text-sm text-text-secondary hover:border-accent hover:text-accent transition-colors"
                    >
                        Get in Touch
                    </a>
                </motion.div>

                {/* Scroll indicator */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ delay: 1.2 }}
                    className="mt-20"
                >
                    <motion.div
                        animate={{ y: [0, 8, 0] }}
                        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
                    >
                        <ArrowDown size={20} className="mx-auto text-text-muted" />
                    </motion.div>
                </motion.div>
            </div>
        </section>
    );
}
