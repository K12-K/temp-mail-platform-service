// sockets/socket.js
import { Server } from "socket.io";

export const initSocket = (server) => {
  const io = new Server(server, {
    cors: { origin: process.env.APP_URL }
  });

  io.on("connection", (socket) => {
    socket.on("join_inbox", (email) => {
      socket.join(email);
    });
  });

  return io;
};