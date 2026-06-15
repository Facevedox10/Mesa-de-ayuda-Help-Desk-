const express = require("express");

const ticketsRoutes = require("./src/routes/tickets.routes");

const app = express();

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    mensaje: "API Help Desk funcionando"
  });
});

app.use("/tickets", ticketsRoutes);

app.listen(3001, () => {
  console.log("Servidor corriendo en puerto 3001");
});