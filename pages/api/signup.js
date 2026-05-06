import { MongoClient } from "mongodb";
import bcrypt from "bcrypt";
import Joi from "joi";

// Use environment variables for sensitive data
const uri = process.env.MONGODB_URI;
const client = new MongoClient(uri, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const dbName = process.env.DB_NAME || "stock-analysis-tool-1011";

// Input validation schema using Joi
const userSchema = Joi.object({
  email: Joi.string().email().required(),
  password: Joi.string().min(8).required(),
  firstName: Joi.string().max(50).required(),
  lastName: Joi.string().max(50).required(),
});

async function run({ email, password, firstName, lastName }) {
  try {
    await client.connect();
    const db = client.db(dbName);
    const col = db.collection("userdetails");

    // Hash password securely
    const passwordHash = await bcrypt.hash(password, 10);

    const personDocument = {
      firstName,
      lastName,
      email,
      password: passwordHash,
    };

    const present = await col.findOne({ email });
    let status = "";
    if (!present) {
      await col.insertOne(personDocument);
      status = "account created successfully";
    } else {
      status = "account already exists";
    }

    return status;
  } catch (err) {
    // Log generic error message without stack trace
    console.error("Account creation error", err.message);
    return "account creation error";
  } finally {
    await client.close();
  }
}

export default async (req, res) => {
  try {
    // Use POST method and parse body instead of query parameters
    if (req.method !== "POST") {
      return res.status(405).send({ status: "Method Not Allowed" });
    }

    const { email, password, firstName, lastName } = req.body;

    // Validate inputs
    const { error, value } = userSchema.validate({ email, password, firstName, lastName });
    if (error) {
      return res.status(400).send({ status: "Invalid input", details: error.details });
    }

    const status = await run(value);
    res.send({ status });
  } catch (error) {
    console.error("Unexpected error", error.message);
    res.status(500).send({ status: "account creation error" });
  }
};