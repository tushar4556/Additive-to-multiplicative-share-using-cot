"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
var net = require("net");
var client = new net.Socket();
client.connect(12345, "127.0.0.1", function () {
    console.log("Connected to server");
    client.write("Hello from TypeScript client!");
});
client.on("data", function (data) {
    console.log("Received from server:", data.toString());
});
client.on("close", function () {
    console.log("Connection closed");
});
client.on("error", function (err) {
    console.error("Error:", err.message);
});
