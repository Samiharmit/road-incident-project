const express = require('express');
const sqlite3 = require('sqlite3').verbose();
const path = require('path');
const fs = require('fs');

const app = express();
const PORT = 3000;

// Serve public files
app.use(express.static(path.join(__dirname, 'public')));

// Create database directory
const dbDir = path.join(__dirname, 'database');
if (!fs.existsSync(dbDir)) {
  fs.mkdirSync(dbDir);
}

// Open database
const dbPath = path.join(dbDir, 'road_incidents.db');
const db = new sqlite3.Database(dbPath, (err) => {
  if (err) {
    console.error(err.message);
  } else {
    initDatabase();
  }
});

// Run SQL setup script
function initDatabase() {
  db.get("SELECT name FROM sqlite_master WHERE type='table' AND name='people_incidents'", (err, row) => {
    if (err) {
      console.error(err.message);
      return;
    }
    if (!row) {
      const sqlPath = path.join(__dirname, 'database', 'setup.sql');
      const sql = fs.readFileSync(sqlPath, 'utf8');
      db.exec(sql, (err) => {
        if (err) {
          console.error(err.message);
        } else {
          console.log('Database initialized.');
        }
      });
    }
  });
}

// Get mission content
app.get('/api/mission', (req, res) => {
  db.all('SELECT section_title, section_body FROM mission_content', [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// Get target personas
app.get('/api/personas', (req, res) => {
  db.all('SELECT name, user_group, description, needs, goals FROM personas', [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// Get team members
app.get('/api/team', (req, res) => {
  db.all('SELECT name, student_number FROM team_members', [], (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }
    res.json(rows);
  });
});

// Get outcomes data
app.get('/api/outcomes', (req, res) => {
  const { ejected, taken, injury } = req.query;
  
  let sql = 'SELECT ejected_from_vehicle, taken_to_hospital, injury_outcome, SUM(person_count) AS total_people FROM people_incidents';
  const params = [];
  const filters = [];

  // Filter by ejection
  if (ejected && ejected !== 'All') {
    filters.push('ejected_from_vehicle = ?');
    params.push(ejected);
  }

  // Filter by hospital
  if (taken && taken !== 'All') {
    filters.push('taken_to_hospital = ?');
    params.push(taken);
  }

  // Filter by injury
  if (injury && injury !== 'All') {
    filters.push('injury_outcome = ?');
    params.push(injury);
  }

  // Apply filters
  if (filters.length > 0) {
    sql += ' WHERE ' + filters.join(' AND ');
  }

  // Group and sort
  sql += ' GROUP BY ejected_from_vehicle, taken_to_hospital, injury_outcome';
  sql += ' ORDER BY total_people DESC';

  // Run query
  db.all(sql, params, (err, rows) => {
    if (err) {
      res.status(500).json({ error: err.message });
      return;
    }

    // Calculate sum
    let totalCount = 0;
    rows.forEach(row => {
      totalCount += row.total_people;
    });

    res.json({
      outcomes: rows,
      totalCount: totalCount
    });
  });
});

// Start Express server
app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`);
});
