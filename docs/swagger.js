// API docs at http://localhost:3000 (the main page opens them)
// They are made from the routes in server.js, so new endpoints show up by themselves.
// You don't need to change this file.
const path = require("path");
const swaggerAutogen = require("swagger-autogen")({ openapi: "3.0.0", writeOutputFile: false });
const swaggerUi = require("swagger-ui-express");

const SERVER_FILE = path.join(__dirname, "..", "server.js");

function setupDocs(app) {
  // Read server.js and describe every endpoint in it.
  app.get("/docs.json", async (req, res) => {
    const { data } = await swaggerAutogen("unused.json", [SERVER_FILE], {
      info: { title: "Event App API", version: "1.0.0" },
      servers: [{ url: "/" }],
    });

    // Show "string" instead of "any" as the example value.
    res.type("json").send(JSON.stringify(data).replaceAll('{"example":"any"}', '{"type":"string"}'));
  });

  // The page you can click on.
  app.use("/docs", swaggerUi.serve, swaggerUi.setup(null, { swaggerOptions: { url: "/docs.json" } }));

  // The main page sends you to the docs.
  app.get("/", (req, res) => res.redirect("/docs"));
}

module.exports = setupDocs;
