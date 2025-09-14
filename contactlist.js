// contactlist.js
const { MongoClient } = require("mongodb");

const uri = "mongodb+srv://misha:<Bella&edi94>@cluster0.7ecw0hf.mongodb.net/contact?retryWrites=true&w=majority";

async function main() {
  const client = new MongoClient(uri);
  try {
    await client.connect();
    console.log("Connected to MongoDB Atlas!");

    const db = client.db("contact");
    const collection = db.collection("contactlist");

    // Example: find all documents
    const contacts = await collection.find().toArray();
    console.log(contacts);

  } catch (err) {
    console.error(err);
  } finally {
    await client.close();
  }
}

main();

