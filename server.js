const http = require("node:http");

const port = Number(process.env.PORT) || 3000;

const routes = new Map([
  ["/home", "Welcome to the home page"],
  ["/contact-us", "Contact us"],
  ["/about", "about us"],
]);

const server = http.createServer((req, res) => {
  const { pathname } = new URL(req.url, "http://localhost");
  const message = routes.get(pathname);

  if (message === undefined) {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("Not found");
    return;
  }

  res.writeHead(200, { "Content-Type": "text/plain" });
  res.end(message);
});

server.listen(port, () => {
  console.log(`Server listening on http://localhost:${port}`);
});
