const pool = require("../db/connection");

const obtenerTickets = async (req, res) => {
  try {

    const [rows] = await pool.query(
      "SELECT * FROM tickets"
    );

    res.json(rows);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      mensaje: "Error al obtener tickets"
    });

  }
};

const crearTicket = async (req, res) => {

  try {

    const {
      nombre,
      correo,
      asunto,
      descripcion
    } = req.body;

    const [resultado] = await pool.query(
      `INSERT INTO tickets
      (nombre, correo, asunto, descripcion)
      VALUES (?, ?, ?, ?)`,
      [nombre, correo, asunto, descripcion]
    );

    res.status(201).json({
      mensaje: "Ticket creado correctamente",
      id: resultado.insertId
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      mensaje: "Error al crear ticket"
    });

  }

};

module.exports = {
  obtenerTickets,
  crearTicket
};