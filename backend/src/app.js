const express = require("express");
const cors = require("cors");

const visitorRoutes = require("./routes/visitor.routes");
const adminRoutes = require("./routes/admin.routes");
const qrRoutes = require("./routes/qr.routes");
const verifyRoutes = require("./routes/verify.routes");

const app = express();

app.use(cors());
app.use(express.json());

app.use("/api/visitor", visitorRoutes);
app.use("/api/admin", adminRoutes);
app.use("/api/qr", qrRoutes);
app.use("/api/security", verifyRoutes);

app.get("/", (req, res) => {
  res.send("Backend running");
});

module.exports = app;
