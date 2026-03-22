import { Router } from 'express';
import {
    getAchievements,
    createAchievement,
    updateAchievement,
    deleteAchievement,
} from '../controllers/achievementController.js';
import auth from '../middleware/auth.js';

const router = Router();

router.get('/', getAchievements);
router.post('/', auth, createAchievement);
router.put('/:id', auth, updateAchievement);
router.delete('/:id', auth, deleteAchievement);

export default router;
