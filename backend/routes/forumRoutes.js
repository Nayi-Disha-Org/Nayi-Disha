import express from "express";
import db from "../config/db.js";

const router = express.Router();

const formatTime = (dateVal) =>
  new Date(dateVal).toLocaleTimeString([], {
    hour: "2-digit",
    minute: "2-digit",
  });

router.get("/", async (req, res) => {
  try {
    const { rows: posts } = await db.query(
      `SELECT id, tag, question, likes, created_at FROM forum_posts ORDER BY created_at DESC`
    );
    const { rows: replies } = await db.query(
      `SELECT id, post_id, reply_text, is_official, created_at FROM forum_replies ORDER BY created_at ASC`
    );

    const formattedPosts = posts.map((post) => ({
      id: post.id,
      tag: post.tag,
      question: post.question,
      author: "Anonymous Caregiver",
      time: formatTime(post.created_at),
      likes: post.likes || 0,
      replies: replies
        .filter((reply) => reply.post_id === post.id)
        .map((reply) => ({
          id: reply.id,
          text: reply.reply_text,
          author: reply.is_official
            ? "Sama Foundation Mentor"
            : "Anonymous Parent",
          time: formatTime(reply.created_at),
          isOfficial: reply.is_official,
        })),
    }));

    res.json(formattedPosts);
  } catch (err) {
    console.error("Error fetching forum posts:", err);
    res.status(500).json({ error: "Server error fetching posts" });
  }
});

router.post("/", async (req, res) => {
  const { tag, question } = req.body;
  if (!question || !question.trim()) {
    return res.status(400).json({ error: "Question required" });
  }

  try {
    const { rows } = await db.query(
      `INSERT INTO forum_posts (tag, question, likes) VALUES ($1, $2, 0) RETURNING id, tag, question, likes, created_at`,
      [tag || "General Support", question.trim()]
    );
    res.status(201).json({
      id: rows[0].id,
      tag: rows[0].tag,
      question: rows[0].question,
      likes: rows[0].likes || 0,
      author: "Anonymous Caregiver",
      time: formatTime(rows[0].created_at),
      replies: [],
    });
  } catch (err) {
    console.error("Error saving forum post:", err);
    res.status(500).json({ error: "Server error saving post" });
  }
});

router.put("/:id/like", async (req, res) => {
  try {
    const { rows } = await db.query(
      `UPDATE forum_posts SET likes = likes + 1 WHERE id = $1 RETURNING likes`,
      [req.params.id]
    );
    if (rows.length === 0) {
      return res.status(404).json({ error: "Post not found" });
    }
    res.json({ likes: rows[0].likes });
  } catch (err) {
    console.error("Error updating likes:", err);
    res.status(500).json({ error: "Server error updating likes" });
  }
});

router.post("/:id/reply", async (req, res) => {
  const { text } = req.body;
  if (!text || !text.trim()) {
    return res.status(400).json({ error: "Reply text required" });
  }

  try {
    const { rows } = await db.query(
      `INSERT INTO forum_replies (post_id, reply_text, is_official) VALUES ($1, $2, $3) RETURNING id, reply_text, is_official, created_at`,
      [req.params.id, text.trim(), false]
    );
    res.status(201).json({
      id: rows[0].id,
      text: rows[0].reply_text,
      author: "Anonymous Parent",
      time: formatTime(rows[0].created_at),
      isOfficial: rows[0].is_official,
    });
  } catch (err) {
    console.error("Error saving forum reply:", err);
    res.status(500).json({ error: "Server error saving reply" });
  }
});

export default router;
