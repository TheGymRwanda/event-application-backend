const express = require("express");
const cors = require("cors");
const db = require("./db/db");
const setupDocs = require("./docs/swagger");

/**************************************************************
 * Event App – backend
 *
 * This server keeps the list of school events and lets the
 * frontend show them, add new ones and delete old ones.
 *
 * Start it with: npm run dev
 **************************************************************/

const app = express();
const PORT = 3000;

/**************************************************************
 * Setup
 *
 * cors()         lets the frontend page (index.html) ask this
 *                server for events, even from another address.
 * express.json() reads the event the frontend sends us, like
 *                { "name": "Music Night", ... }, into req.body.
 * setupDocs(app) shows all our event endpoints on the main page,
 *                so you can try them without the frontend.
 **************************************************************/
app.use(cors());
app.use(express.json());
setupDocs(app);

/**************************************************************
 * GET /api/events – list all events
 *
 * The frontend calls this when the page opens, to show every
 * event as a card. We read all events from the database and
 * send them back as a list.
 **************************************************************/
app.get("/api/events", (req, res) => {
  const events = db.prepare("SELECT * FROM events").all();

  res.status(200).json(events.map(toEvent));
});

/**************************************************************
 * GET /api/hello – a first simple endpoint
 *
 * Sends back a short greeting message.
 **************************************************************/
app.get("/api/hello", (req, res) => {
  res.status(200).json({ message: "Hello from the Event App" });
});

/**************************************************************
 * POST /api/events – create an event
 *
 * The frontend calls this when someone fills in the
 * "Create an event" form. We take the name, description and
 * dateTime they typed and save the new event in the database.
 * The database gives it the next id, and we send the new event
 * back so the frontend can show it.
 **************************************************************/
app.post("/api/events", (req, res) => {
  const { name, description, dateTime } = req.body;

  const event = db
    .prepare("INSERT INTO events (name, description, dateTime) VALUES (?, ?, ?) RETURNING *")
    .get(name, description, dateTime);

  res.status(201).json(toEvent(event));
});

/**************************************************************
 * GET /api/events/:id – get one event
 *
 * Reads the id from the address (for example /api/events/2) and
 * sends back that single event. If no event has this id, we
 * answer 404 Not Found.
 **************************************************************/
app.get("/api/events/:id", (req, res) => {
  const { id } = req.params;

  const event = db.prepare("SELECT * FROM events WHERE id = ?").get(id);

  if (!event) {
    return res.status(404).json({ error: "Event not found" });
  }

  res.status(200).json(toEvent(event));
});

/**************************************************************
 * DELETE /api/events/:id – delete an event
 *
 * The frontend calls this when someone clicks "Delete event".
 * The id in the address (for example /api/events/2) tells us
 * which event to remove from the database.
 * 204 means: done, and there is nothing to send back.
 **************************************************************/
app.delete("/api/events/:id", (req, res) => {
  const { id } = req.params;

  db.prepare("DELETE FROM events WHERE id = ?").run(id);

  res.status(204).end();
});

/**************************************************************
 * toEvent – get an event ready to send to the frontend
 *
 * The database stores each event's id as a number (1, 2, 3...).
 * Our API contract says the id is text ("1", "2", "3"...), so
 * we copy the event (...row) and turn its id into text.
 **************************************************************/
function toEvent(row) {
  return { ...row, id: String(row.id) };
}

/**************************************************************
 * Start the server
 *
 * After this, the events are ready at
 * http://localhost:3000/api/events
 * If something stops the server from starting (for example,
 * another server is already using port 3000), we show why.
 **************************************************************/
app.listen(PORT, "localhost", (error) => {
  if (error) {
    console.error(error.message);
    process.exit(1);
  }
  console.log(`Event server is ready! Open http://localhost:${PORT}`);
});
