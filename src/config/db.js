const { MongoClient } = require("mongodb");
require("dotenv").config();

const uri = process.env.MONGO_URI;
const dbName = process.env.DB_NAME;

let db;
let client;

async function connectDB() {
    try {
        if (db) return db;

        if (!client) {
            client = new MongoClient(uri);
        }

        await client.connect();
        console.log("✅ Connected to MongoDB");

        db = client.db(dbName);
        return db;

    } catch (err) {
        console.error("❌ DB Connection Failed:", err.message);
        console.log("Retry in 2s...");
        await new Promise((r) => setTimeout(r, 2000));
        return connectDB();
    }
}

module.exports = connectDB;
