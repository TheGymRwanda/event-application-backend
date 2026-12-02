// API docs on the main page: http://localhost:3000
// They are made from the routes in server.js, so new endpoints show up by themselves.
// You don't need to change this file.
const path = require("path");
const swaggerAutogen = require("swagger-autogen")({ openapi: "3.0.0", writeOutputFile: false });

const SERVER_FILE = path.join(__dirname, "..", "server.js");

// The Swagger page. Its style and scripts come from the internet (jsDelivr),
// so it also works on Vercel.
const SWAGGER_UI = "https://cdn.jsdelivr.net/npm/swagger-ui-dist@5.36.0";

const PAGE = `<!doctype html>
<html lang="en">
  <head>
    <meta charset="utf-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1" />
    <title>Event App API</title>
    <link rel="stylesheet" href="${SWAGGER_UI}/swagger-ui.css" />
  </head>
  <body>
    <div id="swagger-ui"></div>
    <script src="${SWAGGER_UI}/swagger-ui-bundle.js"></script>
    <script>
      SwaggerUIBundle({ url: "/docs.json", dom_id: "#swagger-ui" });
    </script>
  </body>
</html>`;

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
  app.get("/", (req, res) => res.send(PAGE));
}

module.exports = setupDocs;
