import express from 'express';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import Database from 'better-sqlite3';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
app.use(express.json());
app.use(express.static(__dirname));

// ── Database setup ────────────────────────────────────────────────────────────

const db = new Database(join(__dirname, 'comments.db'));

db.exec(`
  CREATE TABLE IF NOT EXISTS comments (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    source_id   TEXT    UNIQUE,
    movie       TEXT,
    post_decoded TEXT   NOT NULL,
    created_at  TEXT    NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS sync_log (
    id          INTEGER PRIMARY KEY AUTOINCREMENT,
    synced_at   TEXT    NOT NULL DEFAULT (datetime('now')),
    fetched     INTEGER NOT NULL DEFAULT 0,
    inserted    INTEGER NOT NULL DEFAULT 0
  );
`);

const EXTERNAL_API = 'https://e05ec91e-b1e7-450f-8d03-764316aa2849.gateway.boltic.app/record';

// ── Helpers ───────────────────────────────────────────────────────────────────

const stmtUpsert = db.prepare(`
  INSERT INTO comments (source_id, movie, post_decoded, created_at)
  VALUES (@source_id, @movie, @post_decoded, @created_at)
  ON CONFLICT(source_id) DO UPDATE SET
    post_decoded = excluded.post_decoded,
    movie        = excluded.movie
`);

const stmtInsertAnon = db.prepare(`
  INSERT INTO comments (movie, post_decoded) VALUES (@movie, @post_decoded)
`);

const stmtLogSync = db.prepare(`
  INSERT INTO sync_log (fetched, inserted) VALUES (@fetched, @inserted)
`);

// ── Routes ────────────────────────────────────────────────────────────────────

// GET /api/comments
// Fetches from external API, upserts into DB, returns all stored comments.
// Optional query param: ?movie=matrix  to filter by movie.
app.get('/api/comments', async (req, res) => {
  try {
    const response = await fetch(EXTERNAL_API);
    if (!response.ok) throw new Error(`External API returned ${response.status}`);

    const raw = await response.json();
    const records = Array.isArray(raw) ? raw : (raw.records ?? raw.data ?? raw.items ?? []);

    let inserted = 0;
    const upsertAll = db.transaction((items) => {
      for (const item of items) {
        const row = {
          source_id:    String(item.id ?? item._id ?? ''),
          movie:        item.movie ?? item.film ?? null,
          post_decoded: item.post_decoded ?? item.text ?? item.body ?? JSON.stringify(item),
          created_at:   item.created_at ?? item.createdAt ?? new Date().toISOString(),
        };
        if (row.source_id) {
          const info = stmtUpsert.run(row);
          if (info.changes) inserted++;
        }
      }
    });
    upsertAll(records);

    stmtLogSync.run({ fetched: records.length, inserted });

    const movie = req.query.movie ?? null;
    const comments = movie
      ? db.prepare('SELECT * FROM comments WHERE movie = ? ORDER BY created_at DESC').all(movie)
      : db.prepare('SELECT * FROM comments ORDER BY created_at DESC').all();

    res.json({ ok: true, fetched: records.length, inserted, comments });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

// POST /api/comments
// Saves a comment locally and forwards it to the external API.
// Body: { post_decoded: string, movie?: string }
app.post('/api/comments', async (req, res) => {
  const { post_decoded, movie = null } = req.body ?? {};
  if (!post_decoded?.trim()) {
    return res.status(400).json({ ok: false, error: 'post_decoded is required' });
  }

  const info = stmtInsertAnon.run({ movie, post_decoded: post_decoded.trim() });

  try {
    await fetch(EXTERNAL_API, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ post_decoded, movie }),
    });
  } catch (_) { /* forward best-effort */ }

  res.status(201).json({ ok: true, id: info.lastInsertRowid });
});

// GET /api/sync-log
// Returns the history of sync runs.
app.get('/api/sync-log', (_req, res) => {
  const rows = db.prepare('SELECT * FROM sync_log ORDER BY synced_at DESC LIMIT 50').all();
  res.json({ ok: true, log: rows });
});

// ── Start ─────────────────────────────────────────────────────────────────────

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => {
  console.log(`Movie site running on http://localhost:${PORT}`);
});
