const fs = require("fs");
const path = require("path");
const { DatabaseSync } = require("node:sqlite");

/**************************************************************
 * Event App – database
 *
 * This file opens the SQLite database where all our events are
 * saved. server.js uses it to read, add and delete events.
 * You don't need to change this file. To change the first
 * events, edit seed.sql instead.
 **************************************************************/

/**************************************************************
 * Hide the SQLite warning
 *
 * SQLite is built into Node.js 22.13 and newer, so there is
 * nothing extra to install. Node prints a warning because it is
 * still new. This line hides it, so the terminal stays clean.
 **************************************************************/
process.removeAllListeners("warning");

/**************************************************************
 * Open the events file
 *
 * On your computer, the events are saved in db/events.db.
 * On Vercel, only the /tmp folder can be written to, so the
 * events go there. Vercel empties it often, so the live site
 * goes back to the events in seed.sql from time to time.
 **************************************************************/
const file = process.env.VERCEL ? "/tmp/events.db" : path.join(__dirname, "events.db");
const db = new DatabaseSync(file);

/**************************************************************
 * Create the events table the first time
 *
 * If there is no events table yet, we make one and fill it with
 * the events from seed.sql. Each event has:
 *   id           a number the database gives it: 1, 2, 3...
 *                AUTOINCREMENT means each new event gets the
 *                next number, and a deleted event's number is
 *                never used again.
 *   name         for example "Music Night"
 *   description  what happens at the event
 *   dateTime     when it starts, for example "2026-12-18T17:00"
 *
 * If seed.sql has a mistake, nothing is saved (ROLLBACK), so you
 * can fix the file and start the server again.
 **************************************************************/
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
    db.exec("ROLLBACK");
    console.error(`There is a mistake in seed.sql: ${error.message}`);
    process.exit(1);
  }
}

module.exports = db;
