import { Router } from 'express';
import { ElementController } from '../controllers/element.controller';

const router = Router();
const elementController = new ElementController();

router.get('/elements', elementController.getElements);

export default router;
