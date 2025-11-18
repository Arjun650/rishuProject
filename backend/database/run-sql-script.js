const sqlite3 = require('sqlite3').verbose();
const fs = require('fs');
const path = require('path');

// Expect SQL file path from command line argument
const sqlFile = process.argv[2];

if (!sqlFile) {
    console.error("❌ Usage: node run-sql-script.js <sql-file>");
    process.exit(1);
}

const scriptPath = path.resolve(sqlFile);
const dbPath = path.resolve(__dirname, 'timetable_scheduler.db');

console.log('Running SQL script:', scriptPath);
console.log('Database:', dbPath);

// Read SQL script
const sqlScript = fs.readFileSync(scriptPath, 'utf8');

// Create DB connection
const db = new sqlite3.Database(dbPath, (err) => {
    if (err) {
        console.error('❌ Error opening database:', err.message);
        process.exit(1);
    }
    console.log('✔️ Connected to SQLite database.');
});

// Execute SQL script
db.exec(sqlScript, (err) => {
    if (err) {
        console.error('❌ Error executing SQL script:', err.message);
        db.close();
        process.exit(1);
    }

    console.log('✔️ SQL script executed successfully!');

    // Close DB
    db.close((err) => {
        if (err) console.error('❌ Error closing database:', err.message);
        else console.log('✔️ Database connection closed.');
    });
});
