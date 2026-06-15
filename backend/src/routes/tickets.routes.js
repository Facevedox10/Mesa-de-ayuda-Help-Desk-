const express = require("express");

const router = express.Router();

const {
  obtenerTickets,
  obtenerTicketPorId,
  crearTicket,
  actualizarEstadoTicket
} = require("../controllers/tickets.controller");

router.get("/:id", obtenerTicketPorId);

router.get("/", obtenerTickets);

router.post("/", crearTicket);

router.put("/:id", actualizarEstadoTicket);

module.exports = router;