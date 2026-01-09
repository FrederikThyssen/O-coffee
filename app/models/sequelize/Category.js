import { DataTypes } from "sequelize";
import sequelize from '../../database/sequelize-client.js';

//ma structure de ma table category
const Category = sequelize.define('category', {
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

export default Category;