import express from 'express';
import { connectDb } from './db.js';

const router = express.Router();

router.get('/health', (req, res) => {
  res.json({ status: 'ok', timestamp: new Date().toISOString() });
});

router.post('/auth/login', (req, res) => {
  const { email, password } = req.body;
  if (!email || !password) {
    return res.status(400).json({ error: 'Email and password are required.' });
  }
  return res.json({ message: 'Login successful (dummy response).', user: { email } });
});

router.post('/auth/register', (req, res) => {
  const { name, email, college, skills, password } = req.body;
  if (!name || !email || !college || !skills || !password) {
    return res.status(400).json({ error: 'All registration details are required.' });
  }
  return res.status(201).json({ message: 'Registration completed (dummy response).', user: { name, email, college, skills } });
});

router.get('/career', (req, res) => {
  return res.json({ careers: [] });
});

router.get('/courses', (req, res) => {
  return res.json({ courses: [] });
});

router.get('/internships', (req, res) => {
  return res.json({ internships: [] });
});

router.get('/connect', async (req, res) => {
  try {
    await connectDb();
    return res.json({ message: 'MongoDB placeholder connected.' });
  } catch (error) {
    return res.status(500).json({ error: 'MongoDB placeholder failed.', details: error.message });
  }
});

export default router;
