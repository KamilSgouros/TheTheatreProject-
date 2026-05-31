const express = require('express');
const cors = require('cors');
const mariadb = require('mariadb');
const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');

const app = express();
app.use(cors());
app.use(express.json());

const PORT = 5000;
const SECRET = 'mysecretkey';

// 🧱 DB CONNECTION
const pool = mariadb.createPool({
  host: '127.0.0.1',
  user: 'root',
  password: '', // 👉 put your MariaDB password
  database: 'theatre-app',
  connectionLimit: 5
});


// 🔐 AUTH MIDDLEWARE
const authMiddleware = (req, res, next) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(403).json({ error: 'No token provided' });
  }

  const token = authHeader.split(' ')[1];

  try {
    const decoded = jwt.verify(token, SECRET);
    req.user = decoded;
    next();
  } catch (err) {
    return res.status(403).json({ error: 'Invalid token' });
  }
};


// 📝 REGISTER
app.post('/register', async (req, res) => {
  const { email, password } = req.body;

  try {
    const conn = await pool.getConnection();

    const existing = await conn.query(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );

    if (existing.length > 0) {
      conn.release();
      return res.status(400).json({ error: 'User already exists' });
    }

    const hashedPassword = await bcrypt.hash(password, 10);

    await conn.query(
      'INSERT INTO users (email, password) VALUES (?, ?)',
      [email, hashedPassword]
    );

    conn.release();

    res.json({ message: 'User registered successfully' });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Registration failed' });
  }
});


// 🔐 LOGIN (FIXED)
app.post('/login', async (req, res) => {
  const { email, password } = req.body;

  try {
    const conn = await pool.getConnection();

    const users = await conn.query(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );

    if (users.length === 0) {
      conn.release();
      return res.status(401).json({ error: 'User not found' });
    }

    const user = users[0];

    // ✅ FIXED: define valid properly
    const valid = await bcrypt.compare(password, user.password);

    if (!valid) {
      conn.release();
      return res.status(401).json({ error: 'Wrong password' });
    }

    const token = jwt.sign(
      { user_id: user.user_id, email: user.email },
      SECRET,
      { expiresIn: '1h' }
    );

    conn.release();

    res.json({ token });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Login failed' });
  }
});


// 🎭 GET SHOWS
app.get('/shows', async (req, res) => {
  try {
    const conn = await pool.getConnection();
    const shows = await conn.query('SELECT * FROM shows');
    conn.release();

    res.json(shows);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch shows' });
  }
});


// ⏰ GET SHOWTIMES
app.get('/showtimes/:show_id', async (req, res) => {
  const { show_id } = req.params;

  try {
    const conn = await pool.getConnection();

    const showtimes = await conn.query(
      'SELECT * FROM showtimes WHERE show_id = ?',
      [show_id]
    );

    conn.release();

    res.json(showtimes);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch showtimes' });
  }
});


// 🎟️ CREATE RESERVATION
app.post('/reservations', authMiddleware, async (req, res) => {
  const { showtime_id, seats } = req.body;
  const user_id = req.user.user_id;

  try {
    const conn = await pool.getConnection();

    await conn.query(
      'INSERT INTO reservations (user_id, showtime_id, seats) VALUES (?, ?, ?)',
      [user_id, showtime_id, JSON.stringify(seats)]
    );

    conn.release();

    res.json({ message: 'Reservation created' });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Reservation failed' });
  }
});


// 👤 GET USER RESERVATIONS
app.get('/user/reservations', authMiddleware, async (req, res) => {
  const user_id = req.user.user_id;

  try {
    const conn = await pool.getConnection();

    const reservations = await conn.query(`
  SELECT 
    reservations.reservation_id,
    reservations.seats,
    shows.title,
    shows.theatre,
    showtimes.time
  FROM reservations
  JOIN showtimes 
    ON reservations.showtime_id = showtimes.showtime_id
  JOIN shows
    ON showtimes.show_id = shows.show_id
  WHERE reservations.user_id = ?
`, [user_id]);


    conn.release();

    res.json(reservations);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch reservations' });
  }
});


// 🚀 START SERVER
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
});

app.get('/reservations/:showtime_id', async (req, res) => {
  const { showtime_id } = req.params;

  try {
    const conn = await pool.getConnection();

    const reservations = await conn.query(
      'SELECT seats FROM reservations WHERE showtime_id = ?',
      [showtime_id]
    );

    conn.release();

    res.json(reservations);

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Failed to fetch reservations' });
  }
});

app.delete('/reservations/:id', authMiddleware, async (req, res) => {
  const { id } = req.params;

  try {
    const conn = await pool.getConnection();

    await conn.query(
      'DELETE FROM reservations WHERE reservation_id = ?',
      [id]
    );

    conn.release();

    res.json({ message: 'Reservation cancelled' });

  } catch (err) {
    console.error(err);
    res.status(500).json({ error: 'Cancellation failed' });
  }
});