const WebSocket = require('ws');
const PORT = process.env.PORT || 8080;
const wss = new WebSocket.Server({ port: PORT });

const clients = new Set();

wss.on('connection', (ws) => {
  console.log('Новый игрок подключился');
  clients.add(ws);

  ws.send(JSON.stringify({ type: 'init', id: Date.now() }));

  ws.on('message', (message) => {
    for (const client of clients) {
      if (client !== ws && client.readyState === WebSocket.OPEN) {
        client.send(message.toString());
      }
    }
  });

  ws.on('close', () => {
    console.log('Игрок отключился');
    clients.delete(ws);
  });
});

console.log(`Сервер запущен на ws://localhost:${PORT}`);
