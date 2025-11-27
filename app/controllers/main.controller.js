import { findAllCoffees } from '../datamappers/datamapper.js';

export async function catalogPage(req, res) {
  // 1. Récupérer les cafés
  const coffees = await findAllCoffees();
  
  // 2. Les passer à la vue
  res.render('catalog', { coffees });
}