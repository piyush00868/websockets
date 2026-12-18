import http from "http";
import { WebSocketServer } from "ws";
import path from "node:path";
import fs from "node:fs/promises";

const PORT = process.env.PORT || 3000;

const httpServer = http.createServer(async function (req, res) {
    const indexFile = await fs.readFile(path.resolve('./index.html'), 'utf-8');
    res.setHeader('Content-Type', 'text/html');
    return res.end(indexFile);
});

const wsServer = new WebSocketServer({ server: httpServer });

wsServer.on("connection", (websocket) => {
  console.log(`Websocket Connection....`);

  websocket.on("message", (data) => {
    console.log(`Websocket Message Received:`, data.toString());
    websocket.send('pong.. hello ji from server');
    
  });
});

httpServer.listen(PORT, () => {
  console.log(`Server is running on port ${PORT}`);
});
