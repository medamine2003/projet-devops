const express = require("express");
const cors = require("cors");

const app = express();

app.use(cors());

app.get("/", (req, res) => {
  res.json({ message: "API DevOps fonctionne !" });
});

app.listen(5000, () => {
  console.log("Serveur lancé sur port 5000");
});