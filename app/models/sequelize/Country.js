import { DataTypes } from "sequelize";
import sequelize from '../../database/sequelize-client.js';

//ma structure de ma table country
const Country = sequelize.define('country', {
  //les champs
  name: {
    //la config du champ
    type: DataTypes.STRING(255),
    unique: true,
    allowNull: false
  },
  // ...
},
{
  //on peut passer ici des parametres de la table supplémentaires
});

export default Country;