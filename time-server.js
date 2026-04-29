const net = require('net');

const port = process.argv[2];

function pad(n) {
  return n < 10 ? '0' + n : n;
}

const server = net.createServer((socket) => {
  const date = new Date();

  const year = date.getFullYear();
  const month = pad(date.getMonth() + 1);
  const day = pad(date.getDate());
  const hours = pad(date.getHours());
  const minutes = pad(date.getMinutes());

  const result = `${year}-${month}-${day} ${hours}:${minutes}\n`;

  socket.write(result);
  socket.end();
});

server.listen(port);