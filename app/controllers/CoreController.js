export default class CoreController {
  
  
  notFound(req, res, message = "La page demandée n'existe pas") {
    res.status(404).render('404', { message });
  }
}
