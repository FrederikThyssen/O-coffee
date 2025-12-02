import BaseModel from "./BaseModel.js";


export default class Coffee extends BaseModel {
  
  #name;
  #price_kg;
  #description;
  #available;
  #reference;
  #country_name;

  constructor(id, name, price_kg, description, available, reference, country_name) {  
  super(id)
  this.#name = name;
  this.#price_kg = parseFloat(price_kg);
  this.#description = description;
  this.#available = available;
  this.#reference = reference; 
  this.#country_name = country_name; 
}


  get name() {
    return this.#name;
  }

  get price_kg() {
    return this.#price_kg;
  }

  get description() {
    return this.#description;
  }

  get available() {
    return this.#available;
  }

  get reference() {
    return this.#reference;
  }

  get country_name() {
    return this.#country_name;
  }

  set price_kg(newPrice) {
    if (newPrice < 0) {
      console.log("Le prix ne peut pas être négatif !");
      return;
    }
    this.#price_kg = newPrice;
  }

  getFormattedPrice() {
    return this.#price_kg.toFixed(2).replace('.', ',') + ' €';
  }

  toggleAvailability() {
    this.#available = !this.#available;
  }


  // MÉTHODE STATIQUE
  static async findLatests() {
    // Importer le datamapper ICI
    const { findLastCoffees } = await import('../datamappers/datamappers.js');
    
    // Appeler la fonction du datamapper
    return await findLastCoffees();
  }
}
