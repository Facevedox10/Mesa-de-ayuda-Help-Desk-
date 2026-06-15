const pool = require("./connection");

async function testConnection() {
  try {
    const [rows] = await pool.query(
      "SELECT NOW() as fecha_servidor"
    );

    console.log("Conexión exitosa");
    console.log(rows[0]);

  } catch (error) {
    console.error("Error de conexión:");
    console.error(error.message);
  }
}

testConnection();