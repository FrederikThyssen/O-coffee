import { findAllCoffees } from '../datamappers/datamappers.js';

export async function catalogPage(req, res) {
  // 1. Récupérer les cafés
  const coffees = await findAllCoffees();
  
  console.log(coffees); 
  
  // 2. Les passer à la vue
  res.render('catalog', { coffees });
}