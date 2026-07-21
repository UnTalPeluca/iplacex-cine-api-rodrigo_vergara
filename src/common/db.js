import { MongoClient, ServerApiVersion } from "mongodb";

const uri =
  "mongodb+srv://eva3_express:admin12345@cluster-express.lf1kzqf.mongodb.net/?appName=cluster-express";

const client = new MongoClient(uri, {
  serverApi: {
    version: ServerApiVersion.v1,
    strict: true,
    deprecationErrors: true,
  },
});

export default client;
