import express from 'express';
import db from '../config/db.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { rows } = await db.query(
      'SELECT id, antecedent, behavior, consequence, created_at FROM abc_logs ORDER BY created_at DESC'
    );
    const formatted = rows.map(row => ({
      id: row.id,
      antecedent: row.antecedent,
      behavior: row.behavior,
      consequence: row.consequence,
      time: new Date(row.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    }));
    res.json(formatted);
  } catch (err) {
    console.error('Error fetching ABC logs:', err);
    res.status(500).json({ error: 'Failed to fetch behavior logs' });
  }
});

router.post('/', async (req, res) => {
  const { antecedent, behavior, consequence } = req.body;
  if (!antecedent || !behavior || !consequence) {
    return res.status(400).json({ error: 'Antecedent, behavior, and consequence are required' });
  }

  try {
    const { rows } = await db.query(
      `INSERT INTO abc_logs (antecedent, behavior, consequence)
       VALUES ($1, $2, $3)
       RETURNING id, antecedent, behavior, consequence, created_at`,
      [antecedent, behavior, consequence]
    );
    const newLog = rows[0];
    res.status(201).json({
      id: newLog.id,
      antecedent: newLog.antecedent,
      behavior: newLog.behavior,
      consequence: newLog.consequence,
      time: new Date(newLog.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
    });
  } catch (err) {
    console.error('Error saving ABC log:', err);
    res.status(500).json({ error: 'Failed to save behavior log' });
  }
});

export default router;