const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const cors = require("cors");

const app = express();
app.use(cors());

const server = http.createServer(app);

const io = new Server(server, {
  cors: {
    origin: "*",
  },
});

const usersInRoom = {};

// Socket logic
io.on("connection", (socket) => {
  console.log("User connected:", socket.id);

  socket.on("join_room", ({ room, username }) => {
    socket.join(room);

    if (!usersInRoom[room]) {
      usersInRoom[room] = [];
    }

    // prevent duplicate users
    const existingUser = usersInRoom[room].find(
      (user) => user.id === socket.id,
    );

    if (!existingUser) {
      usersInRoom[room].push({
        id: socket.id,
        username,
      });
    }

    //  emit updated users
    io.to(room).emit("room_users", usersInRoom[room]);

    //  emit join message
    socket.to(room).emit("receive_message", {
      user: "System",
      message: `${username} joined the room`,
    });

    // store on socket for disconnect
    socket.data.username = username;
    socket.data.room = room;
  });
  socket.on("leave_room", (room) => {
    socket.leave(room);

    if (usersInRoom[room]) {
      usersInRoom[room] = usersInRoom[room].filter(
        (user) => user.id !== socket.id,
      );

      io.to(room).emit("room_users", usersInRoom[room]);
    }
  });

  socket.on("send_message", (data) => {
    io.to(data.room).emit("receive_message", data); // only this!
  });

  socket.on("typing", (data) => {
    console.log("Typing from:", data.user, "in room:", data.room);
    socket.to(data.room).emit("typing", data);
  });

  socket.on("stop_typing", (data) => {
    socket.to(data.room).emit("stop_typing");
  });

  socket.on("disconnect", () => {
    const { room, username } = socket.data;

    if (room && usersInRoom[room]) {
      usersInRoom[room] = usersInRoom[room].filter(
        (user) => user.id !== socket.id,
      );

      // update users
      io.to(room).emit("room_users", usersInRoom[room]);

      //  emit leave message
      socket.to(room).emit("receive_message", {
        user: "System",
        message: `${username} left the room`,
      });
    }

    console.log("User disconnected:", socket.id);
  });
});

server.listen(5000, () => {
  console.log("Server running on port 5000");
});
