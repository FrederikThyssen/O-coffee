import { Router } from 'express';
import { catalogPage, homePage } from '../controllers/main.controller.js';

export const mainRouter = Router();

mainRouter.get('/catalogue', catalogPage);
mainRouter.get('/', homePage);