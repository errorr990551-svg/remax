const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors({
  origin: "*",
  methods: ["GET", "POST", "PUT", "DELETE", "OPTIONS"],
  allowedHeaders: ["Content-Type", "Authorization"],
}));

// Room for one attached file of 10 MB in the quote form (base64 makes it a third larger)
app.use(express.json({ limit: "15mb" }));

app.get("/health", (req, res) => {
  res.status(200).send("OK");
});

app.use("/api", require("./routes/contactRoutes"));
app.use("/api", require("./routes/complaintRoutes"));
app.use("/api", require("./routes/applicationRoutes"));

module.exports = app;
