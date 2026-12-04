const express = require("express");
const http = require("http");
const path = require("path");
const { Server } = require("socket.io");

const app = express();
const port = 3000;

const server = http.createServer(app);

const io = new Server(server, {
    cors: {
        origin: "*",
        methods: ["GET", "POST"]
    }
});

app.get("/", (req, res) => {
    res.sendFile(path.join(__dirname, "index.html"));
});

io.on("connection", (socket) => {
    console.log("User connected:", socket.id);

    socket.on("message", (msg) => {
        // socket.emit("message", msg); // will send to the same user
        io.emit("message", msg); // will send to all users
        // socket.broadcast.emit("message", msg); // will send to all users except sender
        // io.to("FPlST7cH-rTpI7JWAAAA").emit("message", msg); // send to particular user
    });

    socket.on("disconnect", () => {
        console.log("user disconnect", socket.id);
    });
});

server.listen(port, () => {
    console.log(`Server connected on http://localhost:${port}`);
});
