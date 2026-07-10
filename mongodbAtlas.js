import { MongoClient } from "mongodb";

const url = "mongodb+srv://rajkumargapat345_db_user:GoogleTest@cluster0.v6u3xbr.mongodb.net/?appName=Cluster0";
const database = "school";
const collection = "student";
const client = new MongoClient(url);

client.connect().then(() => {
    console.log("Connected to MongoDB Atlas");
})

async function dbConnection() {
    const db = client.db(database);
    const collectResult = db.collection(collection);
    const result = await collectResult.find({}).toArray();
    console.log(result);
    
}

dbConnection();