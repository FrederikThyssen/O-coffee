import { Router } from 'express';
import { aboutPage, catalogPage, homePage } from '../controllers/main.controller.js';

export const mainRouter = Router();

mainRouter.get('/catalogue', catalogPage);
mainRouter.get('/', homePage);
mainRouter.get('/notre-histoire', aboutPage);