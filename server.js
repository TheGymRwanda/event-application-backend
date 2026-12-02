// The Event App backend. Start it with: npm run dev
const express = require("express");
const cors = require("cors");
const db = require("./db/db");
const setupDocs = require("./docs/swagger");

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
setupDocs(app); // API docs at /docs

app.get("/api/events", (req, res) => {
  const events = db.prepare("SELECT * FROM events").all();

  res.status(200).json(events.map(toEvent));
});

// Create an event
app.post("/api/events", (req, res) => {
  const { name, description, dateTime } = req.body;

  const event = db
    .prepare("INSERT INTO events (name, description, dateTime) VALUES (?, ?, ?) RETURNING *")
    .get(name, description, dateTime);

  res.status(201).json(toEvent(event));
});

// Delete an event
app.delete("/api/events/:id", (req, res) => {
  const { id } = req.params;

  db.prepare("DELETE FROM events WHERE id = ?").run(id);

  res.status(204).end();
});

// In the database the id is a number. In the API it is a string.
function toEvent(row) {
  return { ...row, id: String(row.id) };
}

app.listen(PORT, "localhost", (error) => {
  if (error) {
    console.error(error.message);
    process.exit(1);
  }
  console.log(`Server is running: http://localhost:${PORT}/api`);
  console.log(`Try the API:       http://localhost:${PORT}/docs`);
});
