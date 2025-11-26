// l'application 

import dotenv from "dotenv";
import express from "express";

 
dotenv.config();
const app = express();
const port = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', './app/views');

app.use(express.static('public'));


 // route de la home page
app.get("/", (req, res) => {
  res.render("home.ejs");
});

app.get("/catalogue", (rep, res) => {
    res.render("catalog.ejs");
});



app.listen(port, () => {
  console.log(`🚀 O'Coffee is listening on http://localhost:${port}`);
});