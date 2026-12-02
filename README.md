# Event App – Backend API

## Run it

You need [Node.js](https://nodejs.org) 22.13 or newer.

```bash
npm install
npm run dev
```

You only need `npm install` the first time.

Then open <http://localhost:3000/api/events>.

To try the API, open <http://localhost:3000/docs>. Click an endpoint, then **Try it out** and **Execute**. New endpoints in `server.js` appear there by themselves: just refresh the page. Press **Ctrl + C** to stop the server.

When you save a change in a `.js` file, the server restarts by itself.

| Command         | What it does                                        |
|-----------------|-----------------------------------------------------|
| `npm install`   | Downloads Express and the other packages            |
| `npm run dev`   | Starts the server and restarts it when code changes |
| `npm start`     | Starts the server without automatic restarts        |
| `npm run reset` | Deletes the database, to start fresh                |

## Files

| File              | What it contains                                   |
|-------------------|----------------------------------------------------|
| `server.js`       | **Start here.** The 3 endpoints, written with Express |
| `db/seed.sql`     | The first events in the database                   |
| `db/db.js`        | Opens the database and creates the tables          |
| `docs/swagger.js` | Makes the API docs page at `/docs`                 |

## Data

Data is saved by SQLite in `db/events.db`. The file is created the first time the server starts, with the events from `db/seed.sql`.

After changing `db/seed.sql`: stop the server with **Ctrl + C**, run `npm run reset`, then `npm run dev`. This deletes everything you added through the app.

---

## The contract

This is the contract between the frontend (`app.js`) and the backend.
The backend must implement these 3 endpoints.

- **Base URL:** `http://localhost:3000/api`
- All requests and responses use **JSON**.
- The backend must allow **CORS** so the browser can call it from the HTML page.

---

## The Event object

| Field         | Type   | Example                          |
|---------------|--------|----------------------------------|
| `id`          | string | `"1"`                            |
| `name`        | string | `"JavaScript Workshop"`          |
| `description` | string | `"Learn the basics of fetch()"`  |
| `dateTime`    | string | `"2026-12-24T18:00"`             |

`id` is created by the backend. The frontend never sends it when creating an event.

---

## 1. Get all events

```
GET /api/events
```

**Response** `200 OK`

```json
[
  {
    "id": "1",
    "name": "JavaScript Workshop",
    "description": "Learn the basics of fetch()",
    "dateTime": "2026-12-24T18:00"
  }
]
```

---

## 2. Create an event

```
POST /api/events
```

**Request body**

```json
{
  "name": "JavaScript Workshop",
  "description": "Learn the basics of fetch()",
  "dateTime": "2026-12-24T18:00"
}
```

**Response** `201 Created` – the new event, with its `id`

```json
{
  "id": "1",
  "name": "JavaScript Workshop",
  "description": "Learn the basics of fetch()",
  "dateTime": "2026-12-24T18:00"
}
```

---

## 3. Delete an event

```
DELETE /api/events/:id
```

Example: `DELETE /api/events/1`

**Response** `204 No Content` (empty body)

---

## Summary

| Method | URL                                | What it does             |
|--------|------------------------------------|--------------------------|
| GET    | `/api/events`                      | List all events          |
| POST   | `/api/events`                      | Create an event          |
| DELETE | `/api/events/:id`                  | Delete an event          |
