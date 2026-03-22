import { Router } from 'express';
import {
    getProjects,
    getProjectBySlug,
    createProject,
    updateProject,
    deleteProject,
} from '../controllers/projectController.js';
import auth from '../middleware/auth.js';

const router = Router();

router.get('/', getProjects);
router.get('/:slug', getProjectBySlug);
router.post('/', auth, createProject);
router.put('/:id', auth, updateProject);
router.delete('/:id', auth, deleteProject);

export default router;
