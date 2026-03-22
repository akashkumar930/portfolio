import { useParams, Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { motion } from 'framer-motion';
import { ArrowLeft, ExternalLink, Github } from 'lucide-react';
import { useProject } from '@/api/queries';
import { Skeleton } from '@/components/ui/Skeleton';

export default function CaseStudy() {
    const { slug } = useParams();
    const { data: project, isLoading, error } = useProject(slug);

    if (isLoading) {
        return (
            <div className="pt-28 pb-20 mx-auto max-w-4xl px-6 space-y-6">
                <Skeleton className="h-8 w-48" />
                <Skeleton className="h-12 w-3/4" />
                <Skeleton className="h-64 w-full rounded-xl" />
                <Skeleton className="h-40 w-full rounded-xl" />
            </div>
        );
    }

    if (error || !project) {
        return (
            <div className="pt-28 pb-20 mx-auto max-w-4xl px-6 text-center">
                <h1 className="font-serif text-3xl text-text-primary">Project not found</h1>
                <Link to="/" className="mt-4 inline-flex items-center gap-2 font-mono text-sm text-accent hover:underline">
                    <ArrowLeft size={14} /> Back home
                </Link>
            </div>
        );
    }

    const sections = [
        { title: 'The Problem', content: project.caseStudy?.problem },
        { title: 'The Process', content: project.caseStudy?.process },
        { title: 'The Result', content: project.caseStudy?.result },
    ].filter((s) => s.content);

    return (
        <>
            <Helmet>
                <title>{project.title} — Case Study</title>
                <meta name="description" content={project.description} />
                <meta property="og:title" content={`${project.title} — Case Study`} />
                <meta property="og:description" content={project.description} />
            </Helmet>

            <article className="pt-28 pb-20">
                <div className="mx-auto max-w-4xl px-6">
                    {/* Back link */}
                    <Link
                        to="/"
                        className="mb-8 inline-flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-text-muted hover:text-accent transition-colors"
                    >
                        <ArrowLeft size={14} /> Back to projects
                    </Link>

                    {/* Header */}
                    <motion.div
                        initial={{ opacity: 0, y: 20 }}
                        animate={{ opacity: 1, y: 0 }}
                        transition={{ duration: 0.5 }}
                    >
                        <span className="font-mono text-xs uppercase tracking-widest text-accent">
                            {project.category}
                        </span>
                        <h1 className="mt-2 font-serif text-4xl md:text-5xl text-text-primary">
                            {project.title}
                        </h1>
                        <p className="mt-4 font-mono text-sm leading-relaxed text-text-secondary max-w-2xl">
                            {project.description}
                        </p>

                        {/* Tech + links */}
                        <div className="mt-6 flex flex-wrap items-center gap-3">
                            {project.techStack?.map((tech) => (
                                <span
                                    key={tech}
                                    className="rounded-md border border-border bg-surface-raised px-2.5 py-1 font-mono text-[10px] text-text-muted"
                                >
                                    {tech}
                                </span>
                            ))}
                            <div className="flex-1" />
                            {project.liveUrl && (
                                <a
                                    href={project.liveUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 font-mono text-xs text-accent hover:underline"
                                >
                                    Live Demo <ExternalLink size={12} />
                                </a>
                            )}
                            {project.repoUrl && (
                                <a
                                    href={project.repoUrl}
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="inline-flex items-center gap-1 font-mono text-xs text-text-muted hover:text-text-primary"
                                >
                                    Source <Github size={12} />
                                </a>
                            )}
                        </div>
                    </motion.div>

                    {/* Thumbnail */}
                    {project.thumbnail && (
                        <motion.div
                            initial={{ opacity: 0, y: 20 }}
                            animate={{ opacity: 1, y: 0 }}
                            transition={{ delay: 0.2 }}
                            className="mt-10 overflow-hidden rounded-xl border border-border"
                        >
                            <img
                                src={project.thumbnail}
                                alt={project.title}
                                className="w-full object-cover"
                            />
                        </motion.div>
                    )}

                    {/* Case study sections */}
                    <div className="mt-16 space-y-12">
                        {sections.map((section, i) => (
                            <motion.div
                                key={section.title}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                            >
                                <h2 className="font-serif text-2xl md:text-3xl text-text-primary">
                                    {section.title}
                                </h2>
                                <div className="mt-4 h-px bg-border" />
                                <p className="mt-4 font-mono text-sm leading-[1.8] text-text-secondary whitespace-pre-line">
                                    {section.content}
                                </p>
                            </motion.div>
                        ))}
                    </div>
                </div>
            </article>
        </>
    );
}
