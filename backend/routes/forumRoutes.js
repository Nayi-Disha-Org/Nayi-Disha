import express from 'express';
import db from '../config/db.js';

const router = express.Router();

router.get('/', async (req, res) => {
  try {
    const { rows: posts } = await db.query(`SELECT id, tag, question, likes, created_at FROM forum_posts ORDER BY created_at DESC`);
    const { rows: replies } = await db.query(`SELECT id, post_id, reply_text, is_official, created_at FROM forum_replies ORDER BY created_at ASC`);

    const formattedPosts = posts.map(post => ({
      id: post.id,
      tag: post.tag,
      question: post.question,
      author: 'Anonymous Caregiver',
      time: new Date(post.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      likes: post.likes || 0,
      replies: replies
        .filter(reply => reply.post_id === post.id)
        .map(reply => ({
          id: reply.id,
          text: reply.reply_text,
          author: reply.is_official ? 'Sama Foundation Mentor' : 'Anonymous Parent',
          time: new Date(reply.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
          isOfficial: reply.is_official
        }))
    }));

    res.json(formattedPosts);
  } catch (err) {
    res.status(500).json({ error: 'Server error fetching posts' });
  }
});

router.post('/', async (req, res) => {
  const { tag, question } = req.body;
  if (!question) return res.status(400).json({ error: 'Question required' });

  try {
    const { rows } = await db.query(
      `INSERT INTO forum_posts (tag, question, likes) VALUES ($1, $2, 0) RETURNING id, tag, question, likes, created_at`,
      [tag || 'General Support', question]
    );
    res.status(201).json({ ...rows[0], author: 'Anonymous Caregiver', time: 'Just now', replies: [] });
  } catch (err) {
    res.status(500).json({ error: 'Server error saving post' });
  }
});

router.put('/:id/like', async (req, res) => {
  try {
    const { rows } = await db.query(`UPDATE forum_posts SET likes = likes + 1 WHERE id = $1 RETURNING likes`, [req.params.id]);
    res.json({ likes: rows[0].likes });
  } catch (err) {
    res.status(500).json({ error: 'Server error updating likes' });
  }
});

router.post('/:id/reply', async (req, res) => {
  const { text } = req.body;
  if (!text) return res.status(400).json({ error: 'Reply text required' });

  try {
    const { rows } = await db.query(
      `INSERT INTO forum_replies (post_id, reply_text, is_official) VALUES ($1, $2, $3) RETURNING id, reply_text, is_official`,
      [req.params.id, text, false]
    );
    res.status(201).json({ id: rows[0].id, text: rows[0].reply_text, author: 'Anonymous Parent', time: 'Just now', isOfficial: false });
  } catch (err) {
    res.status(500).json({ error: 'Server error saving reply' });
  }
});

export default router;