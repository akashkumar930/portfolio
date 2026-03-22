import { Github, Linkedin, Mail, ArrowUp } from 'lucide-react';

export default function Footer() {
    const scrollToTop = () => window.scrollTo({ top: 0, behavior: 'smooth' });

    return (
        <footer className="border-t border-border bg-surface">
            <div className="mx-auto max-w-6xl px-6 py-12">
                <div className="flex flex-col md:flex-row items-center justify-between gap-6">
                    {/* Brand */}
                    <div className="flex items-center gap-2">
                        <div className="flex h-7 w-7 items-center justify-center rounded-md bg-accent text-white font-mono text-xs font-bold">
                            AK
                        </div>
                        <span className="font-serif text-lg text-text-primary">Akash Kumar</span>
                    </div>

                    {/* Social links */}
                    <div className="flex items-center gap-4">
                        <a
                            href="https://github.com/akashkumar930"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-text-muted hover:text-accent transition-colors"
                            aria-label="GitHub"
                        >
                            <Github size={20} />
                        </a>
                        <a
                            href="https://linkedin.com/in/akash-20-kumar"
                            target="_blank"
                            rel="noopener noreferrer"
                            className="text-text-muted hover:text-accent transition-colors"
                            aria-label="LinkedIn"
                        >
                            <Linkedin size={20} />
                        </a>
                        <a
                            href="mailto:akashkumarmaxx@gmail.com"
                            className="text-text-muted hover:text-accent transition-colors"
                            aria-label="Email"
                        >
                            <Mail size={20} />
                        </a>
                    </div>

                    {/* Back to top */}
                    <button
                        onClick={scrollToTop}
                        className="flex items-center gap-2 font-mono text-xs uppercase tracking-widest text-text-muted hover:text-accent transition-colors"
                    >
                        Back to top <ArrowUp size={14} />
                    </button>
                </div>

                {/* Copyright */}
                <div className="mt-8 text-center">
                    <p className="font-mono text-xs text-text-muted">
                        © {new Date().getFullYear()} Akash Kumar — Designed & built with purpose
                    </p>
                </div>
            </div>
        </footer>
    );
}
