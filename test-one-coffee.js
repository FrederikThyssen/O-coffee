import { findOneCoffee } from './app/datamappers/datamappers.js';

const coffee = await findOneCoffee(1);
console.log('Coffee trouvé :', coffee);
