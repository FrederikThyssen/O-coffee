import { findAllCoffees, findLastCoffees, findOneCoffee } from '../datamappers/datamappers.js';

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
// page notre histoire
export async function aboutPage(req, res) {
  res.render('aboutUs');
}
// page boutique
export async function shopPage( req, res) {
  res.render('shop');
}
// page detail d'un café
export async function coffeeDetailPage( req, res) {
  const coffeeId = Number(req.params.id);
  const coffee = await findOneCoffee(coffeeId)
  if (!coffee) {
    return res.status(404).render("404", { message: "Le café demandé n'existe pas"});
  }
  res.render("coffeeDetail", { coffee });
}