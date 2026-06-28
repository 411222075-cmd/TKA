import { useLocation, useNavigate } from "react-router-dom";

function Hasil() {
  const location = useLocation();
  const navigate = useNavigate();

  let data = location.state;

  if (!data) {
    data = JSON.parse(localStorage.getItem("hasil")) || {};
  }

  const {
    nilai = 0,
    skor = 0,
    soalData = [],
    jawabanUser = {}
  } = data;

  const totalSoal = soalData.length;
  const jumlahBenar = skor;
  const jumlahSalah = totalSoal - jumlahBenar;

  return (
    <div style={styles.container}>

      {/* CARD HASIL */}
      <div style={styles.card}>
        <h1 style={{ marginBottom: "10px" }}>Hasil Ujian</h1>

        <div style={styles.summary}>
          <div>
            <p>Nilai</p>
            <h2>{nilai}</h2>
          </div>

          <div>
            <p style={{ color: "green" }}>Benar</p>
            <h3>{jumlahBenar}</h3>
          </div>

          <div>
            <p style={{ color: "red" }}>Salah</p>
            <h3>{jumlahSalah}</h3>
          </div>

          <div>
            <p>Total</p>
            <h3>{totalSoal}</h3>
          </div>
        </div>

        <button style={styles.btn} onClick={() => navigate("/dashboard")}>
          ⬅ Kembali ke Dashboard
        </button>
      </div>

      {/* DETAIL */}
      <div style={styles.detailBox}>
        <h3 style={{ marginBottom: "15px" }}> Detail Jawaban</h3>

        {soalData.length === 0 ? (
          <p>Tidak ada data</p>
        ) : (
          soalData.map((soal, index) => {
            const jawaban = jawabanUser[index];
            const benar = jawaban === soal.jawaban;

            return (
              <div
                key={index}
                style={{
                  ...styles.item,
                  borderLeft: benar ? "5px solid #4caf50" : "5px solid #f44336"
                }}
              >
                <p style={{ fontWeight: "bold" }}>
                  Soal {index + 1}
                </p>

                <p>{soal.pertanyaan}</p>

                <p>
                  Jawaban kamu:{" "}
                  <b>{jawaban || "Tidak dijawab"}</b>
                </p>

                {!benar && (
                  <p>
                    Jawaban benar:{" "}
                    <b style={{ color: "green" }}>
                      {soal.jawaban}
                    </b>
                  </p>
                )}

                <p style={{
                  fontWeight: "bold",
                  color: benar ? "green" : "red"
                }}>
                  {benar ? "✔ BENAR" : "✘ SALAH"}
                </p>
              </div>
            );
          })
        )}
      </div>

    </div>
  );
}

const styles = {
  container: {
    minHeight: "100vh",
    background: "linear-gradient(135deg, #ffb347, #ffcc33)",
    padding: "30px",
    display: "flex",
    flexDirection: "column",
    alignItems: "center"
  },

  card: {
    background: "#fff",
    padding: "25px",
    borderRadius: "15px",
    boxShadow: "0 8px 25px rgba(0,0,0,0.2)",
    width: "100%",
    maxWidth: "600px",
    textAlign: "center",
    marginBottom: "20px"
  },

  summary: {
    display: "flex",
    justifyContent: "space-around",
    marginTop: "15px",
    marginBottom: "20px"
  },

  btn: {
    padding: "10px 20px",
    borderRadius: "20px",
    border: "none",
    background: "#ff9800",
    color: "#fff",
    cursor: "pointer",
    fontSize: "14px"
  },

  detailBox: {
    background: "#fff",
    padding: "20px",
    borderRadius: "15px",
    width: "100%",
    maxWidth: "600px",
    boxShadow: "0 5px 20px rgba(0,0,0,0.1)"
  },

  item: {
    padding: "15px",
    marginBottom: "10px",
    borderRadius: "10px",
    background: "#fafafa"
  }
};

export default Hasil;