import { Router } from 'express';
import { catalogPage } from '../controllers/main.controller.js';

export const mainRouter = Router();

mainRouter.get('/catalogue', catalogPage);