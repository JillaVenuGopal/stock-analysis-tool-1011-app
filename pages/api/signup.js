import { MongoClient } from "mongodb";
import bcrypt from "bcrypt";

// Use environment variables for sensitive credentials
const uri = process.env.MONGODB_URI;
const client = new MongoClient(uri, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const dbName = process.env.DB_NAME || "stock-analysis-tool-1011";

async function run({ email, password, firstName, lastName }) {
  try {
    await client.connect();
    const db = client.db(dbName);
    const col = db.collection("userdetails");

    const passwordHash = await bcrypt.hash(password, 10);

    const personDocument = {
      firstName: firstName,
      lastName: lastName,
      email: email,
      password: passwordHash,
    };

    const present = await col.findOne({ email: email });
    let status = "";

    if (present == null) {
      await col.insertOne(personDocument);
      status = "account created successfully";
    } else {
      status = "account already exists";
    }

    return status;
  } catch (err) {
    console.error(err.stack);
    return "account creation error";
  } finally {
    await client.close();
  }
}

export default async (req, res) => {
  try {
    if (req.method !== "POST") {
      res.status(405).json({ status: "Method Not Allowed" });
      return;
    }

    // Accept data from request body (POST) instead of query parameters
    const { email, password, firstName, lastName } = req.body || {};

    if (!email || !password || !firstName || !lastName) {
      res.status(400).json({ status: "Missing required fields" });
      return;
    }

    const status = await run({ email, password, firstName, lastName });

    if (status === "account created successfully") {
      res.status(201).json({ status });
    } else if (status === "account already exists") {
      res.status(409).json({ status });
    } else {
      res.status(500).json({ status });
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: "account creation error" });
  }
};