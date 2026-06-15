const express = require("express");

const router = express.Router();

const {
  obtenerTickets,
  obtenerTicketPorId,
  crearTicket
} = require("../controllers/tickets.controller");

router.get("/:id", obtenerTicketPorId);

router.get("/", obtenerTickets);

router.post("/", crearTicket);

module.exports = router;