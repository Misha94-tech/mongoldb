// Connexion à la base de données "contact"
// (À exécuter dans Mongosh ou dans ton code Node.js avec MongoDB)

use contact;

// Insérer plusieurs contacts
db.contactlist.insertMany([
  { lastName: "Ben", firstName: "Moris", email: "ben@gmail.com", age: 26 },
  { lastName: "Kefi", firstName: "Seif", email: "kefi@gmail.com", age: 15 },
  { lastName: "Emilie", firstName: "brouge", email: "emilie.b@gmail.com", age: 40 },
  { lastName: "Alex", firstName: "brown", age: 4 },
  { lastName: "Denzel", firstName: "Washington", age: 3 }
]);

// Afficher tous les contacts
db.contactlist.find().pretty();

// Trouver un contact par son ID
db.contactlist.find({ _id: ObjectId("68c6cd0a64cc11d1c9915b4f") }).pretty();

// Trouver les contacts âgés de plus de 18 ans
db.contactlist.find({ age: { $gt: 18 } }).pretty();

// Mettre à jour le prénom d’un contact
db.contactlist.updateOne(
  { firstName: "Seif", lastName: "Kefi" },
  { $set: { firstName: "Anis" } }
);

// Supprimer les contacts de moins de 5 ans
db.contactlist.deleteMany({ age: { $lt: 5 } });

// Afficher le résultat final
db.contactlist.find().pretty();
