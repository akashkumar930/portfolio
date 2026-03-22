import Education from '../models/Education.js';

// @route  GET /api/education
export const getEducation = async (req, res, next) => {
    try {
        const education = await Education.find().sort({ order: 1, startDate: -1 });
        res.json(education);
    } catch (error) {
        next(error);
    }
};

// @route  GET /api/education/:id
export const getEducationById = async (req, res, next) => {
    try {
        const entry = await Education.findById(req.params.id);
        if (!entry) return res.status(404).json({ message: 'Entry not found.' });
        res.json(entry);
    } catch (error) {
        next(error);
    }
};

// @route  POST /api/education
export const createEducation = async (req, res, next) => {
    try {
        const entry = await Education.create(req.body);
        res.status(201).json(entry);
    } catch (error) {
        next(error);
    }
};

// @route  PUT /api/education/:id
export const updateEducation = async (req, res, next) => {
    try {
        const entry = await Education.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });
        if (!entry) return res.status(404).json({ message: 'Entry not found.' });
        res.json(entry);
    } catch (error) {
        next(error);
    }
};

// @route  DELETE /api/education/:id
export const deleteEducation = async (req, res, next) => {
    try {
        const entry = await Education.findByIdAndDelete(req.params.id);
        if (!entry) return res.status(404).json({ message: 'Entry not found.' });
        res.json({ message: 'Entry deleted.' });
    } catch (error) {
        next(error);
    }
};
