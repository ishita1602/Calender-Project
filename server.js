const express = require('express');
const mysql = require('mysql2');
const cors = require('cors');
const path = require('path');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.static(path.join(__dirname, 'public')));
app.use(express.json());

// MySQL connection
const db = mysql.createConnection({
  host: 'localhost',
  user: 'root',
  password: 'Ishita@2244',
  database: 'calendar_db',
  timezone: 'Z' // Treat all dates as UTC
});

db.connect((err) => {
  if (err) {
    console.error('Could not connect to MySQL:', err);
  } else {
    console.log('Connected to MySQL database');
  }
});

// API endpoint to get holidays
app.get('/api/holidays', (req, res) => {
  db.query('SELECT * FROM holidays', (err, results) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    console.log(results);
    res.json(results);
  });
});

// API endpoint to add or update a holiday
app.post('/api/holidays', (req, res) => {
  const { date, name } = req.body;
  if (!date || !name) {
    return res.status(400).json({ error: 'Date and name are required' });
  }
  // Upsert: if a holiday with the same date exists, update it; otherwise, insert
  db.query(
    'INSERT INTO holidays (date, name) VALUES (?, ?) ON DUPLICATE KEY UPDATE name = VALUES(name)',
    [date, name],
    (err, result) => {
      if (err) {
        res.status(500).json({ error: err.message });
        return;
      }
      res.json({ success: true });
    }
  );
});

// API endpoint to delete a holiday by id
app.delete('/api/holidays', (req, res) => {
  const { id } = req.body;
  console.log('Received id for deletion:', id);
  if (!id) {
    return res.status(400).json({ error: 'ID is required' });
  }
  db.query('DELETE FROM holidays WHERE id = ?', [id], (err, result) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json({ success: true });
  });
});

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
}); 