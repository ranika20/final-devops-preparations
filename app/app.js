require("dotenv").config();

const express = require("express");
const mongoose = require("mongoose");
const connectDB = require("./db");

const app = express();
const port = process.env.PORT || 3000;

const itemSchema = new mongoose.Schema(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
  },
  { timestamps: true },
);

const Item = mongoose.model("Item", itemSchema);

app.use(express.json());

app.get("/", (_request, response) => {
  response.send("Hello from the Node.js app");
});

app.get("/health", (_request, response) => {
  response.json({
    status: "ok",
    database: mongoose.connection.readyState === 1 ? "connected" : "disconnected",
  });
});

app.get("/items", async (_request, response, next) => {
  try {
    const items = await Item.find().sort({ createdAt: -1 });
    response.json(items);
  } catch (error) {
    next(error);
  }
});

app.use((error, _request, response, _next) => {
  console.error(error);
  response.status(500).json({ error: "Internal server error" });
});

async function start() {
  try {
    await connectDB();
    app.listen(port, () => {
      console.log(`Server listening on port ${port}`);
    });
  } catch (error) {
    console.error("Unable to start the application:", error.message);
    process.exitCode = 1;
  }
}

if (require.main === module) {
  start();
}

module.exports = app;
