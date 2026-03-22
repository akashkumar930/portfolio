import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ExternalLink, Github, ArrowUpRight } from 'lucide-react';
import { useProjects } from '@/api/queries';
import { ProjectCardSkeleton } from '@/components/ui/Skeleton';

// Convert Google Drive sharing URL to direct image URL
function getImageUrl(url) {
    if (!url) return null;
    // Match Google Drive file URLs
    const match = url.match(/\/d\/([a-zA-Z0-9_-]+)/);
    if (match) {
        // Use thumbnail format which bypasses CORS restrictions
        return `https://drive.google.com/thumbnail?id=${match[1]}&sz=w1000`;
    }
    return url;
}

function ProjectCard({ project, index }) {
    // Alternate sizing for bento effect
    const isLarge = index === 0 || index === 3;

    return (
        <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '-50px' }}
            transition={{ duration: 0.5, delay: index * 0.1 }}
            className={`group relative overflow-hidden rounded-xl border border-border bg-surface card-hover ${isLarge ? 'md:col-span-2' : ''
                }`}
        >
            {/* Thumbnail */}
            <div className="relative h-48 sm:h-56 overflow-hidden bg-surface-raised">
                {project.thumbnail ? (
                    <img
                        src={getImageUrl(project.thumbnail)}
                        alt={project.title}
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                        loading="lazy"
                    />
                ) : (
                    <div className="flex h-full items-center justify-center">
                        <span className="font-mono text-4xl text-text-muted opacity-20">
                            {project.title?.charAt(0)}
                        </span>
                    </div>
                )}

                {/* Category tag */}
                <div className="absolute top-3 left-3">
                    <span className="rounded-full bg-obsidian/80 backdrop-blur px-3 py-1 font-mono text-[10px] uppercase tracking-widest text-accent border border-accent/30">
                        {project.category}
                    </span>
                </div>
            </div>

            {/* Content */}
            <div className="p-5 space-y-3">
                <h3 className="font-serif text-xl text-text-primary group-hover:text-accent transition-colors">
                    {project.title}
                </h3>
                <p className="font-mono text-xs leading-relaxed text-text-secondary line-clamp-2">
                    {project.description}
                </p>

                {/* Tech stack tags */}
                <div className="flex flex-wrap gap-1.5">
                    {project.techStack?.slice(0, 5).map((tech) => (
                        <span
                            key={tech}
                            className="rounded-md border border-border bg-surface-raised px-2 py-0.5 font-mono text-[10px] text-text-muted"
                        >
                            {tech}
                        </span>
                    ))}
                </div>

                {/* Actions */}
                <div className="flex items-center gap-3 pt-2">
                    {project.caseStudy?.problem && (
                        <Link
                            to={`/project/${project.slug}`}
                            className="inline-flex items-center gap-1 font-mono text-xs text-accent hover:underline"
                        >
                            Deep Dive <ArrowUpRight size={12} />
                        </Link>
                    )}
                    {project.liveUrl && (
                        <a
                            href={project.liveUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-text-muted hover:text-text-primary transition-colors"
                            aria-label="Live demo"
                        >
                            <ExternalLink size={14} />
                        </a>
                    )}
                    {project.repoUrl && (
                        <a
                            href={project.repoUrl}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-text-muted hover:text-text-primary transition-colors"
                            aria-label="Source code"
                        >
                            <Github size={14} />
                        </a>
                    )}
                </div>
            </div>
        </motion.div>
    );
}

export default function BentoGrid() {
    const { data: projects, isLoading, isError, error } = useProjects();

    return (
        <section id="projects" className="section-padding">
            <div className="mx-auto max-w-6xl px-6">
                {/* Section header */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12"
                >
                    <span className="font-mono text-xs uppercase tracking-widest text-accent">
            // Selected Work
                    </span>
                    <h2 className="mt-2 font-serif text-4xl md:text-5xl text-text-primary">
                        Projects
                    </h2>
                </motion.div>

                {/* Grid */}
                {isLoading ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {[1, 2, 3, 4].map((i) => (
                            <ProjectCardSkeleton key={i} />
                        ))}
                    </div>
                ) : isError ? (
                    <div className="rounded-xl border border-red-500/30 bg-red-500/5 p-12 text-center">
                        <p className="font-mono text-sm text-red-200">
                            Failed to load projects: {error?.response?.data?.message || error?.message || 'Unknown error'}
                        </p>
                    </div>
                ) : projects?.length > 0 ? (
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {projects.map((project, i) => (
                            <ProjectCard key={project._id} project={project} index={i} />
                        ))}
                    </div>
                ) : (
                    <div className="rounded-xl border border-border bg-surface p-12 text-center">
                        <p className="font-mono text-sm text-text-muted">
                            No projects yet. Add some via the admin dashboard.
                        </p>
                    </div>
                )}
            </div>
        </section>
    );
}
