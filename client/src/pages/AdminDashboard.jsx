import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { motion, AnimatePresence } from 'framer-motion';
import {
    LogOut, Plus, Pencil, Trash2, FolderKanban,
    GraduationCap, Trophy, Mail, X,
} from 'lucide-react';
import {
    useProjects, useCreateProject, useUpdateProject, useDeleteProject,
    useEducation, useCreateEducation, useUpdateEducation, useDeleteEducation,
    useAchievements, useCreateAchievement, useUpdateAchievement, useDeleteAchievement,
    useContacts, useDeleteContact, useGetMe,
} from '@/api/queries';

/* ========== TABS ========== */
const tabs = [
    { key: 'projects', label: 'Projects', icon: FolderKanban },
    { key: 'education', label: 'Education', icon: GraduationCap },
    { key: 'achievements', label: 'Achievements', icon: Trophy },
    { key: 'messages', label: 'Messages', icon: Mail },
];

/* ========== GENERIC MODAL ========== */
function FormModal({ title, children, onClose }) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm p-4">
            <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                className="w-full max-w-lg max-h-[85vh] overflow-y-auto rounded-xl border border-border bg-surface p-6"
            >
                <div className="flex items-center justify-between mb-4">
                    <h3 className="font-serif text-xl text-text-primary">{title}</h3>
                    <button onClick={onClose} className="text-text-muted hover:text-text-primary">
                        <X size={18} />
                    </button>
                </div>
                {children}
            </motion.div>
        </div>
    );
}

/* ========== INPUT HELPER ========== */
const inputCls =
    'w-full rounded-lg border border-border bg-surface-raised px-3 py-2 font-mono text-sm text-text-primary placeholder:text-text-muted focus:outline-none focus:border-accent transition-colors';
const labelCls = 'block mb-1 font-mono text-xs text-text-secondary';

/* ========== PROJECT FORM ========== */
function ProjectForm({ initial, onSubmit, onClose, isPending }) {
    const [f, setF] = useState(
        initial ?? {
            title: '', slug: '', description: '', category: '', techStack: '',
            thumbnail: '', liveUrl: '', repoUrl: '', featured: false,
            caseStudy: { problem: '', process: '', result: '' }, order: 0,
        }
    );
    const handleChange = (e) => {
        const { name, value, type, checked } = e.target;
        if (name.startsWith('cs.')) {
            setF({ ...f, caseStudy: { ...f.caseStudy, [name.slice(3)]: value } });
        } else {
            setF({ ...f, [name]: type === 'checkbox' ? checked : value });
        }
    };
    const handleSubmit = (e) => {
        e.preventDefault();
        const techStack = typeof f.techStack === 'string'
            ? f.techStack.split(',').map((s) => s.trim()).filter(Boolean)
            : f.techStack;
        onSubmit({ ...f, techStack, order: Number(f.order) });
    };

    return (
        <form onSubmit={handleSubmit} className="space-y-3">
            <div><label className={labelCls}>Title</label><input name="title" value={f.title} onChange={handleChange} className={inputCls} /></div>
            <div><label className={labelCls}>Slug</label><input name="slug" value={f.slug} onChange={handleChange} className={inputCls} /></div>
            <div><label className={labelCls}>Description</label><textarea name="description" rows={2} value={f.description} onChange={handleChange} className={`${inputCls} resize-none`} /></div>
            <div className="grid grid-cols-2 gap-3">
                <div><label className={labelCls}>Category</label><input name="category" value={f.category} onChange={handleChange} className={inputCls} /></div>
                <div><label className={labelCls}>Order</label><input name="order" type="number" value={f.order} onChange={handleChange} className={inputCls} /></div>
            </div>
            <div><label className={labelCls}>Tech Stack (comma-separated)</label><input name="techStack" value={Array.isArray(f.techStack) ? f.techStack.join(', ') : f.techStack} onChange={handleChange} className={inputCls} /></div>
            <div><label className={labelCls}>Thumbnail URL</label><input name="thumbnail" value={f.thumbnail} onChange={handleChange} className={inputCls} /></div>
            <div className="grid grid-cols-2 gap-3">
                <div><label className={labelCls}>Live URL</label><input name="liveUrl" value={f.liveUrl} onChange={handleChange} className={inputCls} /></div>
                <div><label className={labelCls}>Repo URL</label><input name="repoUrl" value={f.repoUrl} onChange={handleChange} className={inputCls} /></div>
            </div>
            <div><label className={labelCls}>Case Study — Problem</label><textarea name="cs.problem" rows={2} value={f.caseStudy?.problem} onChange={handleChange} className={`${inputCls} resize-none`} /></div>
            <div><label className={labelCls}>Case Study — Process</label><textarea name="cs.process" rows={2} value={f.caseStudy?.process} onChange={handleChange} className={`${inputCls} resize-none`} /></div>
            <div><label className={labelCls}>Case Study — Result</label><textarea name="cs.result" rows={2} value={f.caseStudy?.result} onChange={handleChange} className={`${inputCls} resize-none`} /></div>
            <label className="flex items-center gap-2 font-mono text-xs text-text-secondary">
                <input type="checkbox" name="featured" checked={f.featured} onChange={handleChange} className="accent-accent" /> Featured
            </label>
            <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={onClose} className="rounded-lg border border-border px-4 py-2 font-mono text-xs text-text-secondary hover:text-text-primary transition-colors">Cancel</button>
                <button type="submit" disabled={isPending} className="rounded-lg accent-gradient px-4 py-2 font-mono text-xs font-semibold text-white disabled:opacity-60">{isPending ? 'Saving...' : 'Save'}</button>
            </div>
        </form>
    );
}

/* ========== EDUCATION FORM ========== */
function EducationForm({ initial, onSubmit, onClose, isPending }) {
    const [f, setF] = useState(
        initial ?? { institution: '', degree: '', field: '', startDate: '', endDate: '', description: '', type: 'education', order: 0 }
    );
    const handleChange = (e) => setF({ ...f, [e.target.name]: e.target.value });
    const handleSubmit = (e) => { e.preventDefault(); onSubmit({ ...f, order: Number(f.order) }); };

    return (
        <form onSubmit={handleSubmit} className="space-y-3">
            <div><label className={labelCls}>Institution</label><input name="institution" value={f.institution} onChange={handleChange} className={inputCls} /></div>
            <div><label className={labelCls}>Degree / Title</label><input name="degree" value={f.degree} onChange={handleChange} className={inputCls} /></div>
            <div><label className={labelCls}>Field</label><input name="field" value={f.field} onChange={handleChange} className={inputCls} /></div>
            <div className="grid grid-cols-2 gap-3">
                <div><label className={labelCls}>Start Date</label><input name="startDate" type="date" value={f.startDate?.slice(0, 10)} onChange={handleChange} className={inputCls} /></div>
                <div><label className={labelCls}>End Date</label><input name="endDate" type="date" value={f.endDate?.slice(0, 10) || ''} onChange={handleChange} className={inputCls} /></div>
            </div>
            <div><label className={labelCls}>Type</label>
                <select name="type" value={f.type} onChange={handleChange} className={inputCls}>
                    <option value="education">Education</option>
                    <option value="experience">Experience</option>
                </select>
            </div>
            <div><label className={labelCls}>Description</label><textarea name="description" rows={2} value={f.description} onChange={handleChange} className={`${inputCls} resize-none`} /></div>
            <div><label className={labelCls}>Order</label><input name="order" type="number" value={f.order} onChange={handleChange} className={inputCls} /></div>
            <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={onClose} className="rounded-lg border border-border px-4 py-2 font-mono text-xs text-text-secondary hover:text-text-primary transition-colors">Cancel</button>
                <button type="submit" disabled={isPending} className="rounded-lg accent-gradient px-4 py-2 font-mono text-xs font-semibold text-white disabled:opacity-60">{isPending ? 'Saving...' : 'Save'}</button>
            </div>
        </form>
    );
}

/* ========== ACHIEVEMENT FORM ========== */
function AchievementForm({ initial, onSubmit, onClose, isPending }) {
    const [f, setF] = useState(
        initial ?? { title: '', issuer: '', date: '', description: '', icon: 'trophy', link: '', order: 0 }
    );
    const handleChange = (e) => setF({ ...f, [e.target.name]: e.target.value });
    const handleSubmit = (e) => { e.preventDefault(); onSubmit({ ...f, order: Number(f.order) }); };

    return (
        <form onSubmit={handleSubmit} className="space-y-3">
            <div><label className={labelCls}>Title</label><input name="title" value={f.title} onChange={handleChange} className={inputCls} /></div>
            <div><label className={labelCls}>Issuer</label><input name="issuer" value={f.issuer} onChange={handleChange} className={inputCls} /></div>
            <div className="grid grid-cols-2 gap-3">
                <div><label className={labelCls}>Date</label><input name="date" type="date" value={f.date?.slice(0, 10)} onChange={handleChange} className={inputCls} /></div>
                <div><label className={labelCls}>Icon</label>
                    <select name="icon" value={f.icon} onChange={handleChange} className={inputCls}>
                        <option value="trophy">Trophy</option>
                        <option value="award">Award</option>
                        <option value="medal">Medal</option>
                    </select>
                </div>
            </div>
            <div><label className={labelCls}>Description</label><textarea name="description" rows={2} value={f.description} onChange={handleChange} className={`${inputCls} resize-none`} /></div>
            <div><label className={labelCls}>Link</label><input name="link" value={f.link} onChange={handleChange} className={inputCls} /></div>
            <div><label className={labelCls}>Order</label><input name="order" type="number" value={f.order} onChange={handleChange} className={inputCls} /></div>
            <div className="flex justify-end gap-2 pt-2">
                <button type="button" onClick={onClose} className="rounded-lg border border-border px-4 py-2 font-mono text-xs text-text-secondary hover:text-text-primary transition-colors">Cancel</button>
                <button type="submit" disabled={isPending} className="rounded-lg accent-gradient px-4 py-2 font-mono text-xs font-semibold text-white disabled:opacity-60">{isPending ? 'Saving...' : 'Save'}</button>
            </div>
        </form>
    );
}

/* ========== ADMIN DASHBOARD ========== */
export default function AdminDashboard() {
    const navigate = useNavigate();
    const { data: user, isLoading: userLoading, error: userError } = useGetMe();
    const [tab, setTab] = useState('projects');
    const [modal, setModal] = useState(null); // { type: 'create' | 'edit', data? }

    // Data queries
    const { data: projects } = useProjects();
    const { data: education } = useEducation();
    const { data: achievements } = useAchievements();
    const { data: contacts } = useContacts();

    // Mutations
    const createProject = useCreateProject();
    const updateProject = useUpdateProject();
    const deleteProject = useDeleteProject();
    const createEducation = useCreateEducation();
    const updateEducation = useUpdateEducation();
    const deleteEducation = useDeleteEducation();
    const createAchievement = useCreateAchievement();
    const updateAchievement = useUpdateAchievement();
    const deleteAchievement = useDeleteAchievement();
    const deleteContact = useDeleteContact();

    // Auth guard
    useEffect(() => {
        if (!localStorage.getItem('portfolio_token')) {
            navigate('/admin/login');
        }
    }, [navigate]);

    useEffect(() => {
        if (userError) {
            localStorage.removeItem('portfolio_token');
            navigate('/admin/login');
        }
    }, [userError, navigate]);

    const handleLogout = () => {
        localStorage.removeItem('portfolio_token');
        navigate('/admin/login');
    };

    const handleSave = async (data) => {
        try {
            if (tab === 'projects') {
                if (modal.type === 'edit') await updateProject.mutateAsync({ id: modal.data._id, ...data });
                else await createProject.mutateAsync(data);
            } else if (tab === 'education') {
                if (modal.type === 'edit') await updateEducation.mutateAsync({ id: modal.data._id, ...data });
                else await createEducation.mutateAsync(data);
            } else if (tab === 'achievements') {
                if (modal.type === 'edit') await updateAchievement.mutateAsync({ id: modal.data._id, ...data });
                else await createAchievement.mutateAsync(data);
            }
            setModal(null);
        } catch (err) {
            console.error(err);
        }
    };

    const handleDelete = async (id) => {
        if (!confirm('Are you sure?')) return;
        if (tab === 'projects') deleteProject.mutate(id);
        else if (tab === 'education') deleteEducation.mutate(id);
        else if (tab === 'achievements') deleteAchievement.mutate(id);
        else if (tab === 'messages') deleteContact.mutate(id);
    };

    if (userLoading) {
        return <div className="flex min-h-screen items-center justify-center font-mono text-sm text-text-muted">Loading...</div>;
    }

    const currentData = tab === 'projects' ? projects
        : tab === 'education' ? education
            : tab === 'achievements' ? achievements
                : contacts;

    return (
        <div className="min-h-screen bg-obsidian pt-24 pb-12">
            <div className="mx-auto max-w-6xl px-6">
                {/* Header */}
                <div className="flex items-center justify-between mb-8">
                    <div>
                        <h1 className="font-serif text-3xl text-text-primary">Dashboard</h1>
                        <p className="font-mono text-xs text-text-muted">Welcome, {user?.username}</p>
                    </div>
                    <button
                        onClick={handleLogout}
                        className="inline-flex items-center gap-2 rounded-lg border border-border px-4 py-2 font-mono text-xs text-text-secondary hover:text-error hover:border-error transition-colors"
                    >
                        <LogOut size={14} /> Logout
                    </button>
                </div>

                {/* Tabs */}
                <div className="flex gap-1 rounded-xl border border-border bg-surface p-1 mb-8 overflow-x-auto">
                    {tabs.map((t) => {
                        const Icon = t.icon;
                        return (
                            <button
                                key={t.key}
                                onClick={() => setTab(t.key)}
                                className={`flex items-center gap-2 rounded-lg px-4 py-2 font-mono text-xs transition-colors whitespace-nowrap ${tab === t.key
                                        ? 'bg-accent text-white'
                                        : 'text-text-muted hover:text-text-primary'
                                    }`}
                            >
                                <Icon size={14} /> {t.label}
                            </button>
                        );
                    })}
                </div>

                {/* Action bar */}
                {tab !== 'messages' && (
                    <div className="flex justify-end mb-4">
                        <button
                            onClick={() => setModal({ type: 'create' })}
                            className="inline-flex items-center gap-2 rounded-lg accent-gradient px-4 py-2 font-mono text-xs font-semibold text-white"
                        >
                            <Plus size={14} /> Add {tab.slice(0, -1)}
                        </button>
                    </div>
                )}

                {/* Table */}
                <div className="rounded-xl border border-border bg-surface overflow-x-auto">
                    <table className="w-full text-left">
                        <thead>
                            <tr className="border-b border-border">
                                {tab === 'projects' && <><th className="px-4 py-3 font-mono text-xs text-text-muted">Title</th><th className="px-4 py-3 font-mono text-xs text-text-muted">Category</th><th className="px-4 py-3 font-mono text-xs text-text-muted">Featured</th><th className="px-4 py-3 font-mono text-xs text-text-muted text-right">Actions</th></>}
                                {tab === 'education' && <><th className="px-4 py-3 font-mono text-xs text-text-muted">Degree</th><th className="px-4 py-3 font-mono text-xs text-text-muted">Institution</th><th className="px-4 py-3 font-mono text-xs text-text-muted">Type</th><th className="px-4 py-3 font-mono text-xs text-text-muted text-right">Actions</th></>}
                                {tab === 'achievements' && <><th className="px-4 py-3 font-mono text-xs text-text-muted">Title</th><th className="px-4 py-3 font-mono text-xs text-text-muted">Issuer</th><th className="px-4 py-3 font-mono text-xs text-text-muted text-right">Actions</th></>}
                                {tab === 'messages' && <><th className="px-4 py-3 font-mono text-xs text-text-muted">Name</th><th className="px-4 py-3 font-mono text-xs text-text-muted">Email</th><th className="px-4 py-3 font-mono text-xs text-text-muted">Message</th><th className="px-4 py-3 font-mono text-xs text-text-muted text-right">Actions</th></>}
                            </tr>
                        </thead>
                        <tbody>
                            {currentData?.length ? currentData.map((item) => (
                                <tr key={item._id} className="border-b border-border/50 hover:bg-surface-raised/50 transition-colors">
                                    {tab === 'projects' && <>
                                        <td className="px-4 py-3 font-mono text-sm text-text-primary">{item.title}</td>
                                        <td className="px-4 py-3 font-mono text-xs text-text-secondary">{item.category}</td>
                                        <td className="px-4 py-3 font-mono text-xs">{item.featured ? <span className="text-accent">★</span> : '—'}</td>
                                    </>}
                                    {tab === 'education' && <>
                                        <td className="px-4 py-3 font-mono text-sm text-text-primary">{item.degree}</td>
                                        <td className="px-4 py-3 font-mono text-xs text-text-secondary">{item.institution}</td>
                                        <td className="px-4 py-3 font-mono text-xs text-accent">{item.type}</td>
                                    </>}
                                    {tab === 'achievements' && <>
                                        <td className="px-4 py-3 font-mono text-sm text-text-primary">{item.title}</td>
                                        <td className="px-4 py-3 font-mono text-xs text-text-secondary">{item.issuer}</td>
                                    </>}
                                    {tab === 'messages' && <>
                                        <td className="px-4 py-3 font-mono text-sm text-text-primary">{item.name}</td>
                                        <td className="px-4 py-3 font-mono text-xs text-accent">{item.email}</td>
                                        <td className="px-4 py-3 font-mono text-xs text-text-secondary max-w-xs truncate">{item.message}</td>
                                    </>}
                                    <td className="px-4 py-3 text-right">
                                        <div className="flex items-center justify-end gap-2">
                                            {tab !== 'messages' && (
                                                <button onClick={() => setModal({ type: 'edit', data: item })} className="text-text-muted hover:text-accent transition-colors">
                                                    <Pencil size={14} />
                                                </button>
                                            )}
                                            <button onClick={() => handleDelete(item._id)} className="text-text-muted hover:text-error transition-colors">
                                                <Trash2 size={14} />
                                            </button>
                                        </div>
                                    </td>
                                </tr>
                            )) : (
                                <tr><td colSpan={10} className="px-4 py-8 text-center font-mono text-sm text-text-muted">No data yet.</td></tr>
                            )}
                        </tbody>
                    </table>
                </div>
            </div>

            {/* Modal */}
            <AnimatePresence>
                {modal && (
                    <FormModal
                        title={`${modal.type === 'edit' ? 'Edit' : 'New'} ${tab.slice(0, -1)}`}
                        onClose={() => setModal(null)}
                    >
                        {tab === 'projects' && <ProjectForm initial={modal.data} onSubmit={handleSave} onClose={() => setModal(null)} isPending={createProject.isPending || updateProject.isPending} />}
                        {tab === 'education' && <EducationForm initial={modal.data} onSubmit={handleSave} onClose={() => setModal(null)} isPending={createEducation.isPending || updateEducation.isPending} />}
                        {tab === 'achievements' && <AchievementForm initial={modal.data} onSubmit={handleSave} onClose={() => setModal(null)} isPending={createAchievement.isPending || updateAchievement.isPending} />}
                    </FormModal>
                )}
            </AnimatePresence>
        </div>
    );
}
