import { z } from 'zod';
import Contact from '../models/Contact.js';

// Zod schema for contact form
const contactSchema = z.object({
    name: z.string().min(2, 'Name must be at least 2 characters'),
    email: z.string().email('Invalid email address'),
    subject: z.string().optional(),
    message: z.string().min(10, 'Message must be at least 10 characters'),
});

// @route  POST /api/contact
// @desc   Submit contact form (public)
export const submitContact = async (req, res, next) => {
    try {
        const parsed = contactSchema.parse(req.body);
        const contact = await Contact.create(parsed);
        res.status(201).json({ message: 'Message sent successfully!', id: contact._id });
    } catch (error) {
        if (error instanceof z.ZodError) {
            return res.status(400).json({
                message: 'Validation Error',
                errors: error.errors.map((e) => ({ field: e.path[0], message: e.message })),
            });
        }
        next(error);
    }
};

// @route  GET /api/contact
// @desc   Get all messages (admin)
export const getContacts = async (req, res, next) => {
    try {
        const contacts = await Contact.find().sort({ createdAt: -1 });
        res.json(contacts);
    } catch (error) {
        next(error);
    }
};

// @route  DELETE /api/contact/:id
// @desc   Delete a message (admin)
export const deleteContact = async (req, res, next) => {
    try {
        const contact = await Contact.findByIdAndDelete(req.params.id);
        if (!contact) return res.status(404).json({ message: 'Message not found.' });
        res.json({ message: 'Message deleted.' });
    } catch (error) {
        next(error);
    }
};
