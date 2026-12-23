const express = require("express");
const mongoose = require("mongoose");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

app.get("/", (req, res) => {
  res.send("Job Tracker API running");
});

const PORT = process.env.PORT || 5000;
const applicationRoutes = require("./routes/applications");
app.use("/api/applications", applicationRoutes);

app.use((req, res) => {
  res.status(404).json({ error: "Route not found" });
});

app.use((err, req, res, next) => {
  if (err instanceof SyntaxError && err.status === 400 && "body" in err) {
    return res.status(400).json({ error: "Invalid JSON request body" });
  }

  if (err.name === "ValidationError") {
    const message = Object.values(err.errors)[0]?.message || "Invalid application data";
    return res.status(400).json({ error: message });
  }

  if (err.name === "CastError") {
    return res.status(400).json({ error: "Invalid application ID" });
  }

  const status = err.status || 500;
  const message = status >= 500
    ? "An unexpected server error occurred"
    : err.message;

  console.error(err);
  res.status(status).json({ error: message });
});

const startServer = async () => {
  if (!process.env.MONGO_URL) {
    console.error("MongoDB connection error: MONGO_URL is not configured");
    process.exit(1);
  }

  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("MongoDB connected");

    app.listen(PORT, () => {
      console.log(`Server running on port ${PORT}`);
    });
  } catch (err) {
    console.error("MongoDB connection error:", err.message);
    process.exit(1);
  }
};

startServer();
