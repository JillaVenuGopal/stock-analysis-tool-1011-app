import { MongoClient } from 'mongodb';
import bcrypt from 'bcrypt';
import dotenv from 'dotenv';
dotenv.config();

const uri = process.env.MONGODB_URI;
const client = new MongoClient(uri, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const dbName = process.env.DB_NAME || 'stock-analysis-tool-1011';

async function run(email, password) {
  try {
    await client.connect();
    const db = client.db(dbName);
    const col = db.collection('userdetails');
    const present = await col.findOne({ email: email });

    if (!present) {
      // Do not reveal if account exists
      return ['invalid credentials', {}];
    }

    const passwordHash = present.password;
    const success = await bcrypt.compare(password, passwordHash);
    if (success) {
      return ['login success', present];
    } else {
      return ['invalid credentials', {}];
    }
  } catch (err) {
    console.error(err.stack);
    return ['error', {}];
  } finally {
    await client.close();
  }
}

export default async (req, res) => {
  try {
    // Accept credentials only via POST body for security
    if (req.method !== 'POST') {
      return res.status(405).send({ status: 'method not allowed' });
    }

    const { email, password } = req.body;

    if (!email || !password) {
      return res.status(400).send({ status: 'missing credentials' });
    }

    const [status, details] = await run(email, password);

    if (status === 'login success') {
      return res.status(200).send({ status, details });
    } else if (status === 'invalid credentials') {
      // Use 401 Unauthorized for invalid credentials
      return res.status(401).send({ status });
    } else {
      return res.status(500).send({ status });
    }
  } catch (error) {
    console.error(error);
    return res.status(500).send({ status: 'error' });
  }
};