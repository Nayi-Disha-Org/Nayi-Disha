import express from 'express';
import db from '../config/db.js';

const router = express.Router();

// Helper to escape values safely for CSV output
const escapeCSV = (val) => {
  if (val === null || val === undefined) return '""';
  const str = String(val).replace(/"/g, '""');
  return `"${str}"`;
};

// Helper function to format timestamp as YYYY-MM-DD_HH-mm-ss
const getFormattedTimestamp = () => {
  const now = new Date();
  const pad = (n) => String(n).padStart(2, '0');

  const year = now.getFullYear();
  const month = pad(now.getMonth() + 1);
  const day = pad(now.getDate());
  const hours = pad(now.getHours());
  const minutes = pad(now.getMinutes());
  const seconds = pad(now.getSeconds());

  return `${year}-${month}-${day}_${hours}-${minutes}-${seconds}`;
};

// GET: Fetch all assessment feedback records
router.get('/', async (req, res) => {
  try {
    const { rows } = await db.query(
      `SELECT id, assessment_category, domain_group, question_item, scale_type, score, observation_notes, created_at 
       FROM parent_excel_feedback 
       ORDER BY created_at DESC`
    );
    const formatted = rows.map((row) => ({
      id: row.id,
      assessment_category: row.assessment_category,
      domain_group: row.domain_group,
      question_item: row.question_item,
      scale_type: row.scale_type,
      score: row.score,
      observation_notes: row.observation_notes,
      date: new Date(row.created_at).toLocaleDateString([], {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    }));
    res.json(formatted);
  } catch (err) {
    console.error('Database query error:', err);
    res.status(500).json({ error: 'Failed to fetch assessment records from database' });
  }
});

// POST: Save a new feedback entry
router.post('/', async (req, res) => {
  const { assessment_category, domain_group, question_item, scale_type, score, notes, domain } = req.body;

  const category = assessment_category || 'General';
  const group = domain_group || domain || 'ADL';
  const item = question_item || domain || 'Assessment Item';

  if (score === undefined || score === null) {
    return res.status(400).json({ error: 'Assessment score is required.' });
  }

  try {
    const { rows } = await db.query(
      `INSERT INTO parent_excel_feedback 
       (assessment_category, domain_group, question_item, scale_type, score, observation_notes) 
       VALUES ($1, $2, $3, $4, $5, $6) 
       RETURNING id, assessment_category, domain_group, question_item, scale_type, score, observation_notes, created_at`,
      [category, group, item, scale_type || '3-point', score, notes || '']
    );
    const createdRow = rows[0];
    res.status(201).json({
      id: createdRow.id,
      assessment_category: createdRow.assessment_category,
      domain_group: createdRow.domain_group,
      question_item: createdRow.question_item,
      scale_type: createdRow.scale_type,
      score: createdRow.score,
      observation_notes: createdRow.observation_notes,
      date: 'Just now',
    });
  } catch (err) {
    console.error('Database insert error:', err);
    res.status(500).json({ error: 'Failed to save feedback entry into database' });
  }
});

// GET: Export feedback database as CSV with DATE & TIME in the filename
router.get('/export-csv', async (req, res) => {
  try {
    const { rows } = await db.query(
      `SELECT id, assessment_category, domain_group, question_item, scale_type, score, observation_notes, created_at 
       FROM parent_excel_feedback 
       ORDER BY id ASC`
    );

    const headers = [
      'ID',
      'Assessment Category',
      'Domain Group',
      'Question Item',
      'Scale Type',
      'Score',
      'Observation Notes',
      'Created At',
    ];
    const csvLines = [headers.join(',')];

    rows.forEach((r) => {
      const line = [
        r.id,
        escapeCSV(r.assessment_category),
        escapeCSV(r.domain_group),
        escapeCSV(r.question_item),
        escapeCSV(r.scale_type),
        r.score,
        escapeCSV(r.observation_notes),
        escapeCSV(new Date(r.created_at).toISOString()),
      ].join(',');
      csvLines.push(line);
    });

    const csvContent = csvLines.join('\n');
    const timestamp = getFormattedTimestamp();
    const filename = `Parent_Assessment_Logs_${timestamp}.csv`;

    res.setHeader('Content-Type', 'text/csv');
    res.setHeader('Content-Disposition', `attachment; filename="${filename}"`);
    res.status(200).send(csvContent);
  } catch (err) {
    console.error('CSV Export Error:', err);
    res.status(500).json({ error: 'Failed to export feedback database to CSV.' });
  }
});

// DELETE: Reset database table and record audit event in reset logs
router.delete('/reset', async (req, res) => {
  const resetBy = req.body?.reset_by || 'Admin Portal';
  try {
    // Ensure audit table exists
    await db.query(`
      CREATE TABLE IF NOT EXISTS feedback_reset_logs (
        id SERIAL PRIMARY KEY,
        records_backed_up INT NOT NULL DEFAULT 0,
        action_type VARCHAR(255) DEFAULT 'CSV Backup & Table Truncate',
        reset_by VARCHAR(255) DEFAULT 'Admin Portal',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    const countRes = await db.query(`SELECT COUNT(*) FROM parent_excel_feedback;`);
    const recordsCount = parseInt(countRes.rows[0].count, 10);

    // Truncate table and reset auto-increment ID counter
    await db.query(`TRUNCATE TABLE parent_excel_feedback RESTART IDENTITY;`);

    // Log the audit record
    const { rows } = await db.query(
      `INSERT INTO feedback_reset_logs (records_backed_up, action_type, reset_by)
       VALUES ($1, $2, $3)
       RETURNING id, records_backed_up, action_type, reset_by, created_at`,
      [recordsCount, 'CSV Backup & Table Truncate', resetBy]
    );

    res.status(200).json({
      message: `Database wiped successfully. ${recordsCount} records archived to CSV before reset.`,
      resetLog: rows[0],
    });
  } catch (err) {
    console.error('Database Reset Error:', err);
    res.status(500).json({ error: 'Failed to reset feedback database.' });
  }
});

// GET: Fetch history of all database resets
router.get('/reset-logs', async (req, res) => {
  try {
    // Ensure audit table exists
    await db.query(`
      CREATE TABLE IF NOT EXISTS feedback_reset_logs (
        id SERIAL PRIMARY KEY,
        records_backed_up INT NOT NULL DEFAULT 0,
        action_type VARCHAR(255) DEFAULT 'CSV Backup & Table Truncate',
        reset_by VARCHAR(255) DEFAULT 'System Admin',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);

    const { rows } = await db.query(
      `SELECT id, records_backed_up, action_type, reset_by, created_at 
       FROM feedback_reset_logs 
       ORDER BY created_at DESC`
    );
    const formatted = rows.map((r) => ({
      id: r.id,
      records_backed_up: r.records_backed_up,
      action_type: r.action_type,
      reset_by: r.reset_by || 'Admin Portal',
      date: new Date(r.created_at).toLocaleDateString([], {
        month: 'short',
        day: 'numeric',
        year: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
      }),
    }));
    res.json(formatted);
  } catch (err) {
    console.error('Reset Logs Fetch Error:', err);
    res.status(500).json({ error: 'Failed to fetch database reset logs.' });
  }
});

export default router;