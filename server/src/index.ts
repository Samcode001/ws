import { WebSocketServer } from "ws";
import http from "http";
import express from "express";

const app = express();
const port = 8080;
const server = http.createServer(app);
const wss = new WebSocketServer({ server });

// ---------- Logic for Single users connection -----------------------

// ""
// wss.on("connection", (ws, req) => {
//   ws.on("message", (message) => {
//     console.log(JSON.stringify(message));
//     ws.send(`hello you sent ${message}`);
//   });
// });

// -------------------- Chat system Logic -------------------------------

const users: {
  [key: string]: {
    room: string;
    ws: any;
    roomUserId: string;
  };
} = {};

let ctr = 0;
wss.on("connection", async (ws, res) => {
  const wsId = ctr++;

  ws.on("message", (message) => {
    const data = JSON.parse(message.toString());
    if (data.type === "join") {
      users[wsId] = {
        room: data.payload.roomId,
        ws,
        roomUserId: data.payload.userId,
      };
      console.log(users);
    }

    if (data.type === "message") {
      const roomId = users[wsId]?.room;
      const content = data.payload.message;
      // console.log(roomId, data, users[wsId]?.userId);
      // console.log(first)
      Object.keys(users).forEach((userId) => {
        if (users[userId]?.room === roomId)
          users[userId]?.ws.send(
            // we nees to use the user respective ws to send the data to their client side
            JSON.stringify({
              roomId,
              content,
              userId: users[wsId]?.roomUserId,
            }),
          );
      });
    }
  });
});

server.listen(port, () => {
  console.log("server running on 8080");
});
