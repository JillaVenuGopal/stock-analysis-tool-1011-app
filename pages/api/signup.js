import { MongoClient } from "mongodb";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
dotenv.config();

const uri = process.env.MONGODB_URI;
const client = new MongoClient(uri, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const dbName = process.env.DB_NAME || "stock-analysis-tool-1011";

async function run({ email, password, firstName, lastName }) {
  if (!email || !password || !firstName || !lastName) {
    throw new Error("Missing required user information.");
  }

  await client.connect();
  const db = client.db(dbName);
  const col = db.collection("userdetails");

  // Sanitize inputs (basic example, extend as needed)
  const sanitizedEmail = email.trim().toLowerCase();
  const sanitizedFirstName = firstName.trim();
  const sanitizedLastName = lastName.trim();

  const passwordHash = await bcrypt.hash(password, 10);

  const personDocument = {
    firstName: sanitizedFirstName,
    lastName: sanitizedLastName,
    email: sanitizedEmail,
    password: passwordHash,
  };

  const present = await col.findOne({ email: sanitizedEmail });

  if (present == null) {
    await col.insertOne(personDocument);
    return { status: "account created successfully", code: 201 };
  } else {
    return { status: "account already exists", code: 409 };
  }
}

export default async (req, res) => {
  try {
    if (req.method !== "POST") {
      res.setHeader("Allow", ["POST"]);
      return res.status(405).json({ status: "Method Not Allowed" });
    }

    // Extract data from request body (not query parameters)
    const { email, password, firstName, lastName } = req.body;

    if (!email || !password || !firstName || !lastName) {
      return res.status(400).json({ status: "Missing required fields" });
    }

    const result = await run({ email, password, firstName, lastName });
    return res.status(result.code).json({ status: result.status });
  } catch (error) {
    console.error(error);
    return res.status(500).json({ status: "account creation error" });
  } finally {
    await client.close();
  }
};