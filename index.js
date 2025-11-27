// l'application 

import dotenv from "dotenv";
import express from "express";
import { fileURLToPath } from 'node:url';
import path from 'node:path';
import { client } from './app/db/db-client.js'
import { mainRouter } from "./app/routers/main.router.js";

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename); 
 
dotenv.config();
const app = express();
const port = process.env.PORT || 3000;

app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'app/views'));

app.use(express.static(path.join(__dirname, 'public')));

app.use(mainRouter);




// route de la home page
app.get("/", (req, res) => {
  res.render("home.ejs");
});


app.listen(port, () => {
  console.log(`🚀 O'Coffee is listening on http://localhost:${port}`);
});