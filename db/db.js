// Opens the SQLite database. The data is saved in the file db/events.db.
const fs = require("fs");
const path = require("path");

// SQLite is built into Node, but Node prints a warning because it is still new.
// This line hides that warning.
process.removeAllListeners("warning");

let DatabaseSync;
try {
  ({ DatabaseSync } = require("node:sqlite"));
} catch {
  console.error(`This app needs Node.js 22.13 or newer. You have ${process.version}.`);
  console.error("Download the newest LTS version from https://nodejs.org");
  process.exit(1);
}

// On Vercel, only the /tmp folder can be written to, and it is emptied often.
const file = process.env.VERCEL ? "/tmp/events.db" : path.join(__dirname, "events.db");
const db = new DatabaseSync(file);

// The first time, create the tables and add the events from seed.sql.
const eventsTable = db
  .prepare("SELECT name FROM sqlite_master WHERE type = 'table' AND name = 'events'")
  .get();

if (!eventsTable) {
  const seed = fs.readFileSync(path.join(__dirname, "seed.sql"), "utf8");

  try {
    db.exec("BEGIN");
    db.exec(`
      CREATE TABLE events (
        id          INTEGER PRIMARY KEY AUTOINCREMENT,
        name        TEXT,
        description TEXT,
        dateTime    TEXT
      );
    `);
    db.exec(seed);
    db.exec("COMMIT");
  } catch (error) {
    // Nothing is saved, so fixing seed.sql and starting again works.
    db.exec("ROLLBACK");
    console.error(`There is a mistake in seed.sql: ${error.message}`);
    process.exit(1);
  }
}

module.exports = db;
