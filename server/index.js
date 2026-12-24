import express from 'express';
import session from 'express-session';
import bcrypt from 'bcrypt';
import Database from 'better-sqlite3';
import { randomBytes } from 'crypto';
import { createServer } from 'http';
import { Server } from 'socket.io';
import rateLimit from 'express-rate-limit';

const db = new Database('users.db');
db.exec('CREATE TABLE IF NOT EXISTS users (id INTEGER PRIMARY KEY, username TEXT UNIQUE, password_hash TEXT)');

const app = express();
app.use(express.json());
const sessions = session({
  secret: randomBytes(32).toString('hex'),
  resave: false,
  saveUninitialized: false,
  cookie: { httpOnly: true, sameSite: 'lax' }
});
app.use(sessions);
app.use('/api/login', rateLimit({
  windowMs: 15 * 60 * 1000,
  limit: 5,
  skipSuccessfulRequests: true,
  message: { error: 'Too many attempts. Try again in 15 minutes.' }
}));

app.get('/', (req, res) => res.send('Server is running'));

app.post('/api/register', async (req, res) => {
  const { username, password } = req.body;
  if (!username || !password || password.length < 8)
    return res.status(400).json({ error: 'Password needs 8+ characters' });
  try {
    const hash = await bcrypt.hash(password, 12);
    db.prepare('INSERT INTO users (username, password_hash) VALUES (?, ?)').run(username, hash);
    res.json({ ok: true });
  } catch {
    res.status(400).json({ error: 'Username already taken' });
  }
});

app.post('/api/login', async (req, res) => {
  const { username, password } = req.body;
  const user = db.prepare('SELECT * FROM users WHERE username = ?').get(username ?? '');
  if (!user || !(await bcrypt.compare(password ?? '', user.password_hash)))
    return res.status(401).json({ error: 'Wrong username or password' });
  req.session.username = user.username;
  res.json({ ok: true });
});

const server = createServer(app);
const io = new Server(server);
io.engine.use(sessions);

io.use((socket, next) =>
  socket.request.session?.username ? next() : next(new Error('Login required')));

io.on('connection', (socket) => {
  socket.on('move', (p) => {
    if (!p || ![p.x, p.z, p.r].every(Number.isFinite)) return;
    socket.broadcast.emit('move', { id: socket.id, x: p.x, z: p.z, r: p.r });
  });
    socket.on('chat', (m) => {
    if (!m || !Array.isArray(m.iv) || !Array.isArray(m.data) || m.data.length > 2000) return;
    console.log('Server sees only:', m.data.slice(0, 10), '...');
    socket.broadcast.emit('chat', { user: socket.request.session.username, iv: m.iv, data: m.data });
  });
  socket.on('disconnect', () => io.emit('left', socket.id));
});

server.listen(3000, () => console.log('Server on http://localhost:3000'));