import express from 'express';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { readFileSync } from 'fs';
import Database from 'better-sqlite3';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
app.use(express.json());
app.use(express.static(__dirname));

const JWT_SECRET = process.env.JWT_SECRET || 'cinearchive-dev-secret';
const EXTERNAL_API = 'https://e05ec91e-b1e7-450f-8d03-764316aa2849.gateway.boltic.app/record';

// ── Database ──────────────────────────────────────────────────────────────────

const db = new Database(join(__dirname, 'comments.db'));

db.exec(`
  CREATE TABLE IF NOT EXISTS users (
    id            INTEGER PRIMARY KEY AUTOINCREMENT,
    name          TEXT    NOT NULL,
    email         TEXT    NOT NULL UNIQUE,
    password_hash TEXT    NOT NULL,
    created_at    TEXT    NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS comments (
    id           INTEGER PRIMARY KEY AUTOINCREMENT,
    source_id    TEXT    UNIQUE,
    movie        TEXT,
    post_decoded TEXT    NOT NULL,
    user_id      INTEGER REFERENCES users(id) ON DELETE SET NULL,
    created_at   TEXT    NOT NULL DEFAULT (datetime('now'))
  );

  CREATE TABLE IF NOT EXISTS saved_films (
    id       INTEGER PRIMARY KEY AUTOINCREMENT,
    user_id  INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    href     TEXT    NOT NULL,
    title    TEXT,
    year     TEXT,
    poster   TEXT,
    saved_at TEXT    NOT NULL DEFAULT (datetime('now')),
    UNIQUE(user_id, href)
  );

  CREATE TABLE IF NOT EXISTS user_settings (
    user_id          INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    compact          INTEGER NOT NULL DEFAULT 0,
    ratings          INTEGER NOT NULL DEFAULT 1,
    vibes            INTEGER NOT NULL DEFAULT 1,
    director         INTEGER NOT NULL DEFAULT 1,
    sort             TEXT    NOT NULL DEFAULT 'alpha',
    notif_new        INTEGER NOT NULL DEFAULT 0,
    notif_digest     INTEGER NOT NULL DEFAULT 0,
    notif_community  INTEGER NOT NULL DEFAULT 0,
    public_profile   INTEGER NOT NULL DEFAULT 0,
    analytics        INTEGER NOT NULL DEFAULT 1,
    theme            TEXT    NOT NULL DEFAULT 'dark'
  );

  CREATE TABLE IF NOT EXISTS sync_log (
    id         INTEGER PRIMARY KEY AUTOINCREMENT,
    synced_at  TEXT    NOT NULL DEFAULT (datetime('now')),
    fetched    INTEGER NOT NULL DEFAULT 0,
    inserted   INTEGER NOT NULL DEFAULT 0
  );
`);

// ── Auth middleware ───────────────────────────────────────────────────────────

function requireAuth(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (!token) return res.status(401).json({ ok: false, error: 'Unauthorized' });
  try { req.user = jwt.verify(token, JWT_SECRET); next(); }
  catch { res.status(401).json({ ok: false, error: 'Invalid or expired token' }); }
}

function optionalAuth(req, res, next) {
  const token = req.headers.authorization?.split(' ')[1];
  if (token) { try { req.user = jwt.verify(token, JWT_SECRET); } catch {} }
  next();
}

// ── Auth ──────────────────────────────────────────────────────────────────────

app.post('/api/auth/register', async (req, res) => {
  const { name, email, password } = req.body ?? {};
  if (!name?.trim() || !email?.trim() || !password)
    return res.status(400).json({ ok: false, error: 'name, email and password required' });
  if (password.length < 6)
    return res.status(400).json({ ok: false, error: 'Password must be at least 6 characters' });
  if (db.prepare('SELECT id FROM users WHERE email = ?').get(email.trim()))
    return res.status(409).json({ ok: false, error: 'Email already registered' });

  const hash = await bcrypt.hash(password, 10);
  const { lastInsertRowid: id } = db.prepare(
    'INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)'
  ).run(name.trim(), email.trim(), hash);
  db.prepare('INSERT INTO user_settings (user_id) VALUES (?)').run(id);

  const user = { id, name: name.trim(), email: email.trim() };
  res.status(201).json({ ok: true, token: jwt.sign(user, JWT_SECRET, { expiresIn: '30d' }), user });
});

app.post('/api/auth/login', async (req, res) => {
  const { email, password } = req.body ?? {};
  if (!email || !password)
    return res.status(400).json({ ok: false, error: 'email and password required' });

  const row = db.prepare('SELECT * FROM users WHERE email = ?').get(email.trim());
  if (!row || !(await bcrypt.compare(password, row.password_hash)))
    return res.status(401).json({ ok: false, error: 'Invalid email or password' });

  const user = { id: row.id, name: row.name, email: row.email };
  res.json({ ok: true, token: jwt.sign(user, JWT_SECRET, { expiresIn: '30d' }), user });
});

app.get('/api/auth/me', requireAuth, (req, res) => {
  const user = db.prepare('SELECT id, name, email, created_at FROM users WHERE id = ?').get(req.user.id);
  if (!user) return res.status(404).json({ ok: false, error: 'User not found' });
  res.json({ ok: true, user });
});

app.put('/api/auth/profile', requireAuth, async (req, res) => {
  const { name, email, password } = req.body ?? {};
  const row = db.prepare('SELECT * FROM users WHERE id = ?').get(req.user.id);
  if (!row) return res.status(404).json({ ok: false, error: 'User not found' });

  const newName  = name?.trim()  || row.name;
  const newEmail = email?.trim() || row.email;
  if (newEmail !== row.email &&
      db.prepare('SELECT id FROM users WHERE email = ? AND id != ?').get(newEmail, row.id))
    return res.status(409).json({ ok: false, error: 'Email already in use' });

  const hash = (password?.length >= 6) ? await bcrypt.hash(password, 10) : row.password_hash;
  db.prepare('UPDATE users SET name = ?, email = ?, password_hash = ? WHERE id = ?')
    .run(newName, newEmail, hash, row.id);

  const user = { id: row.id, name: newName, email: newEmail };
  res.json({ ok: true, token: jwt.sign(user, JWT_SECRET, { expiresIn: '30d' }), user });
});

app.delete('/api/auth/account', requireAuth, (req, res) => {
  db.prepare('DELETE FROM users WHERE id = ?').run(req.user.id);
  res.json({ ok: true });
});

// ── Comments ──────────────────────────────────────────────────────────────────

const stmtUpsert = db.prepare(`
  INSERT INTO comments (source_id, movie, post_decoded, created_at)
  VALUES (@source_id, @movie, @post_decoded, @created_at)
  ON CONFLICT(source_id) DO UPDATE SET
    post_decoded = excluded.post_decoded,
    movie        = excluded.movie
`);

app.get('/api/comments', async (req, res) => {
  try {
    const response = await fetch(EXTERNAL_API);
    if (!response.ok) throw new Error(`External API ${response.status}`);
    const raw = await response.json();
    const records = Array.isArray(raw) ? raw : (raw.records ?? raw.data ?? raw.items ?? []);

    let inserted = 0;
    db.transaction((items) => {
      for (const item of items) {
        const sid = String(item.id ?? item._id ?? '');
        if (!sid) continue;
        if (stmtUpsert.run({
          source_id:    sid,
          movie:        item.movie ?? item.film ?? null,
          post_decoded: item.post_decoded ?? item.text ?? JSON.stringify(item),
          created_at:   item.created_at ?? item.createdAt ?? new Date().toISOString(),
        }).changes) inserted++;
      }
    })(records);

    db.prepare('INSERT INTO sync_log (fetched, inserted) VALUES (?, ?)').run(records.length, inserted);

    const { movie } = req.query;
    const q = movie
      ? `SELECT c.*, u.name AS user_name FROM comments c LEFT JOIN users u ON c.user_id = u.id WHERE c.movie = ? ORDER BY c.created_at DESC`
      : `SELECT c.*, u.name AS user_name FROM comments c LEFT JOIN users u ON c.user_id = u.id ORDER BY c.created_at DESC`;
    res.json({ ok: true, fetched: records.length, inserted, comments: movie ? db.prepare(q).all(movie) : db.prepare(q).all() });
  } catch (err) {
    res.status(500).json({ ok: false, error: err.message });
  }
});

app.post('/api/comments', optionalAuth, async (req, res) => {
  const { post_decoded, movie = null } = req.body ?? {};
  if (!post_decoded?.trim())
    return res.status(400).json({ ok: false, error: 'post_decoded required' });

  const { lastInsertRowid: id } = db.prepare(
    'INSERT INTO comments (movie, post_decoded, user_id) VALUES (?, ?, ?)'
  ).run(movie, post_decoded.trim(), req.user?.id ?? null);

  fetch(EXTERNAL_API, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify({ post_decoded, movie }),
  }).catch(() => {});

  res.status(201).json({ ok: true, id });
});

app.delete('/api/comments/:id', requireAuth, (req, res) => {
  const result = db.prepare('DELETE FROM comments WHERE id = ? AND user_id = ?')
    .run(req.params.id, req.user.id);
  if (!result.changes) return res.status(404).json({ ok: false, error: 'Not found or not yours' });
  res.json({ ok: true });
});

// ── Saved films ───────────────────────────────────────────────────────────────

app.get('/api/saves', requireAuth, (req, res) => {
  res.json({ ok: true, saves: db.prepare('SELECT * FROM saved_films WHERE user_id = ? ORDER BY saved_at DESC').all(req.user.id) });
});

app.post('/api/saves', requireAuth, (req, res) => {
  const { href, title, year, poster } = req.body ?? {};
  if (!href) return res.status(400).json({ ok: false, error: 'href required' });
  db.prepare('INSERT OR IGNORE INTO saved_films (user_id, href, title, year, poster) VALUES (?, ?, ?, ?, ?)')
    .run(req.user.id, href, title ?? null, year ?? null, poster ?? null);
  res.status(201).json({ ok: true });
});

app.delete('/api/saves', requireAuth, (req, res) => {
  db.prepare('DELETE FROM saved_films WHERE user_id = ?').run(req.user.id);
  res.json({ ok: true });
});

app.delete('/api/saves/:href(*)', requireAuth, (req, res) => {
  db.prepare('DELETE FROM saved_films WHERE user_id = ? AND href = ?')
    .run(req.user.id, decodeURIComponent(req.params.href));
  res.json({ ok: true });
});

// ── Settings ──────────────────────────────────────────────────────────────────

function ensureSettings(userId) {
  if (!db.prepare('SELECT user_id FROM user_settings WHERE user_id = ?').get(userId))
    db.prepare('INSERT INTO user_settings (user_id) VALUES (?)').run(userId);
  return db.prepare('SELECT * FROM user_settings WHERE user_id = ?').get(userId);
}

function rowToSettings(r) {
  return {
    compact: !!r.compact, ratings: !!r.ratings, vibes: !!r.vibes,
    director: !!r.director, sort: r.sort,
    notifNew: !!r.notif_new, notifDigest: !!r.notif_digest, notifCommunity: !!r.notif_community,
    public: !!r.public_profile, analytics: !!r.analytics, theme: r.theme,
  };
}

app.get('/api/settings', requireAuth, (req, res) => {
  res.json({ ok: true, settings: rowToSettings(ensureSettings(req.user.id)) });
});

app.put('/api/settings', requireAuth, (req, res) => {
  const s = req.body ?? {};
  ensureSettings(req.user.id);
  db.prepare(`UPDATE user_settings SET
    compact=@compact, ratings=@ratings, vibes=@vibes, director=@director, sort=@sort,
    notif_new=@notif_new, notif_digest=@notif_digest, notif_community=@notif_community,
    public_profile=@public_profile, analytics=@analytics, theme=@theme
    WHERE user_id=@user_id`).run({
    user_id: req.user.id,
    compact:         s.compact          ? 1 : 0,
    ratings:         s.ratings          !== false ? 1 : 0,
    vibes:           s.vibes            !== false ? 1 : 0,
    director:        s.director         !== false ? 1 : 0,
    sort:            s.sort             ?? 'alpha',
    notif_new:       s.notifNew         ? 1 : 0,
    notif_digest:    s.notifDigest      ? 1 : 0,
    notif_community: s.notifCommunity   ? 1 : 0,
    public_profile:  s.public           ? 1 : 0,
    analytics:       s.analytics        !== false ? 1 : 0,
    theme:           s.theme            ?? 'dark',
  });
  res.json({ ok: true });
});

// ── Sync log ──────────────────────────────────────────────────────────────────

app.get('/api/sync-log', (_req, res) => {
  res.json({ ok: true, log: db.prepare('SELECT * FROM sync_log ORDER BY synced_at DESC LIMIT 50').all() });
});

// ── Movies API ────────────────────────────────────────────────────────────────

let _moviesCache = null;
function getMovies() {
  if (!_moviesCache) {
    _moviesCache = JSON.parse(readFileSync(join(__dirname, 'movies.json'), 'utf8'));
  }
  return _moviesCache;
}

app.get('/api/movies', (_req, res) => {
  res.json({ ok: true, movies: getMovies() });
});

app.get('/api/movies/:slug', (req, res) => {
  const movie = getMovies().find(m => m.slug === req.params.slug);
  if (!movie) return res.status(404).json({ ok: false, error: 'Not found' });
  res.json({ ok: true, movie });
});

// ── Movie page route — serve template for any /:slug ─────────────────────────

app.get('/:slug([a-z0-9][a-z0-9-]*)', (req, res, next) => {
  const slug = req.params.slug;
  // Skip API routes and known static files
  if (slug.startsWith('api') || slug === 'settings') return next();
  const movie = getMovies().find(m => m.slug === slug);
  if (!movie) return next();
  res.sendFile(join(__dirname, 'movie.html'));
});

// ── Start ─────────────────────────────────────────────────────────────────────

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`Movie site running on http://localhost:${PORT}`));
