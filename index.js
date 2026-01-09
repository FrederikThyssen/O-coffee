// l'application 

import dotenv from "dotenv";
import express from "express";
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { mainRouter } from "./app/routers/main.router.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename); 
 
dotenv.config();
const app = express();
const port = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'app/views'));

app.use(express.static(path.join(__dirname, 'public')));

// mon router
app.use(mainRouter);


// MW erreur 404
app.use((req, res) => {
  res.status(404).render('404');
});

//MW gestion erreur 500 Global
app.use((err, req, res, next) => {
  console.error("ERREUR COMPLÈTE :", err);  
  console.error("STACK :", err.stack);      
  res.status(500).render('500', {
    message: "Erreur serveur interne..."
  });
});


app.listen(port, () => {
  console.log(`🚀 O'Coffee is listening on http://localhost:${port}`);
});