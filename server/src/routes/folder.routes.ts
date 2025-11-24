import { Router } from 'express';
import { authenticate } from '../middleware/auth.js';
import { getFolders, postFolder, removeFolder } from '../controllers/folder.controller.js';
import { validateBody } from '../middleware/validateRequest.js';
import { folderSchema } from '../validations/folder.validation.js';

const router = Router();

router.use(authenticate);
router.get('/', getFolders);
router.post('/', validateBody(folderSchema), postFolder);
router.delete('/:id', removeFolder);

export default router;
