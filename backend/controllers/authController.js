import bcrypt from "bcryptjs";
import jwt from "jsonwebtoken";
import pool from "../config/db.js";

const JWT_SECRET = process.env.JWT_SECRET || "nayidisha_fallback_secret";

export const register = async (req, res) => {
  const { name, full_name, email, password, role } = req.body;
  const userRole = role || "parent";
  const fullName = name || full_name || (email ? email.split("@")[0] : "");

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  try {
    const existingUser = await pool.query(
      "SELECT id FROM users WHERE email = $1 AND role = $2",
      [email, userRole]
    );

    if (existingUser.rows.length > 0) {
      return res
        .status(400)
        .json({ message: `Account already exists as ${userRole}` });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    const newUser = await pool.query(
      `INSERT INTO users (full_name, email, password, role)
       VALUES ($1, $2, $3, $4)
       RETURNING id, full_name, email, role`,
      [fullName, email, hashedPassword, userRole]
    );

    res.status(201).json({
      message: "Account created successfully!",
      user: newUser.rows[0],
    });
  } catch (error) {
    console.error("Registration Error:", error);
    res.status(500).json({ message: "Server error. Please try again later." });
  }
};

export const login = async (req, res) => {
  const { email, password, role } = req.body;
  const userRole = role || "parent";

  if (!email || !password) {
    return res.status(400).json({ message: "Email and password are required" });
  }

  try {
    const result = await pool.query(
      "SELECT * FROM users WHERE email = $1 AND role = $2",
      [email, userRole]
    );

    if (result.rows.length === 0) {
      return res
        .status(400)
        .json({ message: "Invalid email or role credentials" });
    }

    const user = result.rows[0];
    const userPasswordHash = user.password || user.password_hash;

    if (!userPasswordHash) {
      return res
        .status(400)
        .json({ message: "Invalid credentials or missing password record" });
    }

    const isMatch = await bcrypt.compare(password, userPasswordHash);

    if (!isMatch) {
      return res.status(400).json({ message: "Invalid credentials" });
    }

    const token = jwt.sign(
      { id: user.id, email: user.email, role: user.role },
      JWT_SECRET,
      { expiresIn: "7d" }
    );

    res.status(200).json({
      message: "Login successful",
      token,
      user: {
        id: user.id,
        full_name: user.full_name,
        email: user.email,
        role: user.role,
      },
    });
  } catch (error) {
    console.error("Login Error:", error);
    res.status(500).json({ message: "Server error. Please try again later." });
  }
};

export const getProfile = async (req, res) => {
  const { id } = req.params;
  try {
    const result = await pool.query(
      "SELECT full_name, email, email_alerts, wearable_vibe, daily_summary FROM users WHERE id = $1",
      [id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json(result.rows[0]);
  } catch (error) {
    console.error("Get Profile Error:", error);
    res.status(500).json({ message: "Error fetching profile" });
  }
};

export const updateProfile = async (req, res) => {
  const { id } = req.params;
  const { full_name, email, email_alerts, wearable_vibe, daily_summary } =
    req.body;
  try {
    const result = await pool.query(
      `UPDATE users
       SET full_name = $1, email = $2, email_alerts = $3, wearable_vibe = $4, daily_summary = $5
       WHERE id = $6
       RETURNING full_name, email, email_alerts, wearable_vibe, daily_summary, role`,
      [full_name, email, email_alerts, wearable_vibe, daily_summary, id]
    );
    if (result.rows.length === 0) {
      return res.status(404).json({ message: "User not found" });
    }
    res.status(200).json(result.rows[0]);
  } catch (error) {
    console.error("Update Profile Error:", error);
    res.status(500).json({ message: "Error updating profile" });
  }
};
