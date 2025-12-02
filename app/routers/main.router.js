import { Router } from 'express';
import mainController from '../controllers/main.controller.js';

export const mainRouter = Router();  

mainRouter.get('/catalogue', mainController.catalogPage);

mainRouter.get('/', mainController.homePage);

mainRouter.get('/notre-histoire', mainController.aboutPage);

mainRouter.get('/boutique', mainController.shopPage);

mainRouter.get('/coffee/:id', mainController.coffeeDetailPage);