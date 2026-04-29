const http = require('http');
const url = require('url');

const server = http.createServer((req, res) => {
  const parsedUrl = url.parse(req.url, true);

  const iso = parsedUrl.query.iso;
  const date = new Date(iso);

  let result;

  if (parsedUrl.pathname === '/api/parsetime') {
    result = {
      hour: date.getHours(),
      minute: date.getMinutes(),
      second: date.getSeconds()
    };
  }

  if (parsedUrl.pathname === '/api/unixtime') {
    result = {
      unixtime: date.getTime()
    };
  }

  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify(result));
});

server.listen(process.argv[2]);