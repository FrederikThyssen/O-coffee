import { client } from '../db/db-client.js'; 

export async function findAllCoffees() {
  const result = await client.query(`SELECT * FROM "coffee" ORDER BY "name" ASC`);
  const coffees = result.rows;
  return coffees;
}