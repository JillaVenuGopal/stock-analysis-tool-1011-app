import { MongoClient } from "mongodb";
import bcrypt from "bcrypt";

// Use environment variables to store sensitive credentials
const uri = process.env.MONGODB_URI;
const client = new MongoClient(uri, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const dbName = process.env.DB_NAME || "stock-analysis-tool-1011";

// Helper function to validate inputs
function validateInput(email, password, firstName, lastName) {
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!email || !emailRegex.test(email)) return false;
  if (!password || password.length < 8) return false;
  if (!firstName || typeof firstName !== "string" || firstName.trim() === "") return false;
  if (!lastName || typeof lastName !== "string" || lastName.trim() === "") return false;
  return true;
}

async function run(email, password, firstName, lastName) {
  try {
    await client.connect();
    const db = client.db(dbName);
    const col = db.collection("userdetails");

    // Hash password securely
    const passwordHash = await bcrypt.hash(password, 10);

    const personDocument = {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.toLowerCase(),
      password: passwordHash,
    };

    const present = await col.findOne({ email: email.toLowerCase() });
    let status = "";
    if (present == null) {
      await col.insertOne(personDocument);
      status = "account created successfully";
    } else {
      status = "account already exists";
    }

    return status;
  } catch (err) {
    console.error("Error in account creation:", err.message);
    return "account creation error";
  } finally {
    await client.close();
  }
}

export default async (req, res) => {
  try {
    // Only accept POST requests for sensitive data
    if (req.method !== "POST") {
      res.status(405).send({ status: "Method Not Allowed" });
      return;
    }

    const { email, password, firstName, lastName } = req.body;

    // Validate inputs
    if (!validateInput(email, password, firstName, lastName)) {
      res.status(400).send({ status: "Invalid input data" });
      return;
    }

    const status = await run(email, password, firstName, lastName);
    res.status(200).send({ status });
  } catch (error) {
    console.error("Unexpected error:", error.message);
    res.status(500).send({ status: "account creation error" });
  }
};