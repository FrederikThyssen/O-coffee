 import { client } from '../db/db-client.js'; 
 import  Coffee  from '../models/coffee.js';

// fonction pour recuperer tous les cafés de la BBD
export async function findAllCoffees() {
  const result = await client.query(`
    SELECT
    coffee.*,
    country.name AS country_name
    FROM "coffee"
    JOIN "country" ON coffee.country_id = country.id
    ORDER BY coffee.id DESC`);
  const coffees = result.rows;
  return result.rows.map(db_result_coffee => 
  new Coffee(db_result_coffee.id, db_result_coffee.name, db_result_coffee.price_per_kg, db_result_coffee.description, db_result_coffee.available, db_result_coffee.reference, db_result_coffee.country_name)
);
}
// vfonction pour recuperer les 3 derniers café pour la homepage
export async function findLastCoffees() {
  const result = await client.query(`
    SELECT 
      coffee.*,
      country.name AS country_name
    FROM "coffee"
    JOIN "country" ON coffee.country_id = country.id
    ORDER BY coffee.id DESC 
    LIMIT 3
  `);
  
  // Transformer chaque ligne en instance Coffee
  return result.rows.map(db_result_coffee => 
    new Coffee(db_result_coffee.id, db_result_coffee.name, db_result_coffee.price_per_kg, db_result_coffee.description, db_result_coffee.available, db_result_coffee.reference, db_result_coffee.country_name)
  );
}
export async function findOneCoffee(id) {
  const query = `
    SELECT 
      coffee.*, 
      country.name AS country_name,
      JSON_AGG(category.name) AS categories
    FROM "coffee"
    JOIN "country" 
      ON coffee.country_id = country.id
    JOIN "coffee_has_category"
      ON coffee.id = coffee_has_category.coffee_id
    JOIN "category"
      ON category.id = coffee_has_category.category_id
    WHERE coffee.id = $1
    GROUP BY coffee.id, country.name
  `;
  const values = [id];
  const result = await client.query(query, values);
  const coffee = result.rows[0];
  return coffee;
}

export default {
  findAllCoffees,
  findLastCoffees,
  findOneCoffee
};


//<======= /!\ TOUTE LA PARTI QUI SUIS EN COM SONT MES FONCTIONS QUE J AI CREER TOUT SEUL QUI ETAIENT FONCTIONNELLES MAIS JE NE RECUPERER PAS LE PAYS D ORIGINE Ni LES CARACTERISTIQUES /!\ =====>
         //   /!\ LE CODE AFFICHER CI DESSUS EST FAIT A PARTIR DE TA CORRECTION AMO JE N'AI PAS REUSSI A FAIRE SEUL LES JOINTURE SQL /!\ 



// fonction pour recuperer tous les cafés de la BBD


// export async function findAllCoffees() {
//   const result = await client.query(`SELECT * FROM "coffee" ORDER BY "name" ASC`);
//   const coffees = result.rows;
//   return coffees;
// }


// fonction pour recuperer les 3 derniers café pour la homepage


// export async function findLastCoffees() {
//   const result = await client.query(`SELECT * FROM "coffee" ORDER BY id DESC LIMIT 3`);
//   return result.rows;
// }


// export async function findOneCoffee(id) {
//   const result = await client.query(`SELECT * FROM "coffee" WHERE "id" = ${id}`);
//   const coffee = result.rows.length === 1 ? result.rows[0] : null;
//   return coffee;
// }
