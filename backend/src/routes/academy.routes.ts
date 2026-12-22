import { Router } from 'express';
import { getAcademy } from '../controllers/academy.controller.js';

const router = Router();

router.get('/', getAcademy);

export default router;
