import { motion } from 'framer-motion';
import { MapPin, GraduationCap, Target, Rocket } from 'lucide-react';
import heroImg from '@/assets/hero.png';

const highlights = [
    {
        icon: GraduationCap,
        title: 'Education',
        description: 'B.Tech in Computer Science from Lovely Professional University',
    },
    {
        icon: Target,
        title: 'Focus',
        description: 'Data Engineering, Analytics & Business Intelligence',
    },
    {
        icon: Rocket,
        title: 'Passion',
        description: 'Transforming raw data into strategic insights',
    },
    {
        icon: MapPin,
        title: 'Location',
        description: 'Punjab, India',
    },
];

export default function About() {
    return (
        <section id="about" className="section-padding bg-surface/50">
            <div className="mx-auto max-w-6xl px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12"
                >
                    <span className="font-mono text-xs uppercase tracking-widest text-accent">
            // Introduction
                    </span>
                    <h2 className="mt-2 font-serif text-4xl md:text-5xl text-text-primary">
                        About Me
                    </h2>
                </motion.div>

                <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
                    {/* Image */}
                    <motion.div
                        initial={{ opacity: 0, x: -30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6 }}
                        className="relative"
                    >
                        <div className="relative rounded-2xl overflow-hidden border border-border">
                            <img
                                src={heroImg}
                                alt="Akash Kumar"
                                className="w-full h-auto object-cover"
                            />
                            <div className="absolute inset-0 bg-gradient-to-t from-obsidian/60 via-transparent to-transparent" />
                        </div>
                        {/* Decorative accent */}
                        <div className="absolute -bottom-4 -right-4 h-24 w-24 rounded-xl bg-accent/20 blur-2xl" />
                    </motion.div>

                    {/* Content */}
                    <motion.div
                        initial={{ opacity: 0, x: 30 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.6, delay: 0.2 }}
                        className="space-y-6"
                    >
                        <div className="space-y-4">
                            <p className="font-mono text-sm leading-relaxed text-text-secondary">
                                I'm <span className="text-accent font-semibold">Akash Kumar</span>, a dedicated Data Engineer with a strong foundation in computer science and a passion for turning complex datasets into meaningful business intelligence.
                            </p>
                            <p className="font-mono text-sm leading-relaxed text-text-secondary">
                                My expertise spans across <span className="text-text-primary">Python, SQL, Power BI, and modern data tools</span> like Pandas and NumPy. I specialize in building efficient data pipelines, creating interactive dashboards, and delivering analytics solutions that drive informed decision-making.
                            </p>
                            <p className="font-mono text-sm leading-relaxed text-text-secondary">
                                Beyond data engineering, I have hands-on experience with full-stack development using the <span className="text-text-primary">MERN stack</span>, allowing me to build end-to-end solutions that bridge the gap between data and user experience.
                            </p>
                            <p className="font-mono text-sm leading-relaxed text-text-secondary">
                                I thrive on solving challenging problems, continuously learning emerging technologies, and collaborating with teams to deliver impactful results.
                            </p>
                        </div>

                        {/* Highlight cards */}
                        <div className="grid grid-cols-2 gap-3 pt-4">
                            {highlights.map((item, i) => {
                                const Icon = item.icon;
                                return (
                                    <motion.div
                                        key={item.title}
                                        initial={{ opacity: 0, y: 20 }}
                                        whileInView={{ opacity: 1, y: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: 0.3 + i * 0.1 }}
                                        className="rounded-lg border border-border bg-surface p-4"
                                    >
                                        <Icon size={18} className="text-accent mb-2" />
                                        <h4 className="font-mono text-xs uppercase tracking-widest text-text-primary mb-1">
                                            {item.title}
                                        </h4>
                                        <p className="font-mono text-[11px] text-text-muted leading-relaxed">
                                            {item.description}
                                        </p>
                                    </motion.div>
                                );
                            })}
                        </div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
}
