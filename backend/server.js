const express = require("express");
const app = express();
const { MongoClient } = require("mongodb");
const bodyParser = require("body-parser");
const cors = require('cors')

const dotenv = require("dotenv");
[".env.local", ".env"].forEach(path => {
  dotenv.config({ path, debug: true, override: true });
});

const url = "mongodb://localhost:27017";
const client = new MongoClient(url);

const dbName = "passop";

const port = 3000;
app.use(bodyParser.json());
app.use(cors());

client.connect();

app.get("/", async (req, res) => {
  const db = client.db(dbName);
  const collection = db.collection("passwords");
  const findResult = await collection.find({}).toArray();
  res.json(findResult);
});

app.post("/", async (req, res) => {
  const password = req.body
  const db = client.db(dbName);
  const collection = db.collection("passwords");
  const findResult = await collection.insertOne(password);
  res.send({success:true, result:findResult});
});

app.delete("/", async (req, res) => {
  const password = req.body
  const db = client.db(dbName);
  const collection = db.collection("passwords");
  const findResult = await collection.deleteOne(password);
  res.send({success:true, result:findResult});
});

app.listen(port, () => {
  console.log(`Example app listening on port http://localhost:${port}`);
});

