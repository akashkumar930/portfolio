import { motion } from 'framer-motion';
import { Briefcase, Calendar } from 'lucide-react';
import { useEducation } from '@/api/queries';
import { TimelineSkeleton } from '@/components/ui/Skeleton';

function formatDate(dateStr) {
    if (!dateStr) return 'Present';
    return new Date(dateStr).toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
}

export default function Experience() {
    const { data: education, isLoading, isError, error } = useEducation();

    // Filter only experience entries
    const experiences = education?.filter((entry) => (entry.type || '').trim().toLowerCase() === 'experience');

    return (
        <section id="experience" className="section-padding">
            <div className="mx-auto max-w-6xl px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                >
                    <span className="font-mono text-xs uppercase tracking-widest text-accent">
            // Career
                    </span>
                    <h2 className="mt-2 font-serif text-4xl md:text-5xl text-text-primary">
                        Experience
                    </h2>

                    <div className="relative mt-10 ml-4">
                        {/* Vertical line */}
                        <div className="absolute left-0 top-0 bottom-0 w-px bg-border" />

                        {isLoading ? (
                            <TimelineSkeleton />
                        ) : isError ? (
                            <div className="pl-8 py-8">
                                <p className="font-mono text-sm text-red-200">
                                    Failed to load experience: {error?.response?.data?.message || error?.message || 'Unknown error'}
                                </p>
                            </div>
                        ) : experiences?.length > 0 ? (
                            <div className="space-y-8">
                                {experiences.map((entry, i) => (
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
                                                    <Briefcase size={16} className="text-accent" />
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
                                    No experience entries yet. Add via admin dashboard.
                                </p>
                            </div>
                        )}
                    </div>
                </motion.div>
            </div>
        </section>
    );
}
