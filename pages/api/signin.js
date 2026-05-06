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
  try {
    await client.connect();
    const db = client.db(dbName);
    const col = db.collection("userdetails");
    const present = await col.findOne({ email: email });

    if (!present) {
      return { status: "account_not_exists", details: {} };
    }

    const passwordHash = present.password;
    const success = await bcrypt.compare(password, passwordHash);

    if (success) {
      return { status: "login_success", details: present };
    } else {
      return { status: "invalid_credentials", details: {} };
    }
  } catch (err) {
    console.error(err.stack);
    return { status: "error", details: {} };
  } finally {
    await client.close();
  }
}

export default async (req, res) => {
  try {
    if (req.method !== "POST") {
      res.status(405).json({ status: "method_not_allowed" });
      return;
    }

    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ status: "missing_parameters" });
      return;
    }

    const result = await run(email, password);

    switch (result.status) {
      case "login_success":
        res.status(200).json(result);
        break;
      case "account_not_exists":
      case "invalid_credentials":
        res.status(401).json(result);
        break;
      case "error":
      default:
        res.status(500).json(result);
        break;
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: "error" });
  }
};