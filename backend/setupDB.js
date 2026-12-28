import dotenv from 'dotenv';
import path from 'path';
import { fileURLToPath } from 'url';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);

// 1. MUST load environment variables BEFORE importing pool
dotenv.config({ path: path.join(__dirname, '.env') });

// 2. Dynamic import of database pool AFTER dotenv configuration
const { default: pool } = await import('./config/db.js');

const setupDatabase = async () => {
  try {
    console.log("Connecting to Aiven Database...");
    
    // 1. Setup Users Table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS users (
        id SERIAL PRIMARY KEY,
        full_name VARCHAR(255) NOT NULL,
        email VARCHAR(255) NOT NULL,
        password VARCHAR(255) NOT NULL,
        role VARCHAR(50) NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
        UNIQUE (email, role)
      );
    `);
    await pool.query(`ALTER TABLE users ADD COLUMN IF NOT EXISTS password VARCHAR(255);`);
    await pool.query(`ALTER TABLE users DROP COLUMN IF EXISTS password_hash;`);
    console.log("✅ Verified 'users' table is ready.");

    // 2. Setup Experts Table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS experts (
        id SERIAL PRIMARY KEY,
        full_name VARCHAR(255) NOT NULL,
        specialty VARCHAR(255) NOT NULL,
        is_active BOOLEAN DEFAULT TRUE
      );
    `);
    console.log("✅ Verified 'experts' table is ready.");

    // 3. Setup Counseling Sessions Table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS counseling_sessions (
        id SERIAL PRIMARY KEY,
        parent_id INT REFERENCES users(id),
        parent_name VARCHAR(255) NOT NULL,
        child_name VARCHAR(255) NOT NULL,
        category VARCHAR(255) NOT NULL,
        expert_id INT REFERENCES experts(id),
        preferred_datetime TIMESTAMP NOT NULL,
        reason TEXT,
        mentor_notes TEXT,
        status VARCHAR(50) DEFAULT 'Pending',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log("✅ Verified 'counseling_sessions' table is ready.");
    
    // 4. Setup ABC Behavioral Logs Table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS abc_logs (
        id SERIAL PRIMARY KEY,
        parent_id INT REFERENCES users(id),
        antecedent TEXT NOT NULL,
        behavior TEXT NOT NULL,
        consequence TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log("✅ Verified 'abc_logs' table is ready.");
    
    // 5. Setup Child Passports Table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS child_passports (
        id SERIAL PRIMARY KEY,
        parent_id INT REFERENCES users(id) UNIQUE,
        child_name VARCHAR(255) NOT NULL,
        udid VARCHAR(100),
        age INT,
        emergency_contacts JSONB DEFAULT '[]',
        triggers JSONB DEFAULT '[]',
        strategies TEXT,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    await pool.query(`
      ALTER TABLE child_passports 
      ADD COLUMN IF NOT EXISTS blood_group VARCHAR(10),
      ADD COLUMN IF NOT EXISTS allergies TEXT,
      ADD COLUMN IF NOT EXISTS communication_style VARCHAR(100),
      ADD COLUMN IF NOT EXISTS comfort_items TEXT,
      ADD COLUMN IF NOT EXISTS low_demand_mode BOOLEAN DEFAULT FALSE;
    `);
    console.log("✅ Verified 'child_passports' table is ready with extended columns.");

    // 6. Setup Voice Logs Table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS voice_logs (
        id SERIAL PRIMARY KEY,
        parent_id INT REFERENCES users(id),
        transcript TEXT NOT NULL,
        category VARCHAR(100) DEFAULT 'General Note',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log("✅ Verified 'voice_logs' table is ready.");
  
    // 7. Setup IEP Routines Table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS iep_routines (
        id SERIAL PRIMARY KEY,
        user_id INT REFERENCES users(id) UNIQUE,
        routine_data JSONB NOT NULL,
        updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log("✅ Verified 'iep_routines' table is ready.");

    // 8. Setup Caretaker Broadcasts Table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS caretaker_broadcasts (
        id SERIAL PRIMARY KEY,
        caretaker_id INT REFERENCES users(id),
        message TEXT NOT NULL,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log("✅ Verified 'caretaker_broadcasts' table is ready.");

    // 9. Setup Parent Assessment Feedback Table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS parent_excel_feedback (
        id SERIAL PRIMARY KEY,
        assessment_category VARCHAR(255) NOT NULL,
        domain_group VARCHAR(255) NOT NULL,
        question_item VARCHAR(500) NOT NULL,
        scale_type VARCHAR(50) NOT NULL,
        score INT NOT NULL,
        observation_notes TEXT,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log("✅ Verified 'parent_excel_feedback' table is ready.");

    // 10. Setup Reset Audit Logs Table
    await pool.query(`
      CREATE TABLE IF NOT EXISTS feedback_reset_logs (
        id SERIAL PRIMARY KEY,
        records_backed_up INT NOT NULL,
        action_type VARCHAR(100) DEFAULT 'CSV Export & Database Wipe',
        reset_by VARCHAR(255) DEFAULT 'Admin Portal',
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log("✅ Verified 'feedback_reset_logs' table is ready.");

    // 11. Setup Parent Forum Tables
    await pool.query(`
      CREATE TABLE IF NOT EXISTS forum_posts (
        id SERIAL PRIMARY KEY,
        tag VARCHAR(100) NOT NULL,
        question TEXT NOT NULL,
        likes INT DEFAULT 0,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    await pool.query(`
      CREATE TABLE IF NOT EXISTS forum_replies (
        id SERIAL PRIMARY KEY,
        post_id INT REFERENCES forum_posts(id) ON DELETE CASCADE,
        reply_text TEXT NOT NULL,
        is_official BOOLEAN DEFAULT FALSE,
        created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
      );
    `);
    console.log("✅ Verified 'forum_posts' & 'forum_replies' tables are ready.");

    // 11. Seed Dummy Experts (Only if empty)
    const expCheck = await pool.query("SELECT COUNT(*) FROM experts");
    if (parseInt(expCheck.rows[0].count) === 0) {
      await pool.query(`
        INSERT INTO experts (full_name, specialty) VALUES 
        ('Dr. Anjali Desai', 'Behavioral Therapist'),
        ('Dr. Rohan Mehta', 'Speech Pathologist'),
        ('Dr. Priya Sharma', 'Occupational Therapist');
      `);
      console.log("✅ Seeded initial experts into database.");
    }
  
    // 12. Add Notification Preferences to Users Table
    await pool.query(`
      ALTER TABLE users 
      ADD COLUMN IF NOT EXISTS email_alerts BOOLEAN DEFAULT TRUE,
      ADD COLUMN IF NOT EXISTS wearable_vibe BOOLEAN DEFAULT TRUE,
      ADD COLUMN IF NOT EXISTS daily_summary BOOLEAN DEFAULT FALSE;
    `);
    console.log("✅ Verified user notification columns exist.");

  } catch (error) {
    console.error("❌ Error setting up tables:", error);
  } finally {
    pool.end(); 
  }
};


// Execute the safe setup
setupDatabase();
