import { Sequelize } from 'sequelize';
//recup des variables d'environnement
import 'dotenv/config';

//on instanci
const sequelize = new Sequelize( process.env.DATABASE_URL, {
  define: {
    // Une convention pour que Sequelize ne mette pas les noms de table au pluriel tout seul
    freezeTableName: true,
    // Ajoute les champs createdAt et updatedAt à chaque table
    timestamps: true,
    // Utilise le snake_case pour les champs auto-générés (createdAt -> created_at)
    underscored: true,
  },
});

//bloc de test (à supprimer après vérification)
try {
  //on utlise la méthode d'authentification pour vérifier si il y a connexion
  await sequelize.authenticate();

  console.log('✅ Connection to the database has been established successfully.');
}
catch (error){
  console.error('❌ Unable to connect to the database:', error);
}


//on exporte
export default sequelize;