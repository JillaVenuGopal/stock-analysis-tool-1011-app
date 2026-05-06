import { MongoClient } from 'mongodb';
import bcrypt from 'bcrypt';
import dotenv from 'dotenv';
dotenv.config();

// Use environment variables for sensitive data
const uri = process.env.MONGODB_URI;
const client = new MongoClient(uri, {
  useNewUrlParser: true,
  useUnifiedTopology: true,
});

const dbName = process.env.DB_NAME || 'stock-analysis-tool-1011';

/**
 * Validate and sanitize email and password inputs.
 * @param {string} email
 * @param {string} password
 * @returns {boolean}
 */
function validateInputs(email, password) {
  const emailRegex = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
  if (!email || !emailRegex.test(email)) return false;
  if (!password || password.length < 8) return false; // Minimum password length
  return true;
}

async function run(email, password) {
  try {
    await client.connect();
    const db = client.db(dbName);
    const col = db.collection('userdetails');

    // Sanitize inputs
    if (!validateInputs(email, password)) {
      return ['invalid input', {}];
    }

    const present = await col.findOne({ email: email });

    if (!present) {
      return ['account does not exist', {}];
    }

    const passwordHash = present.password;
    const success = await bcrypt.compare(password, passwordHash);

    if (success) {
      // Remove sensitive info before returning
      const { password, ...userDetails } = present;
      return ['login success', userDetails];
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
    // Use POST method and get data from body for sensitive info
    if (req.method !== 'POST') {
      res.status(405).send({ status: 'method not allowed' });
      return;
    }

    const { email, password } = req.body;

    if (!email || !password) {
      res.status(400).send({ status: 'missing credentials' });
      return;
    }

    const [status, details] = await run(email, password);

    switch (status) {
      case 'login success':
        res.status(200).send({ status, details });
        break;
      case 'account does not exist':
      case 'invalid credentials':
      case 'invalid input':
        res.status(401).send({ status });
        break;
      default:
        res.status(500).send({ status: 'error' });
    }
  } catch (error) {
    console.error(error);
    res.status(500).send({ status: 'error' });
  }
};