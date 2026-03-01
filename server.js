const express = require("express");
const http = require("http");
const { Server } = require("socket.io");
const TelegramBot = require("node-telegram-bot-api");
const path = require("path");

// ВСТАВЬ СЮДА СВОЙ ТОКЕН
const TOKEN = "8783943602:AAE2pNjmaGB1Uhk7D7gxrdor1SAie4yKZc4";

const app = express();
const server = http.createServer(app);
const io = new Server(server);

app.use(express.static(path.join(__dirname, "public")));

const bot = new TelegramBot(TOKEN, {
  polling: {
    interval: 300,
    autoStart: true
  }
});

bot.onText(/\/start/, (msg) => {
  bot.sendMessage(msg.chat.id, "Бот работает", {
    reply_markup: {
      keyboard: [["Детонировать"]],
      resize_keyboard: true
    }
  });
});

bot.on("message", (msg) => {
  if (msg.text === "Детонировать") {
    console.log("DETONATE SENT");
    io.emit("detonate");
    bot.sendMessage(msg.chat.id, "Сигнал отправлен");
  }
});

bot.on("polling_error", (err) => {
  console.error("Polling error:", err.message);
});

io.on("connection", (socket) => {
  console.log("Client connected:", socket.id);
});

const PORT = process.env.PORT || 3000;

server.listen(PORT, () => {
  console.log("Server running on port " + PORT);
});