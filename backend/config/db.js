const mysql = require("mysql2");

// konfigurasi database
const db = mysql.createPool({
  host: "127.0.0.1",
  user: "root",
  password: "",
  database: "belajar_sd",
  waitForConnections: true,
  connectionLimit: 10,
  queueLimit: 0
});

// TEST KONEKSI
db.getConnection((err, connection) => {
  if (err) {
    console.error(" Koneksi MySQL gagal:", err.message);
  } else {
    console.log("MySQL berhasil terkoneksi");
    connection.release();
  }
});

//  HANDLE ERROR GLOBAL
db.on("error", (err) => {
  console.error("MySQL Error:", err.message);

  if (err.code === "PROTOCOL_CONNECTION_LOST") {
    console.error("Koneksi database terputus");
  }
});

module.exports = db;