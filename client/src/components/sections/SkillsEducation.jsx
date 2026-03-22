import { motion } from 'framer-motion';
import { GraduationCap, Briefcase, Calendar, BarChart3 } from 'lucide-react';
import { useEducation } from '@/api/queries';
import { TimelineSkeleton } from '@/components/ui/Skeleton';
import {
    SiCplusplus, SiJavascript, SiPython,
    SiReact, SiTailwindcss, SiHtml5,
    SiPandas, SiNumpy,
    SiGit, SiGithub,
} from 'react-icons/si';
import { FaJava, FaChartArea, FaChartBar, FaCss3Alt } from 'react-icons/fa';

/* ========== Skills Data ========== */
const skillGroups = [
    {
        title: 'Languages',
        skills: [
            { name: 'C++', icon: SiCplusplus },
            { name: 'Java', icon: FaJava },
            { name: 'JavaScript', icon: SiJavascript },
            { name: 'Python', icon: SiPython },
        ],
    },
    {
        title: 'Web Technologies',
        skills: [
            { name: 'React', icon: SiReact },
            { name: 'Tailwind CSS', icon: SiTailwindcss },
            { name: 'HTML', icon: SiHtml5 },
            { name: 'CSS', icon: FaCss3Alt },
        ],
    },
    {
        title: 'Data & Scientific Computing',
        skills: [
            { name: 'Pandas', icon: SiPandas },
            { name: 'NumPy', icon: SiNumpy },
            { name: 'Seaborn', icon: FaChartArea },
            { name: 'Matplotlib', icon: FaChartBar },
        ],
    },
    {
        title: 'Tools / Platforms',
        skills: [
            { name: 'Git', icon: SiGit },
            { name: 'GitHub', icon: SiGithub },
            { name: 'Power BI', icon: BarChart3 },
        ],
    },
];

function formatDate(dateStr) {
    if (!dateStr) return 'Present';
    return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

export default function SkillsEducation() {
    const { data: education, isLoading, isError, error } = useEducation();

    // Filter only education entries
    const educationEntries = education?.filter((entry) => (entry.type || '').trim().toLowerCase() === 'education');

    return (
        <section id="skills" className="section-padding bg-surface/50">
            <div className="mx-auto max-w-6xl px-6">
                {/* Skills */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-16"
                >
                    <span className="font-mono text-xs uppercase tracking-widest text-accent">
            // Tech Stack
                    </span>
                    <h2 className="mt-2 font-serif text-4xl md:text-5xl text-text-primary">
                        Skills & Tools
                    </h2>

                    <div className="mt-10 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                        {skillGroups.map((group, gi) => (
                            <motion.div
                                key={group.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: gi * 0.15 }}
                                className="rounded-xl border border-border bg-surface p-6"
                            >
                                <h3 className="mb-4 font-mono text-xs uppercase tracking-widest text-accent">
                                    {group.title}
                                </h3>
                                <div className="grid grid-cols-2 gap-3">
                                    {group.skills.map((skill) => {
                                        const Icon = skill.icon;
                                        return (
                                            <div
                                                key={skill.name}
                                                className="flex items-center gap-2 rounded-lg border border-border bg-surface-raised px-3 py-2 card-hover overflow-hidden"
                                            >
                                                <Icon className="text-text-muted shrink-0" size={16} />
                                                <span className="font-mono text-xs text-text-secondary truncate">
                                                    {skill.name}
                                                </span>
                                            </div>
                                        );
                                    })}
                                </div>
                            </motion.div>
                        ))}
                    </div>
                </motion.div>

                {/* Education / Experience Timeline */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <span className="font-mono text-xs uppercase tracking-widest text-accent">
            // Journey
                    </span>
                    <h2 className="mt-2 font-serif text-4xl md:text-5xl text-text-primary">
                        Education
                    </h2>

                    <div className="relative mt-10 ml-4">
                        {/* Vertical line */}
                        <div className="absolute left-0 top-0 bottom-0 w-px bg-border" />

                        {isLoading ? (
                            <TimelineSkeleton />
                        ) : isError ? (
                            <div className="pl-8 py-8">
                                <p className="font-mono text-sm text-red-200">
                                    Failed to load education: {error?.response?.data?.message || error?.message || 'Unknown error'}
                                </p>
                            </div>
                        ) : educationEntries?.length > 0 ? (
                            <div className="space-y-8">
                                {educationEntries.map((entry, i) => (
                                    <motion.div
                                        key={entry._id}
                                        initial={{ opacity: 0, x: -20 }}
                                        whileInView={{ opacity: 1, x: 0 }}
                                        viewport={{ once: true }}
                                        transition={{ delay: i * 0.12 }}
                                        className="relative pl-8"
                                    >
                                        {/* Dot on timeline */}
                                        <div className="absolute left-0 top-1 -translate-x-1/2 h-3 w-3 rounded-full border-2 border-accent bg-obsidian" />

                                        <div className="rounded-xl border border-border bg-surface p-5">
                                            <div className="flex items-start justify-between gap-4 flex-wrap">
                                                <div className="flex items-center gap-2">
                                                    {entry.type === 'education' ? (
                                                        <GraduationCap size={16} className="text-accent" />
                                                    ) : (
                                                        <Briefcase size={16} className="text-accent" />
                                                    )}
                                                    <h3 className="font-serif text-lg text-text-primary">
                                                        {entry.degree}
                                                    </h3>
                                                </div>
                                                <span className="inline-flex items-center gap-1 font-mono text-[10px] text-text-muted">
                                                    <Calendar size={10} />
                                                    {formatDate(entry.startDate)} — {formatDate(entry.endDate)}
                                                </span>
                                            </div>
                                            <p className="mt-1 font-mono text-xs text-accent">{entry.institution}</p>
                                            {entry.field && (
                                                <p className="mt-0.5 font-mono text-xs text-text-muted">{entry.field}</p>
                                            )}
                                            {entry.description && (
                                                <p className="mt-3 font-mono text-xs leading-relaxed text-text-secondary">
                                                    {entry.description}
                                                </p>
                                            )}
                                        </div>
                                    </motion.div>
                                ))}
                            </div>
                        ) : (
                            <div className="pl-8 py-8">
                                <p className="font-mono text-sm text-text-muted">
                                    No entries yet. Add via admin dashboard.
                                </p>
                            </div>
                        )}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
