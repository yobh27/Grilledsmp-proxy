const http = require('http');
const httpProxy = require('http-proxy');

const TARGET = process.env.TARGET_URL || 'ws://157.90.205.61:28498';
const PORT = process.env.PORT || 8080;

const proxy = httpProxy.createProxyServer({
  target: TARGET,
  ws: true,
  xfwd: true
});

proxy.on('error', (err) => {
  console.error('Proxy error:', err.message);
});

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/plain' });
  res.end('GrilledSMP Eaglercraft Proxy Online');
});

server.on('upgrade', (req, socket, head) => {
  proxy.ws(req, socket, head);
});

server.listen(PORT, '0.0.0.0', () => {
  console.log(`Listening on ${PORT} -> ${TARGET}`);
});
