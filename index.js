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

app.use(mainRouter);

app.use((req, res) => {
  res.status(404).render('404');
});



app.listen(port, () => {
  console.log(`🚀 O'Coffee is listening on http://localhost:${port}`);
});