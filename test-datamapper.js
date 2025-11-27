import { findAllCoffees } from "./app/datamappers/datamappers.js";

const coffees = await findAllCoffees();
console.log(coffees);
