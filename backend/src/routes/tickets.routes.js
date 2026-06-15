const express = require("express");

const router = express.Router();

const {
  obtenerTickets,
  crearTicket
} = require("../controllers/tickets.controller");

router.get("/", obtenerTickets);

router.post("/", crearTicket);

module.exports = router;