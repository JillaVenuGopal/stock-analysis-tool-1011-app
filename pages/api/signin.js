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
  if (typeof email !== 'string' || typeof password !== 'string') {
    return ['invalid_input', {}];
  }

  try {
    await client.connect();
    const db = client.db(dbName);
    const col = db.collection('userdetails');
    const present = await col.findOne({ email: email });

    if (!present) {
      // Generic message to avoid user enumeration
      return ['invalid_credentials', {}];
    }

    const passwordHash = present.password;
    const success = await bcrypt.compare(password, passwordHash);

    if (success) {
      return ['login_success', { email: present.email }];
    } else {
      return ['invalid_credentials', {}];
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
    if (req.method !== 'POST') {
      res.status(405).json({ status: 'method_not_allowed' });
      return;
    }

    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).json({ status: 'missing_parameters' });
      return;
    }

    const [status, details] = await run(email, password);

    switch (status) {
      case 'login_success':
        res.status(200).json({ status, details });
        break;
      case 'invalid_credentials':
      case 'invalid_input':
      case 'missing_parameters':
        res.status(401).json({ status });
        break;
      case 'error':
      default:
        res.status(500).json({ status: 'error' });
        break;
    }
  } catch (error) {
    console.error(error);
    res.status(500).json({ status: 'error' });
  }
};