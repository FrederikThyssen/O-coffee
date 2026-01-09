import { findAllCoffees, findOneCoffee } from '../datamappers/datamappers.js';
import Coffee from '../models/coffee.js'
import CoreController from './CoreController.js';

class MainController extends CoreController {
  
  catalogPage = async (req, res) => {
    const coffees = await findAllCoffees();
    res.render('catalog', { coffees });
  }

  homePage = async (req, res) => {
    const lastcoffees = await Coffee.findLatests();
    res.render('home', { lastcoffees });
  }

  aboutPage = (req, res) => {
    res.render('aboutUs');
  }

  shopPage = (req, res) => {
    res.render('shop');
  }

  coffeeDetailPage = async (req, res, next) => {
    try {
      const coffeeId = Number(req.params.id);
      console.log("ID demandé :", coffeeId);
      
      const coffee = await findOneCoffee(coffeeId);
      console.log("Café trouvé :", coffee);
      
      if (!coffee) {
        return this.notFound(req, res, "Le café demandé n'existe pas");
      }
      
      res.render("coffeeDetail", { coffee });
    } catch (error) {
      console.error("ERREUR DANS coffeeDetailPage :", error);
      next(error);
    }
  }
  
} 

export default new MainController();