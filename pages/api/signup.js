import { MongoClient } from "mongodb";
import bcrypt from "bcrypt";
import dotenv from "dotenv";
dotenv.config();

// Use environment variables for sensitive data
const uri = process.env.MONGODB_URI;
const client = new MongoClient(uri, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const dbName = process.env.DB_NAME || "stock-analysis-tool-1011";

// Helper function to validate inputs
function validateInput(email, password, firstName, lastName) {
  const emailRegex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
  if (!email || !emailRegex.test(email)) return false;
  if (!password || password.length < 8) return false;
  if (!firstName || firstName.trim() === "") return false;
  if (!lastName || lastName.trim() === "") return false;
  return true;
}

async function run(email, password, firstName, lastName) {
  try {
    await client.connect();
    const db = client.db(dbName);
    const col = db.collection("userdetails");

    const passwordHash = await bcrypt.hash(password, 10);

    const personDocument = {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.toLowerCase(),
      password: passwordHash,
    };

    const present = await col.findOne({ email: email.toLowerCase() });

    if (present == null) {
      await col.insertOne(personDocument);
      return { status: "account created successfully", code: 201 };
    } else {
      return { status: "account already exists", code: 409 };
    }
  } catch (err) {
    console.error(err.stack);
    return { status: "account creation error", code: 500 };
  } finally {
    await client.close();
  }
}

export default async (req, res) => {
  try {
    // Use POST method and body for sensitive data
    if (req.method !== "POST") {
      return res.status(405).send({ status: "Method Not Allowed" });
    }

    const { email, password, firstName, lastName } = req.body;

    if (!validateInput(email, password, firstName, lastName)) {
      return res.status(400).send({ status: "Invalid input data" });
    }

    const result = await run(email, password, firstName, lastName);
    return res.status(result.code).send({ status: result.status });
  } catch (error) {
    console.error(error);
    return res.status(500).send({ status: "account creation error" });
  }
};