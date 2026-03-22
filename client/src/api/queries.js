import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query';
import API from './axios';

/* ========== PROJECTS ========== */

export const useProjects = () =>
    useQuery({ queryKey: ['projects'], queryFn: () => API.get('/projects').then((r) => r.data) });

export const useProject = (slug) =>
    useQuery({
        queryKey: ['project', slug],
        queryFn: () => API.get(`/projects/${slug}`).then((r) => r.data),
        enabled: !!slug,
    });

export const useCreateProject = () => {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (data) => API.post('/projects', data).then((r) => r.data),
        onSuccess: () => qc.invalidateQueries({ queryKey: ['projects'] }),
    });
};

export const useUpdateProject = () => {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: ({ id, ...data }) => API.put(`/projects/${id}`, data).then((r) => r.data),
        onSuccess: () => qc.invalidateQueries({ queryKey: ['projects'] }),
    });
};

export const useDeleteProject = () => {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (id) => API.delete(`/projects/${id}`).then((r) => r.data),
        onSuccess: () => qc.invalidateQueries({ queryKey: ['projects'] }),
    });
};

/* ========== EDUCATION ========== */

export const useEducation = () =>
    useQuery({ queryKey: ['education'], queryFn: () => API.get('/education').then((r) => r.data) });

export const useCreateEducation = () => {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (data) => API.post('/education', data).then((r) => r.data),
        onSuccess: () => qc.invalidateQueries({ queryKey: ['education'] }),
    });
};

export const useUpdateEducation = () => {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: ({ id, ...data }) => API.put(`/education/${id}`, data).then((r) => r.data),
        onSuccess: () => qc.invalidateQueries({ queryKey: ['education'] }),
    });
};

export const useDeleteEducation = () => {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (id) => API.delete(`/education/${id}`).then((r) => r.data),
        onSuccess: () => qc.invalidateQueries({ queryKey: ['education'] }),
    });
};

/* ========== ACHIEVEMENTS ========== */

export const useAchievements = () =>
    useQuery({ queryKey: ['achievements'], queryFn: () => API.get('/achievements').then((r) => r.data) });

export const useCreateAchievement = () => {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (data) => API.post('/achievements', data).then((r) => r.data),
        onSuccess: () => qc.invalidateQueries({ queryKey: ['achievements'] }),
    });
};

export const useUpdateAchievement = () => {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: ({ id, ...data }) => API.put(`/achievements/${id}`, data).then((r) => r.data),
        onSuccess: () => qc.invalidateQueries({ queryKey: ['achievements'] }),
    });
};

export const useDeleteAchievement = () => {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (id) => API.delete(`/achievements/${id}`).then((r) => r.data),
        onSuccess: () => qc.invalidateQueries({ queryKey: ['achievements'] }),
    });
};

/* ========== CONTACT ========== */

export const useSubmitContact = () =>
    useMutation({
        mutationFn: (data) => API.post('/contact', data).then((r) => r.data),
    });

export const useContacts = () =>
    useQuery({ queryKey: ['contacts'], queryFn: () => API.get('/contact').then((r) => r.data) });

export const useDeleteContact = () => {
    const qc = useQueryClient();
    return useMutation({
        mutationFn: (id) => API.delete(`/contact/${id}`).then((r) => r.data),
        onSuccess: () => qc.invalidateQueries({ queryKey: ['contacts'] }),
    });
};

/* ========== AUTH ========== */

export const useLogin = () =>
    useMutation({
        mutationFn: (data) => API.post('/auth/login', data).then((r) => r.data),
    });

export const useGetMe = () =>
    useQuery({
        queryKey: ['me'],
        queryFn: () => API.get('/auth/me').then((r) => r.data),
        enabled: !!localStorage.getItem('portfolio_token'),
        retry: false,
    });
