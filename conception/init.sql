BEGIN;

DROP TABLE IF EXISTS coffee_category, coffee, country, category;

CREATE TABLE country (
    id INT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    name TEXT NOT NULL UNIQUE
);

CREATE TABLE coffee (
    id INT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    name TEXT NOT NULL UNIQUE,
    description TEXT,
    price_kg DECIMAL(10,2) NOT NULL,
    reference CHAR(9) NOT NULL UNIQUE,
    availibility BOOLEAN DEFAULT TRUE,
    country_id INT NOT NULL REFERENCES country(id)
);

CREATE TABLE category(
    id INT PRIMARY KEY GENERATED ALWAYS AS IDENTITY,
    label TEXT NOT NULL UNIQUE
);

CREATE TABLE coffee_category (
    coffee_id INT NOT NULL REFERENCES coffee(id),
    category_id INT NOT NULL REFERENCES category(id),
    PRIMARY KEY (coffee_id, category_id)
);

COMMIT;






