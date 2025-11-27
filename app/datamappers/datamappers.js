import { client } from '../db/db-client.js'; 


// fonction pour recuperer tous les cafés de la BBD
export async function findAllCoffees() {
  const result = await client.query(`SELECT * FROM "coffee" ORDER BY "name" ASC`);
  const coffees = result.rows;
  return coffees;
}
// vfonction pour recuperer les 3 derniers café pour la homepage
export async function findLastCoffees() {
  const result = await client.query(`SELECT * FROM "coffee" ORDER BY id DESC LIMIT 3`);
  return result.rows;
}

export async function findOneCoffee(id) {
  const result = await client.query(`SELECT * FROM "coffee" WHERE "id" = ${id}`);
  const coffee = result.rows.length === 1 ? result.rows[0] : null;
  return coffee;
}
