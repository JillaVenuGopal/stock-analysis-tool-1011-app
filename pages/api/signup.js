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

// Helper function to validate email format
function isValidEmail(email) {
  const re = /^[^@\s]+@[^@\s]+\.[^@\s]+$/;
  return re.test(email);
}

// Helper function to validate password strength (example: min 8 chars)
function isValidPassword(password) {
  return typeof password === 'string' && password.length >= 8;
}

// Helper function to validate names
function isValidName(name) {
  return typeof name === 'string' && name.trim().length > 0;
}

export default async function handler(req, res) {
  if (req.method !== 'POST') {
    res.setHeader('Allow', ['POST']);
    return res.status(405).json({ status: 'Method Not Allowed' });
  }

  const { email, password, firstName, lastName } = req.body;

  // Input validation
  if (!email || !password || !firstName || !lastName) {
    return res.status(400).json({ status: 'Missing required fields' });
  }

  if (!isValidEmail(email)) {
    return res.status(400).json({ status: 'Invalid email format' });
  }

  if (!isValidPassword(password)) {
    return res.status(400).json({ status: 'Password must be at least 8 characters' });
  }

  if (!isValidName(firstName) || !isValidName(lastName)) {
    return res.status(400).json({ status: 'Invalid name fields' });
  }

  try {
    await client.connect();
    const db = client.db(dbName);
    const col = db.collection('userdetails');

    const existingUser = await col.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ status: 'Account already exists' });
    }

    const passwordHash = await bcrypt.hash(password, 10);

    const personDocument = {
      firstName: firstName.trim(),
      lastName: lastName.trim(),
      email: email.toLowerCase(),
      password: passwordHash,
    };

    await col.insertOne(personDocument);

    return res.status(201).json({ status: 'Account created successfully' });
  } catch (error) {
    console.error('Account creation error:', error);
    return res.status(500).json({ status: 'Account creation error' });
  } finally {
    await client.close();
  }
}
