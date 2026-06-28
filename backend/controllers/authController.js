const db = require('../config/db');

// ================= LOGIN =================
exports.login = (req, res) => {
  const { username, password } = req.body;

  const sql = "SELECT * FROM users WHERE username=? AND password=?";

  db.query(sql, [username, password], (err, result) => {
    if (err) return res.json({ message: "Error server" });

    if (result.length > 0) {
      res.json({
        message: "Login berhasil",
        role: result[0].role,
        user: result[0]
      });
    } else {
      res.json({ message: "Login gagal" });
    }
  });
};

// ================= REGISTER =================
exports.register = (req, res) => {
  const { username, password } = req.body;

  const check = "SELECT * FROM users WHERE username=?";
  db.query(check, [username], (err, result) => {
    if (result.length > 0) {
      return res.json({ message: "Username sudah ada" });
    }

    const insert = "INSERT INTO users (username, password, role) VALUES (?, ?, 'siswa')";
    db.query(insert, [username, password], (err) => {
      if (err) return res.json({ message: "Gagal register" });

      res.json({ message: "Register berhasil" });
    });
  });
};

// ================= GET SOAL =================
exports.getSoal = (req, res) => {
  db.query("SELECT * FROM soal", (err, result) => {
    if (err) return res.json([]);
    res.json(result);
  });
};

// ================= TAMBAH SOAL =================
 exports.tambahSoal = (req, res) => {
  console.log("DATA DITERIMA:", req.body);

  const {
    teks,
    pertanyaan,
    a,
    b,
    c,
    d,
    jawaban,
    gambar,
    mapel
  } = req.body;

  const sql = `
    INSERT INTO soal
    (teks, pertanyaan, opsi_a, opsi_b, opsi_c, opsi_d, jawaban, gambar, mapel)
    VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)
  `;

  db.query(
    sql,
    [teks, pertanyaan, a, b, c, d, jawaban, gambar, mapel],
    (err, result) => {
      if (err) {
        console.log("MYSQL ERROR:", err);

        return res.json({
          message: "Gagal tambah soal",
          error: err.message
        });
      }

      console.log("BERHASIL INSERT:", result);

      res.json({
        message: "Berhasil tambah soal"
      });
    }
  );
};

// ================= HAPUS SOAL =================
exports.hapusSoal = (req, res) => {
  const { id } = req.params;

  db.query("DELETE FROM soal WHERE id=?", [id], (err) => {
    if (err) return res.json({ message: "Gagal hapus" });
    res.json({ message: "Berhasil hapus" });
  });
};

// ================= GET VIDEO =================
exports.getVideo = (req, res) => {
  db.query("SELECT * FROM video", (err, result) => {
    if (err) return res.json([]);
    res.json(result);
  });
};

// ================= TAMBAH VIDEO =================
exports.tambahVideo = (req, res) => {
  const { mapel, judul, link } = req.body;

  const sql = "INSERT INTO video (mapel, judul, link) VALUES (?, ?, ?)";

  db.query(sql, [mapel, judul, link], (err) => {
    if (err) return res.json({ message: "Gagal tambah video" });
    res.json({ message: "Berhasil tambah video" });
  });
};

// ================= HAPUS VIDEO =================
exports.hapusVideo = (req, res) => {
  const { id } = req.params;

  db.query("DELETE FROM video WHERE id=?", [id], (err) => {
    if (err) return res.json({ message: "Gagal hapus video" });
    res.json({ message: "Berhasil hapus video" });
  });
};

// ================= AMBIL HASIL =================
exports.getSemuaHasil = (req, res) => {
  db.query("SELECT * FROM hasil ORDER BY tanggal DESC", (err, result) => {
    if (err) return res.json([]);
    res.json(result);
  });
};

// ================= TAMBAH HASIL =================
exports.tambahHasil = (req, res) => {
  const { username, nilai } = req.body;

  const sql = "INSERT INTO hasil (username, nilai) VALUES (?, ?)";

  db.query(sql, [username, nilai], (err) => {
    if (err) return res.json({ message: "Gagal simpan nilai" });
    res.json({ message: "Nilai tersimpan" });
  });
};

// ================= UPDATE SOAL =================
exports.updateSoal = (req, res) => {
  const { id } = req.params;
  const { teks, pertanyaan, a, b, c, d, jawaban, gambar, mapel } = req.body;

  const sql = `
    UPDATE soal SET 
    teks=?, pertanyaan=?, opsi_a=?, opsi_b=?, opsi_c=?, opsi_d=?, jawaban=?, gambar=?, mapel=?
    WHERE id=?
  `;

  db.query(
    sql,
    [teks, pertanyaan, a, b, c, d, jawaban, gambar, mapel, id],
    (err) => {
      if (err) {
        console.log(err);
        return res.json({ message: "Gagal update soal" });
      }
      res.json({ message: "Berhasil update soal" });
    }
  );
};