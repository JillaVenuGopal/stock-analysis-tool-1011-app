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

async function run(email, password) {
  if (!email || !password) {
    return ["invalid input", {}];
  }

  try {
    await client.connect();
    const db = client.db(dbName);
    const col = db.collection("userdetails");

    // Sanitize inputs (basic example)
    const sanitizedEmail = email.trim().toLowerCase();

    const present = await col.findOne({ email: sanitizedEmail });
    let status = "";

    if (!present) {
      status = "account does not exist";
      return [status, {}];
    }

    const passwordHash = present.password;
    const success = await bcrypt.compare(password, passwordHash);

    if (success) {
      status = "login success";
      // Remove sensitive info before returning
      const { password, ...userDetails } = present;
      return [status, userDetails];
    } else {
      status = "invalid credentials";
      return [status, {}];
    }
  } catch (err) {
    console.error("Internal server error:", err);
    return ["error", {}];
  } finally {
    await client.close();
  }
}

export default async (req, res) => {
  try {
    if (req.method !== "POST") {
      res.status(405).json({ status: "method not allowed" });
      return;
    }

    const { email, password } = req.body;

    const [status, details] = await run(email, password);

    // Provide semantic response with status and details
    res.status(status === "login success" ? 200 : 401).json({
      status,
      details,
      // ARIA live region hint for assistive tech
      ariaLive: "polite"
    });
  } catch (error) {
    console.error("API error:", error);
    res.status(500).json({ status: "error", message: "Internal server error" });
  }
};