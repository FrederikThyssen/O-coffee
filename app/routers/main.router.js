import { Router } from 'express';

import { aboutPage, catalogPage, coffeeDetailPage, homePage, shopPage, } from '../controllers/main.controller.js';

export const mainRouter = Router();

mainRouter.get('/catalogue', catalogPage);

mainRouter.get('/', homePage);

mainRouter.get('/notre-histoire', aboutPage);

mainRouter.get('/boutique', shopPage); 

mainRouter.get('/coffee/:id', coffeeDetailPage); 

