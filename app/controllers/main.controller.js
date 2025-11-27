import { findAllCoffees, findLastCoffees } from '../datamappers/datamappers.js';

export async function catalogPage(req, res) {
  //  Récupérer les cafés
  const coffees = await findAllCoffees();
  
  console.log(coffees); 

  //  Les passer à la vue
  res.render('catalog', { coffees });
}
// recuperer les 3 cafés
export async function homePage (req, res) {
    const lastcoffees = await findLastCoffees();

    res.render('home', { lastcoffees });
}

export async function aboutPage(req, res) {
  res.render('aboutUs');
}

export async function shopPage( req, res) {
  res.render('shop');
}

export async function coffeeDetailPage( req, res) {
  res.render('coffeeDetail');
}