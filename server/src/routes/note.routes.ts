import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';
import { validateBody } from '../middleware/validateRequest.js';
import { noteSchema } from '../validations/note.validation.js';
import { getNotes, postNote, putNote, removeNote } from '../controllers/note.controller.js';

const router = Router();

router.use(authenticate);
router.get('/', getNotes);
router.post('/', validateBody(noteSchema), postNote);
router.put('/:id', validateBody(noteSchema.partial()), putNote);
router.delete('/:id', removeNote);

export default router;
