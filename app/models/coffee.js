export default class Coffee {
  #id;
  #name;
  #price_kg;
  #description;
  #available;
  #reference;
  #country_name;

  constructor(id, name, price_kg, description, available, reference, country_name) {  
  this.#id = id;
  this.#name = name;
  this.#price_kg = parseFloat(price_kg);
  this.#description = description;
  this.#available = available;
  this.#reference = reference; 
  this.#country_name = country_name; 
}

  get id() {
    return this.#id;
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
} 