const path = require("path");
const swaggerAutogen = require("swagger-autogen")({ openapi: "3.0.0", writeOutputFile: false });

/**************************************************************
 * Event App – API docs
 *
 * This file makes the main page (http://localhost:3000), where
 * you can see and try all our event endpoints without the
 * frontend. It reads server.js every time the page opens, so a
 * new event endpoint shows up by itself: just refresh the page.
 * You don't need to change this file.
 **************************************************************/

const SERVER_FILE = path.join(__dirname, "..", "server.js");

/**************************************************************
 * The Swagger page
 *
 * Swagger is the tool that draws the event endpoints as buttons
 * you can click. Its style and scripts come from the internet
 * (jsDelivr), so the page also works on Vercel.
 **************************************************************/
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
  /************************************************************
   * GET /docs.json – the list of event endpoints
   *
   * We read server.js and find every endpoint in it, like
   * GET /api/events, with the fields it needs: name,
   * description and dateTime.
   ************************************************************/
  app.get("/docs.json", async (req, res) => {
    const { data } = await swaggerAutogen("unused.json", [SERVER_FILE], {
      info: { title: "Event App API", version: "1.0.0" },
      servers: [{ url: "/" }],
    });

    // Show "string" instead of "any" in the example event.
    res.type("json").send(JSON.stringify(data).replaceAll('{"example":"any"}', '{"type":"string"}'));
  });

  /************************************************************
   * GET / – the main page, where you try the event endpoints
   ************************************************************/
  app.get("/", (req, res) => res.send(PAGE));
}

module.exports = setupDocs;
