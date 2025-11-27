// j'ai besoin du module pg
import { Client } from "pg";


// je crée et je configure le client
export const client = new Client({
  user: "ocoffee",
  password: "ocoffee",
  host: "localhost",
  port: 5432, // port par défaut d'installation de postgresql
  database: "ocoffee",
});

// ouvrir la connexion vers la bdd
await client.connect();