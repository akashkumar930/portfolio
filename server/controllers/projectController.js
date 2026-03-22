import Project from '../models/Project.js';

// @route  GET /api/projects
// @desc   Get all projects (public)
export const getProjects = async (req, res, next) => {
    try {
        const projects = await Project.find().sort({ order: 1, createdAt: -1 });
        res.json(projects);
    } catch (error) {
        next(error);
    }
};

// @route  GET /api/projects/:slug
// @desc   Get single project by slug (public)
export const getProjectBySlug = async (req, res, next) => {
    try {
        const project = await Project.findOne({ slug: req.params.slug });
        if (!project) {
            return res.status(404).json({ message: 'Project not found.' });
        }
        res.json(project);
    } catch (error) {
        next(error);
    }
};

// @route  POST /api/projects
// @desc   Create project (admin)
export const createProject = async (req, res, next) => {
    try {
        const project = await Project.create(req.body);
        res.status(201).json(project);
    } catch (error) {
        next(error);
    }
};

// @route  PUT /api/projects/:id
// @desc   Update project (admin)
export const updateProject = async (req, res, next) => {
    try {
        const project = await Project.findByIdAndUpdate(req.params.id, req.body, {
            new: true,
            runValidators: true,
        });
        if (!project) {
            return res.status(404).json({ message: 'Project not found.' });
        }
        res.json(project);
    } catch (error) {
        next(error);
    }
};

// @route  DELETE /api/projects/:id
// @desc   Delete project (admin)
export const deleteProject = async (req, res, next) => {
    try {
        const project = await Project.findByIdAndDelete(req.params.id);
        if (!project) {
            return res.status(404).json({ message: 'Project not found.' });
        }
        res.json({ message: 'Project deleted.' });
    } catch (error) {
        next(error);
    }
};
