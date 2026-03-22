import { motion } from 'framer-motion';
import { Trophy, Award, Medal, ExternalLink } from 'lucide-react';
import { useAchievements } from '@/api/queries';
import { Skeleton } from '@/components/ui/Skeleton';

const iconMap = {
    trophy: Trophy,
    award: Award,
    medal: Medal,
};

function AchievementCard({ achievement, index }) {
    const Icon = iconMap[achievement.icon] || Trophy;

    return (
        <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="group rounded-xl border border-border bg-surface p-6 card-hover"
        >
            <div className="flex items-start gap-4">
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-accent/10 text-accent">
                    <Icon size={20} />
                </div>
                <div className="min-w-0 flex-1">
                    <h3 className="font-serif text-lg text-text-primary group-hover:text-accent transition-colors">
                        {achievement.title}
                    </h3>
                    {achievement.issuer && (
                        <p className="mt-0.5 font-mono text-xs text-accent">{achievement.issuer}</p>
                    )}
                    {achievement.date && (
                        <p className="mt-0.5 font-mono text-[10px] text-text-muted">
                            {new Date(achievement.date).toLocaleDateString('en-US', {
                                month: 'long',
                                year: 'numeric',
                            })}
                        </p>
                    )}
                    {achievement.description && (
                        <p className="mt-2 font-mono text-xs leading-relaxed text-text-secondary">
                            {achievement.description}
                        </p>
                    )}
                    {achievement.link && (
                        <a
                            href={achievement.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="mt-2 inline-flex items-center gap-1 font-mono text-xs text-accent hover:underline"
                        >
                            View credential <ExternalLink size={10} />
                        </a>
                    )}
                </div>
            </div>
        </motion.div>
    );
}

export default function WallOfFame() {
    const { data: achievements, isLoading, isError, error } = useAchievements();

    // Filter out specific achievements
    const filteredAchievements = achievements?.filter(a =>
        !a.title?.includes("Dean's List") &&
        !a.title?.includes("LeetCode")
    );

    return (
        <section id="achievements" className="section-padding">
            <div className="mx-auto max-w-6xl px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12"
                >
                    <span className="font-mono text-xs uppercase tracking-widest text-accent">
            // Recognition
                    </span>
                    <h2 className="mt-2 font-serif text-4xl md:text-5xl text-text-primary">
                        Wall of Fame
                    </h2>
                </motion.div>

                {isLoading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {[1, 2, 3, 4].map((i) => (
                            <Skeleton key={i} className="h-32 rounded-xl" />
                        ))}
                    </div>
                ) : isError ? (
                    <div className="rounded-xl border border-red-500/30 bg-red-500/5 p-12 text-center">
                        <p className="font-mono text-sm text-red-200">
                            Failed to load achievements: {error?.response?.data?.message || error?.message || 'Unknown error'}
                        </p>
                    </div>
                ) : filteredAchievements?.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {filteredAchievements.map((a, i) => (
                            <AchievementCard key={a._id} achievement={a} index={i} />
                        ))}
                    </div>
                ) : (
                    <div className="rounded-xl border border-border bg-surface p-12 text-center">
                        <p className="font-mono text-sm text-text-muted">
                            No achievements yet. Add via admin dashboard.
                        </p>
                    </div>
                )}
            </div>
        </section>
    );
}
