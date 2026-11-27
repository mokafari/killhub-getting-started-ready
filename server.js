const http = require('node:http');

const page = '<!doctype html><html lang="en"><meta charset="utf-8"><title>Killhub fixture</title><h1>Killhub fixture is ready</h1><p>The sample application answered the HTTP probe.</p></html>';
const server = http.createServer((req, res) => {
  if (req.url !== '/') {
    res.writeHead(404).end();
    return;
  }
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' }).end(page);
});
server.listen(Number(process.env.PORT || 5000), '0.0.0.0');
