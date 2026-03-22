import { z } from 'zod';

export const contactSchema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    email: z.string().email('Please enter a valid email address'),
    subject: z.string().optional(),
    message: z.string().min(10, 'Message must be at least 10 characters'),
});

export const projectSchema = z.object({
    title: z.string().min(1, 'Title is required'),
    slug: z.string().min(1, 'Slug is required'),
    description: z.string().min(1, 'Description is required'),
    category: z.string().min(1, 'Category is required'),
    techStack: z.array(z.string()).optional(),
    images: z.array(z.string()).optional(),
    thumbnail: z.string().optional(),
    liveUrl: z.string().optional(),
    repoUrl: z.string().optional(),
    caseStudy: z.object({
        problem: z.string().optional(),
        process: z.string().optional(),
        result: z.string().optional(),
    }).optional(),
    featured: z.boolean().optional(),
    order: z.number().optional(),
});

export const educationSchema = z.object({
    institution: z.string().min(1, 'Institution is required'),
    degree: z.string().min(1, 'Degree is required'),
    field: z.string().optional(),
    startDate: z.string().min(1, 'Start date is required'),
    endDate: z.string().optional(),
    description: z.string().optional(),
    type: z.enum(['education', 'experience']),
    order: z.number().optional(),
});

export const loginSchema = z.object({
    email: z.string().email('Please enter a valid email'),
    password: z.string().min(6, 'Password must be at least 6 characters'),
});
