import { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import { Menu, X } from 'lucide-react';

const navLinks = [
    { href: '#about', label: 'About' },
    { href: '#projects', label: 'Projects' },
    { href: '#skills', label: 'Skills' },
    { href: '#achievements', label: 'Achievements' },
    { href: '#contact', label: 'Contact' },
];

export default function Navbar() {
    const [scrolled, setScrolled] = useState(false);
    const [mobileOpen, setMobileOpen] = useState(false);
    const [activeSection, setActiveSection] = useState('');
    const location = useLocation();
    const isHome = location.pathname === '/';

    useEffect(() => {
        const onScroll = () => setScrolled(window.scrollY > 20);
        window.addEventListener('scroll', onScroll);
        return () => window.removeEventListener('scroll', onScroll);
    }, []);

    // Scroll spy using Intersection Observer
    useEffect(() => {
        if (!isHome) return;

        const sectionIds = navLinks.map(link => link.href.replace('#', ''));
        const observers = [];

        sectionIds.forEach(id => {
            const section = document.getElementById(id);
            if (!section) return;

            const observer = new IntersectionObserver(
                (entries) => {
                    entries.forEach(entry => {
                        if (entry.isIntersecting) {
                            setActiveSection(`#${id}`);
                        }
                    });
                },
                {
                    rootMargin: '-20% 0px -70% 0px',
                    threshold: 0,
                }
            );

            observer.observe(section);
            observers.push(observer);
        });

        return () => {
            observers.forEach(observer => observer.disconnect());
        };
    }, [isHome]);

    const handleNavClick = (href) => {
        setMobileOpen(false);
        if (!isHome) return;
        const el = document.querySelector(href);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
    };

    return (
        <motion.header
            initial={{ y: -100 }}
            animate={{ y: 0 }}
            transition={{ duration: 0.6, ease: 'easeOut' }}
            className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${scrolled ? 'glass-strong shadow-lg' : 'bg-transparent'
                }`}
        >
            <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
                {/* Logo */}
                <Link to="/" className="group flex items-center gap-2">
                    <div className="flex h-8 w-8 items-center justify-center rounded-md bg-accent text-white font-mono text-sm font-bold">
                        AK
                    </div>
                    <span className="font-serif text-xl tracking-tight text-text-primary group-hover:text-accent transition-colors">
                        Akash Kumar
                    </span>
                </Link>

                {/* Desktop links */}
                <ul className="hidden md:flex items-center gap-8">
                    {navLinks.map((link) => (
                        <li key={link.href}>
                            {isHome ? (
                                <button
                                    onClick={() => handleNavClick(link.href)}
                                    className={`font-mono text-sm uppercase tracking-widest transition-colors ${
                                        activeSection === link.href
                                            ? 'text-accent'
                                            : 'text-text-secondary hover:text-accent'
                                    }`}
                                >
                                    {link.label}
                                </button>
                            ) : (
                                <Link
                                    to={`/${link.href}`}
                                    className="font-mono text-sm uppercase tracking-widest text-text-secondary hover:text-accent transition-colors"
                                >
                                    {link.label}
                                </Link>
                            )}
                        </li>
                    ))}
                </ul>

                {/* Mobile toggle */}
                <button
                    id="mobile-menu-toggle"
                    onClick={() => setMobileOpen(!mobileOpen)}
                    className="md:hidden text-text-primary"
                    aria-label="Toggle menu"
                >
                    {mobileOpen ? <X size={24} /> : <Menu size={24} />}
                </button>
            </nav>

            {/* Mobile menu */}
            <AnimatePresence>
                {mobileOpen && (
                    <motion.div
                        initial={{ opacity: 0, height: 0 }}
                        animate={{ opacity: 1, height: 'auto' }}
                        exit={{ opacity: 0, height: 0 }}
                        className="glass-strong md:hidden border-t border-border"
                    >
                        <ul className="flex flex-col gap-2 p-6">
                            {navLinks.map((link) => (
                                <li key={link.href}>
                                    <button
                                        onClick={() => handleNavClick(link.href)}
                                        className={`w-full text-left font-mono text-sm uppercase tracking-widest py-2 transition-colors ${
                                            activeSection === link.href
                                                ? 'text-accent'
                                                : 'text-text-secondary hover:text-accent'
                                        }`}
                                    >
                                        {link.label}
                                    </button>
                                </li>
                            ))}
                        </ul>
                    </motion.div>
                )}
            </AnimatePresence>
        </motion.header>
    );
}
