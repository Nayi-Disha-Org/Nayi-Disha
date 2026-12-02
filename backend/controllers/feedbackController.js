import pool from '../config/db.js';

// ==========================================
// 1. CHILD PASSPORT CONTROLLER
// ==========================================

// GET /api/passport
export const getChildPassport = async (req, res) => {
  try {
    const parentId = req.user.id; // Assuming user ID attached via auth middleware

    const result = await pool.query(
      `SELECT * FROM child_passports WHERE parent_id = $1`,
      [parentId]
    );

    if (result.rows.length === 0) {
      return res.status(404).json({ success: false, message: 'Child passport not found.' });
    }

    return res.status(200).json({ success: true, data: result.rows[0] });
  } catch (error) {
    console.error('Error fetching child passport:', error);
    return res.status(500).json({ success: false, message: 'Internal server error.' });
  }
};

// POST or PUT /api/passport (UPSERT Pattern)
export const upsertChildPassport = async (req, res) => {
  try {
    const parentId = req.user.id;
    const {
      child_name,
      udid,
      age,
      emergency_contacts,
      triggers,
      strategies,
      blood_group,
      allergies,
      communication_style,
      comfort_items,
      low_demand_mode
    } = req.body;

    // Basic Validation
    if (!child_name) {
      return res.status(400).json({ success: false, message: 'Child name is required.' });
    }

    const query = `
      INSERT INTO child_passports (
        parent_id, child_name, udid, age, emergency_contacts, triggers,
        strategies, blood_group, allergies, communication_style, comfort_items, low_demand_mode, updated_at
      ) VALUES ($1, $2, $3, $4, $5, $6, $7, $8, $9, $10, $11, $12, NOW())
      ON CONFLICT (parent_id) 
      DO UPDATE SET
        child_name = EXCLUDED.child_name,
        udid = EXCLUDED.udid,
        age = EXCLUDED.age,
        emergency_contacts = EXCLUDED.emergency_contacts,
        triggers = EXCLUDED.triggers,
        strategies = EXCLUDED.strategies,
        blood_group = EXCLUDED.blood_group,
        allergies = EXCLUDED.allergies,
        communication_style = EXCLUDED.communication_style,
        comfort_items = EXCLUDED.comfort_items,
        low_demand_mode = EXCLUDED.low_demand_mode,
        updated_at = NOW()
      RETURNING *;
    `;

    const values = [
      parentId,
      child_name,
      udid || null,
      age || null,
      JSON.stringify(emergency_contacts || []),
      JSON.stringify(triggers || []),
      strategies || null,
      blood_group || null,
      allergies || null,
      communication_style || null,
      comfort_items || null,
      low_demand_mode ?? false
    ];

    const result = await pool.query(query, values);

    return res.status(200).json({
      success: true,
      message: 'Passport saved successfully.',
      data: result.rows[0]
    });
  } catch (error) {
    console.error('Error saving child passport:', error);
    return res.status(500).json({ success: false, message: 'Internal server error.' });
  }
};

// ==========================================
// 2. ABC LOGS CONTROLLER
// ==========================================

// POST /api/abc-logs
export const createAbcLog = async (req, res) => {
  try {
    const parentId = req.user.id;
    const { antecedent, behavior, consequence } = req.body;

    if (!antecedent || !behavior || !consequence) {
      return res.status(400).json({
        success: false,
        message: 'Antecedent, behavior, and consequence are all required.'
      });
    }

    const result = await pool.query(
      `INSERT INTO abc_logs (parent_id, antecedent, behavior, consequence)
       VALUES ($1, $2, $3, $4)
       RETURNING *`,
      [parentId, antecedent, behavior, consequence]
    );

    return res.status(201).json({ success: true, data: result.rows[0] });
  } catch (error) {
    console.error('Error creating ABC log:', error);
    return res.status(500).json({ success: false, message: 'Internal server error.' });
  }
};

// GET /api/abc-logs
export const getAbcLogs = async (req, res) => {
  try {
    const parentId = req.user.id;

    const result = await pool.query(
      `SELECT * FROM abc_logs WHERE parent_id = $1 ORDER BY created_at DESC`,
      [parentId]
    );

    return res.status(200).json({ success: true, data: result.rows });
  } catch (error) {
    console.error('Error fetching ABC logs:', error);
    return res.status(500).json({ success: false, message: 'Internal server error.' });
  }
};

// ==========================================
// 3. IEP ROUTINES CONTROLLER
// ==========================================

// POST /api/iep-routines (UPSERT Pattern for JSONB state)
export const saveIepRoutine = async (req, res) => {
  try {
    const userId = req.user.id;
    const { routine_data } = req.body;

    if (!routine_data) {
      return res.status(400).json({ success: false, message: 'Routine data is required.' });
    }

    const query = `
      INSERT INTO iep_routines (user_id, routine_data, updated_at)
      VALUES ($1, $2, NOW())
      ON CONFLICT (user_id)
      DO UPDATE SET routine_data = EXCLUDED.routine_data, updated_at = NOW()
      RETURNING *;
    `;

    const result = await pool.query(query, [userId, JSON.stringify(routine_data)]);

    return res.status(200).json({ success: true, data: result.rows[0] });
  } catch (error) {
    console.error('Error saving IEP routine:', error);
    return res.status(500).json({ success: false, message: 'Internal server error.' });
  }
};