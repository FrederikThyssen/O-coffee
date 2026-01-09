import { DataTypes } from "sequelize";
import sequelize from '../../database/sequelize-client.js';


//ma structure de ma table coffee
const Coffee = sequelize.define('coffee', {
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
  //on peut passer ici les parametres supplémentaires de la table 
});
  
export default Coffee;