
const sqlite3 = require('sqlite3').verbose();
const path = require('path');

const dbPath = path.join(__dirname, 'database/kafal_cooperative.db');
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('Error opening database:', err.message);
        process.exit(1);
    }
    console.log('Connected to the database.');
});

db.all('SELECT member_id, email, password_hash, status FROM members', [], (err, rows) => {
    if (err) {
        throw err;
    }
    console.log('Members found:', rows.length);
    rows.forEach((row) => {
        console.log(`ID: ${row.member_id}, Email: ${row.email}, Hash: ${row.password_hash ? 'Present' : 'NULL'}, Status: ${row.status}`);
    });
    db.close();
});
