// app.js
const express = require("express");
const initData = require("./init/initData");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());


app.use("/api/auth", require("./routes/auth.routes"));
app.use("/api/users", require("./routes/user.routes"));
app.use("/api/contacts", require("./routes/contact.routes"));
app.use("/api/interactions", require("./routes/interaction.routes"));

initData();

module.exports = app;
