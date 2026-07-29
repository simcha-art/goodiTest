import { MongoClient } from "mongodb";
import env from "dotenv/config"

const uri = process.env.LONG_MONGODB_URI

const client = new MongoClient(uri);

let database;

async function DBconnect() {
  try {
    await client.connect();
    console.log("CONNECTING TO MONGODB")
    database = client.db("welfare_records");
    console.log("CONNECTED TO DB: welfare_records")
  } catch(error) {
    console.error("ERROR CONNECTING TO MONGODB:DATABASE", error)
    await client.close()
    console.error("CONNECTION TO MONGODB CLOSED")
  }
}

function getDB() {
    if (!database) {
        throw new Error("USE DBconnect FIRST!")
    }
    return database
}

export {DBconnect, getDB}

