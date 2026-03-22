import { Router } from 'express';
import { submitContact, getContacts, deleteContact } from '../controllers/contactController.js';
import auth from '../middleware/auth.js';

const router = Router();

router.post('/', submitContact);
router.get('/', auth, getContacts);
router.delete('/:id', auth, deleteContact);

export default router;
