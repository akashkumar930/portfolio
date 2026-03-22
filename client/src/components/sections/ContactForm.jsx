import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { Send, CheckCircle, AlertCircle, Linkedin, Github, Mail, Phone } from 'lucide-react';
import { contactSchema } from '@/lib/validators';
import { useSubmitContact } from '@/api/queries';

const contactLinks = [
    {
        icon: Linkedin,
        label: 'LinkedIn',
        href: 'https://linkedin.com/in/akash-20-kumar',
        color: 'hover:bg-[#0077b5]/10 hover:border-[#0077b5] hover:text-[#0077b5]',
    },
    {
        icon: Github,
        label: 'GitHub',
        href: 'https://github.com/akashkumar930',
        color: 'hover:bg-white/10 hover:border-white hover:text-white',
    },
    {
        icon: Mail,
        label: 'akashkumarmaxx@gmail.com',
        href: 'mailto:akashkumarmaxx@gmail.com',
        color: 'hover:bg-[#ea4335]/10 hover:border-[#ea4335] hover:text-[#ea4335]',
    },
    {
        icon: Phone,
        label: '+91 93047-01143',
        href: 'tel:+919304701143',
        color: 'hover:bg-accent/10 hover:border-accent hover:text-accent',
    },
];

export default function ContactForm() {
    const [form, setForm] = useState({ name: '', email: '', subject: '', message: '' });
    const [errors, setErrors] = useState({});
    const [status, setStatus] = useState(null); // 'success' | 'error'
    const mutation = useSubmitContact();

    const handleChange = (e) => {
        setForm({ ...form, [e.target.name]: e.target.value });
        if (errors[e.target.name]) {
            setErrors({ ...errors, [e.target.name]: '' });
        }
    };

    const handleSubmit = async (e) => {
        e.preventDefault();
        setStatus(null);

        // Validate
        const result = contactSchema.safeParse(form);
        if (!result.success) {
            const fieldErrors = {};
            result.error.errors.forEach((err) => {
                fieldErrors[err.path[0]] = err.message;
            });
            setErrors(fieldErrors);
            return;
        }

        try {
            await mutation.mutateAsync(form);
            setStatus('success');
            setErrors({});
            setForm({ name: '', email: '', subject: '', message: '' });
        } catch (err) {
            setStatus('error');
        }
    };

    const inputClasses =
        'w-full rounded-lg border border-border bg-surface-raised px-4 py-3 font-mono text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent focus:ring-1 focus:ring-accent transition-colors';

    return (
        <section id="contact" className="section-padding bg-surface/50">
            <div className="mx-auto max-w-3xl px-6">
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-12 text-center"
                >
                    <span className="font-mono text-xs uppercase tracking-widest text-accent">
            // Let's Connect
                    </span>
                    <h2 className="mt-2 font-serif text-4xl md:text-5xl text-text-primary">
                        Get in Touch
                    </h2>
                    <p className="mt-4 font-mono text-sm text-text-secondary">
                        Have a project in mind, or just want to say hello? Drop me a message.
                    </p>
                </motion.div>

                {/* Contact Links */}
                <motion.div
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    className="mb-10 grid grid-cols-2 sm:grid-cols-4 gap-3"
                >
                    {contactLinks.map((link, i) => {
                        const Icon = link.icon;
                        return (
                            <motion.a
                                key={link.label}
                                href={link.href}
                                target={link.href.startsWith('http') ? '_blank' : undefined}
                                rel={link.href.startsWith('http') ? 'noopener noreferrer' : undefined}
                                initial={{ opacity: 0, y: 20 }}
                                whileInView={{ opacity: 1, y: 0 }}
                                viewport={{ once: true }}
                                transition={{ delay: i * 0.1 }}
                                className={`flex flex-col items-center gap-2 rounded-xl border border-border bg-surface p-4 transition-all ${link.color}`}
                            >
                                <Icon size={24} />
                                <span className="font-mono text-[10px] text-center truncate w-full">
                                    {link.label}
                                </span>
                            </motion.a>
                        );
                    })}
                </motion.div>

                <motion.form
                    initial={{ opacity: 0, y: 20 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    onSubmit={handleSubmit}
                    className="space-y-5"
                >
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
                        {/* Name */}
                        <div>
                            <input
                                id="contact-name"
                                name="name"
                                placeholder="Name"
                                value={form.name}
                                onChange={handleChange}
                                className={inputClasses}
                            />
                            {errors.name && (
                                <p className="mt-1 font-mono text-xs text-error">{errors.name}</p>
                            )}
                        </div>
                        {/* Email */}
                        <div>
                            <input
                                id="contact-email"
                                name="email"
                                type="email"
                                placeholder="Email"
                                value={form.email}
                                onChange={handleChange}
                                className={inputClasses}
                            />
                            {errors.email && (
                                <p className="mt-1 font-mono text-xs text-error">{errors.email}</p>
                            )}
                        </div>
                    </div>

                    {/* Subject */}
                    <div>
                        <input
                            id="contact-subject"
                            name="subject"
                            placeholder="Subject (optional)"
                            value={form.subject}
                            onChange={handleChange}
                            className={inputClasses}
                        />
                    </div>

                    {/* Message */}
                    <div>
                        <textarea
                            id="contact-message"
                            name="message"
                            rows={5}
                            placeholder="Your message..."
                            value={form.message}
                            onChange={handleChange}
                            className={`${inputClasses} resize-none`}
                        />
                        {errors.message && (
                            <p className="mt-1 font-mono text-xs text-error">{errors.message}</p>
                        )}
                    </div>

                    {/* Submit */}
                    <button
                        id="contact-submit"
                        type="submit"
                        disabled={mutation.isPending}
                        className="inline-flex items-center gap-2 rounded-lg accent-gradient px-8 py-3 font-mono text-sm font-semibold text-white shadow-lg shadow-accent/20 transition-all hover:scale-[1.02] disabled:opacity-60 disabled:cursor-not-allowed"
                    >
                        {mutation.isPending ? (
                            <>Sending...</>
                        ) : (
                            <>
                                Send Message <Send size={14} />
                            </>
                        )}
                    </button>

                    {/* Status feedback */}
                    <AnimatePresence>
                        {status && (
                            <motion.div
                                initial={{ opacity: 0, y: 10 }}
                                animate={{ opacity: 1, y: 0 }}
                                exit={{ opacity: 0 }}
                                className={`flex items-center gap-2 rounded-lg p-4 font-mono text-sm ${status === 'success'
                                        ? 'bg-success/10 text-success border border-success/30'
                                        : 'bg-error/10 text-error border border-error/30'
                                    }`}
                            >
                                {status === 'success' ? <CheckCircle size={16} /> : <AlertCircle size={16} />}
                                {status === 'success'
                                    ? 'Message sent successfully! I\'ll get back to you soon.'
                                    : 'Something went wrong. Please try again.'}
                            </motion.div>
                        )}
                    </AnimatePresence>
                </motion.form>
            </div>
        </section>
    );
}
