import express from 'express';
import helmet from 'helmet';
import { rateLimit } from 'express-rate-limit';
import { fileURLToPath } from 'url';
import { dirname, join } from 'path';
import { readFileSync } from 'fs';
import Database from 'better-sqlite3';
import pg from 'pg';
import jwt from 'jsonwebtoken';
import bcrypt from 'bcryptjs';

const __filename = fileURLToPath(import.meta.url);
const __dirname = dirname(__filename);

const app = express();
app.use(helmet({ contentSecurityPolicy: false }));
app.use(express.json());
app.use((req, res, next) => {
  if (/\.(db|db-shm|db-wal|env|json)$/.test(req.path) && !req.path.startsWith('/api'))
    return res.status(404).end();
  next();
});
app.use(express.static(__dirname));

const authLimiter = rateLimit({
  windowMs: 15 * 60 * 1000,
  max: 20,
  standardHeaders: true,
  legacyHeaders: false,
  message: { ok: false, error: 'Too many attempts, please try again later' },
});

const JWT_SECRET = process.env.JWT_SECRET;
if (!JWT_SECRET) throw new Error('JWT_SECRET env var is required');

// ── Database adapter (PostgreSQL if DATABASE_URL set, else SQLite) ────────────

const USE_PG = !!process.env.DATABASE_URL;

// Convert SQLite-style ? placeholders to PostgreSQL $1 $2 ...
function toPg(sql) {
  let i = 0;
  return sql.replace(/\?/g, () => `$${++i}`);
}

let db;

if (USE_PG) {
  const pool = new pg.Pool({
    connectionString: process.env.DATABASE_URL,
    ssl: process.env.DATABASE_URL.includes('localhost') ? false : { rejectUnauthorized: true },
    max: 5,
  });
  db = {
    all:  (sql, p = []) => pool.query(toPg(sql), p).then(r => r.rows),
    get:  (sql, p = []) => pool.query(toPg(sql), p).then(r => r.rows[0] ?? null),
    run:  (sql, p = []) => pool.query(toPg(sql), p).then(r => ({ changes: r.rowCount, lastID: r.rows[0]?.id })),
    exec: (sql)         => pool.query(sql).then(() => {}),
  };
  console.log('Using PostgreSQL');
} else {
  const sqlite = new Database(join(__dirname, 'comments.db'));
  sqlite.pragma('journal_mode = WAL');
  sqlite.pragma('foreign_keys = ON');
  sqlite.pragma('busy_timeout = 5000');
  db = {
    all:  (sql, p = []) => Promise.resolve(sqlite.prepare(sql).all(...p)),
    get:  (sql, p = []) => Promise.resolve(sqlite.prepare(sql).get(...p) ?? null),
    run:  (sql, p = []) => Promise.resolve(({ r: sqlite.prepare(sql).run(...p) })).then(({ r }) => ({ changes: r.changes, lastID: r.lastInsertRowid })),
    exec: (sql)         => { sqlite.exec(sql); return Promise.resolve(); },
    _sqlite: sqlite,
  };
  console.log('Using SQLite (set DATABASE_URL env var for persistent PostgreSQL storage)');
}

// ── Schema ────────────────────────────────────────────────────────────────────

const SCHEMA_SQLITE = `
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
  CREATE INDEX IF NOT EXISTS idx_comments_movie   ON comments(movie);
  CREATE INDEX IF NOT EXISTS idx_comments_user    ON comments(user_id);
  CREATE INDEX IF NOT EXISTS idx_saves_user       ON saved_films(user_id);
`;

const SCHEMA_PG = `
  CREATE TABLE IF NOT EXISTS users (
    id            SERIAL PRIMARY KEY,
    name          TEXT    NOT NULL,
    email         TEXT    NOT NULL UNIQUE,
    password_hash TEXT    NOT NULL,
    created_at    TIMESTAMPTZ NOT NULL DEFAULT NOW()
  );
  CREATE TABLE IF NOT EXISTS comments (
    id           SERIAL PRIMARY KEY,
    source_id    TEXT    UNIQUE,
    movie        TEXT,
    post_decoded TEXT    NOT NULL,
    user_id      INTEGER REFERENCES users(id) ON DELETE SET NULL,
    created_at   TIMESTAMPTZ NOT NULL DEFAULT NOW()
  );
  CREATE TABLE IF NOT EXISTS saved_films (
    id       SERIAL PRIMARY KEY,
    user_id  INTEGER NOT NULL REFERENCES users(id) ON DELETE CASCADE,
    href     TEXT    NOT NULL,
    title    TEXT,
    year     TEXT,
    poster   TEXT,
    saved_at TIMESTAMPTZ NOT NULL DEFAULT NOW(),
    UNIQUE(user_id, href)
  );
  CREATE TABLE IF NOT EXISTS user_settings (
    user_id          INTEGER PRIMARY KEY REFERENCES users(id) ON DELETE CASCADE,
    compact          BOOLEAN NOT NULL DEFAULT FALSE,
    ratings          BOOLEAN NOT NULL DEFAULT TRUE,
    vibes            BOOLEAN NOT NULL DEFAULT TRUE,
    director         BOOLEAN NOT NULL DEFAULT TRUE,
    sort             TEXT    NOT NULL DEFAULT 'alpha',
    notif_new        BOOLEAN NOT NULL DEFAULT FALSE,
    notif_digest     BOOLEAN NOT NULL DEFAULT FALSE,
    notif_community  BOOLEAN NOT NULL DEFAULT FALSE,
    public_profile   BOOLEAN NOT NULL DEFAULT FALSE,
    analytics        BOOLEAN NOT NULL DEFAULT TRUE,
    theme            TEXT    NOT NULL DEFAULT 'dark'
  );
  CREATE INDEX IF NOT EXISTS idx_comments_movie   ON comments(movie);
  CREATE INDEX IF NOT EXISTS idx_comments_user    ON comments(user_id);
  CREATE INDEX IF NOT EXISTS idx_saves_user       ON saved_films(user_id);
`;

await db.exec(USE_PG ? SCHEMA_PG : SCHEMA_SQLITE);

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

app.post('/api/auth/register', authLimiter, async (req, res) => {
  try {
    const { name, email, password } = req.body ?? {};
    if (!name?.trim() || !email?.trim() || !password)
      return res.status(400).json({ ok: false, error: 'name, email and password required' });
    if (name.trim().length > 100)
      return res.status(400).json({ ok: false, error: 'Name too long' });
    if (email.trim().length > 254)
      return res.status(400).json({ ok: false, error: 'Email too long' });
    if (password.length < 6)
      return res.status(400).json({ ok: false, error: 'Password must be at least 6 characters' });
    if (password.length > 128)
      return res.status(400).json({ ok: false, error: 'Password too long' });
    if (await db.get('SELECT id FROM users WHERE email = ?', [email.trim()]))
      return res.status(409).json({ ok: false, error: 'Email already registered' });

    const hash = await bcrypt.hash(password, 10);
    const { lastID: id } = await db.run(
      USE_PG
        ? 'INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?) RETURNING id'
        : 'INSERT INTO users (name, email, password_hash) VALUES (?, ?, ?)',
      [name.trim(), email.trim(), hash]
    );
    await db.run('INSERT INTO user_settings (user_id) VALUES (?)', [id]);

    const user = { id, name: name.trim(), email: email.trim() };
    res.status(201).json({ ok: true, token: jwt.sign(user, JWT_SECRET, { expiresIn: '30d' }), user });
  } catch (e) { console.error('register error:', e); res.status(500).json({ ok: false, error: 'Internal server error' }); }
});

app.post('/api/auth/login', authLimiter, async (req, res) => {
  try {
    const { email, password } = req.body ?? {};
    if (!email || !password)
      return res.status(400).json({ ok: false, error: 'email and password required' });

    const row = await db.get('SELECT * FROM users WHERE email = ?', [email.trim()]);
    if (!row || !(await bcrypt.compare(password, row.password_hash)))
      return res.status(401).json({ ok: false, error: 'Invalid email or password' });

    const user = { id: row.id, name: row.name, email: row.email };
    res.json({ ok: true, token: jwt.sign(user, JWT_SECRET, { expiresIn: '30d' }), user });
  } catch (e) { console.error('login error:', e); res.status(500).json({ ok: false, error: 'Internal server error' }); }
});

app.get('/api/auth/me', requireAuth, async (req, res) => {
  const user = await db.get('SELECT id, name, email, created_at FROM users WHERE id = ?', [req.user.id]);
  if (!user) return res.status(404).json({ ok: false, error: 'User not found' });
  res.json({ ok: true, user });
});

app.put('/api/auth/profile', requireAuth, async (req, res) => {
  try {
    const { name, email, password } = req.body ?? {};
    const row = await db.get('SELECT * FROM users WHERE id = ?', [req.user.id]);
    if (!row) return res.status(404).json({ ok: false, error: 'User not found' });

    const newName  = name?.trim()  || row.name;
    const newEmail = email?.trim() || row.email;
    if (newName.length > 100)
      return res.status(400).json({ ok: false, error: 'Name too long' });
    if (newEmail.length > 254)
      return res.status(400).json({ ok: false, error: 'Email too long' });
    if (newEmail !== row.email &&
        await db.get('SELECT id FROM users WHERE email = ? AND id != ?', [newEmail, row.id]))
      return res.status(409).json({ ok: false, error: 'Email already in use' });

    if (password && password.length > 128)
      return res.status(400).json({ ok: false, error: 'Password too long' });
    const hash = (password?.length >= 6) ? await bcrypt.hash(password, 10) : row.password_hash;
    await db.run('UPDATE users SET name = ?, email = ?, password_hash = ? WHERE id = ?',
      [newName, newEmail, hash, row.id]);

    const user = { id: row.id, name: newName, email: newEmail };
    res.json({ ok: true, token: jwt.sign(user, JWT_SECRET, { expiresIn: '30d' }), user });
  } catch (e) { console.error('profile update error:', e); res.status(500).json({ ok: false, error: 'Internal server error' }); }
});

app.delete('/api/auth/account', requireAuth, async (req, res) => {
  await db.run('DELETE FROM users WHERE id = ?', [req.user.id]);
  res.json({ ok: true });
});

// ── Comments ──────────────────────────────────────────────────────────────────

app.get('/api/comments', async (req, res) => {
  try {
    const { movie } = req.query;
    const sql = movie
      ? `SELECT c.*, u.name AS user_name FROM comments c LEFT JOIN users u ON c.user_id = u.id WHERE c.movie = ? ORDER BY c.created_at DESC`
      : `SELECT c.*, u.name AS user_name FROM comments c LEFT JOIN users u ON c.user_id = u.id ORDER BY c.created_at DESC`;
    const comments = await db.all(sql, movie ? [movie] : []);
    res.json({ ok: true, comments });
  } catch (e) { console.error('get comments error:', e); res.status(500).json({ ok: false, error: 'Internal server error' }); }
});

app.post('/api/comments', requireAuth, async (req, res) => {
  try {
    const { post_decoded, movie = null } = req.body ?? {};
    if (!post_decoded?.trim())
      return res.status(400).json({ ok: false, error: 'post_decoded required' });
    if (post_decoded.trim().length > 2000)
      return res.status(400).json({ ok: false, error: 'Comment too long (max 2000 characters)' });

    const { lastID: id } = await db.run(
      USE_PG
        ? 'INSERT INTO comments (movie, post_decoded, user_id) VALUES (?, ?, ?) RETURNING id'
        : 'INSERT INTO comments (movie, post_decoded, user_id) VALUES (?, ?, ?)',
      [movie, post_decoded.trim(), req.user.id]
    );

    res.status(201).json({ ok: true, id });
  } catch (e) { console.error('post comment error:', e); res.status(500).json({ ok: false, error: 'Internal server error' }); }
});

app.delete('/api/comments/:id', requireAuth, async (req, res) => {
  const { changes } = await db.run(
    'DELETE FROM comments WHERE id = ? AND user_id = ?',
    [req.params.id, req.user.id]
  );
  if (!changes) return res.status(404).json({ ok: false, error: 'Not found or not yours' });
  res.json({ ok: true });
});

// ── Saved films ───────────────────────────────────────────────────────────────

app.get('/api/saves', requireAuth, async (req, res) => {
  const saves = await db.all(
    'SELECT * FROM saved_films WHERE user_id = ? ORDER BY saved_at DESC',
    [req.user.id]
  );
  res.json({ ok: true, saves });
});

app.post('/api/saves', requireAuth, async (req, res) => {
  const { href, title, year, poster } = req.body ?? {};
  if (!href) return res.status(400).json({ ok: false, error: 'href required' });
  const sql = USE_PG
    ? 'INSERT INTO saved_films (user_id, href, title, year, poster) VALUES (?, ?, ?, ?, ?) ON CONFLICT DO NOTHING'
    : 'INSERT OR IGNORE INTO saved_films (user_id, href, title, year, poster) VALUES (?, ?, ?, ?, ?)';
  await db.run(sql, [req.user.id, href, title ?? null, year ?? null, poster ?? null]);
  res.status(201).json({ ok: true });
});

app.delete('/api/saves', requireAuth, async (req, res) => {
  await db.run('DELETE FROM saved_films WHERE user_id = ?', [req.user.id]);
  res.json({ ok: true });
});

app.delete('/api/saves/:href(*)', requireAuth, async (req, res) => {
  await db.run(
    'DELETE FROM saved_films WHERE user_id = ? AND href = ?',
    [req.user.id, decodeURIComponent(req.params.href)]
  );
  res.json({ ok: true });
});

// ── Settings ──────────────────────────────────────────────────────────────────

async function ensureSettings(userId) {
  const existing = await db.get('SELECT user_id FROM user_settings WHERE user_id = ?', [userId]);
  if (!existing) await db.run('INSERT INTO user_settings (user_id) VALUES (?)', [userId]);
  return db.get('SELECT * FROM user_settings WHERE user_id = ?', [userId]);
}

function rowToSettings(r) {
  return {
    compact: !!r.compact, ratings: !!r.ratings, vibes: !!r.vibes,
    director: !!r.director, sort: r.sort,
    notifNew: !!r.notif_new, notifDigest: !!r.notif_digest, notifCommunity: !!r.notif_community,
    public: !!r.public_profile, analytics: !!r.analytics, theme: r.theme,
  };
}

app.get('/api/settings', requireAuth, async (req, res) => {
  const settings = await ensureSettings(req.user.id);
  res.json({ ok: true, settings: rowToSettings(settings) });
});

app.put('/api/settings', requireAuth, async (req, res) => {
  const s = req.body ?? {};
  await ensureSettings(req.user.id);
  await db.run(
    `UPDATE user_settings SET
      compact=?, ratings=?, vibes=?, director=?, sort=?,
      notif_new=?, notif_digest=?, notif_community=?,
      public_profile=?, analytics=?, theme=?
      WHERE user_id=?`,
    [
      s.compact          ? 1 : 0,
      s.ratings          !== false ? 1 : 0,
      s.vibes            !== false ? 1 : 0,
      s.director         !== false ? 1 : 0,
      s.sort             ?? 'alpha',
      s.notifNew         ? 1 : 0,
      s.notifDigest      ? 1 : 0,
      s.notifCommunity   ? 1 : 0,
      s.public           ? 1 : 0,
      s.analytics        !== false ? 1 : 0,
      s.theme            ?? 'dark',
      req.user.id,
    ]
  );
  res.json({ ok: true });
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
  if (slug.startsWith('api') || slug === 'settings') return next();
  const movie = getMovies().find(m => m.slug === slug);
  if (!movie) return next();
  res.sendFile(join(__dirname, 'movie.html'));
});

// ── Start ─────────────────────────────────────────────────────────────────────

const PORT = process.env.PORT || 8080;
app.listen(PORT, () => console.log(`Movie site running on http://localhost:${PORT}`));
