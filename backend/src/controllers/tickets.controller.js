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

const obtenerTicketPorId = async (req, res) => {

  try {

    const { id } = req.params;

    const [rows] = await pool.query(
      "SELECT * FROM tickets WHERE id = ?",
      [id]
    );

    if (rows.length === 0) {
      return res.status(404).json({
        mensaje: "Ticket no encontrado"
      });
    }

    res.json(rows[0]);

  } catch (error) {

    console.error(error);

    res.status(500).json({
      mensaje: "Error al obtener ticket"
    });

  }

};

const actualizarEstadoTicket = async (req, res) => {

  try {

    const { id } = req.params;
    const { estado } = req.body;

    const [resultado] = await pool.query(
      "UPDATE tickets SET estado = ? WHERE id = ?",
      [estado, id]
    );

    if (resultado.affectedRows === 0) {
      return res.status(404).json({
        mensaje: "Ticket no encontrado"
      });
    }

    res.json({
      mensaje: "Estado actualizado correctamente"
    });

  } catch (error) {

    console.error(error);

    res.status(500).json({
      mensaje: "Error al actualizar ticket"
    });

  }

};

module.exports = {
  obtenerTickets,
  obtenerTicketPorId,
  crearTicket,
  actualizarEstadoTicket
};