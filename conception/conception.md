 # Conception de la BBD

## Modele Conceptuel de Données (MCD)

le vocabulaire est tres important surtout pour le TP.
Dans le MCD on parle d'entités, de relations de cardinalités et d'atributs.

ON ne parle jamais d'iD de table de cle primaire ou étrangere donc pas de terme technique afin que tous le monde comprenne.

## Modele logique de données

Ici les entités devienent des tables, les discriminants devienent des clés primaire (id). On ajoute des références au clé étrangere et on matérialise nos table de liaisons.

COFFEE ( 
    ID pk (PRIMARY KEY)
    reference,
    name string,
    description string,
    price_kg decimal,
    availibility boolean,
    #country_id FK (foreign Key) COUNTRY(ID)
)

CATEGORY (
    id PK,
    label string,
)

COUNTRY (
    id PK,
    name sting,
)

COFFEE_CATEGORY (
    #coffee_id integrer FK COFFEE(id)
    #category_id FK integrer GATEGORY (id)
)
