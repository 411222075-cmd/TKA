import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

function Soal() {
  const navigate = useNavigate();

  const [soalData, setSoalData] = useState([]);
  const [current, setCurrent] = useState(0);
  const [jawabanUser, setJawabanUser] = useState({});

  useEffect(() => {
    fetch("http://localhost:5000/api/soal")
      .then(res => res.json())
      .then(data => setSoalData(data))
      .catch(err => console.log(err));
  }, []);

  if (soalData.length === 0) return <p>Loading...</p>;

  const soal = soalData[current];

  const handleJawab = (opsi) => {
    setJawabanUser({
      ...jawabanUser,
      [current]: opsi
    });
  };

 const handleSubmit = async () => {
  let skor = 0;

  soalData.forEach((s, index) => {
    if (jawabanUser[index] === s.jawaban) {
      skor++;
    }
  });

  const nilai = Math.round((skor / soalData.length) * 100);

  const user = JSON.parse(localStorage.getItem("user"));

  try {
    await axios.post("http://localhost:5000/api/hasil", {
      username: user.username,
      nilai: nilai
    });

    console.log("Nilai berhasil disimpan");
  } catch (err) {
    console.log("Gagal simpan nilai", err);
  }

  localStorage.setItem(
    "hasil",
    JSON.stringify({
      nilai,
      skor,
      soalData,
      jawabanUser
    })
  );

  navigate("/hasil", {
    state: {
      nilai,
      skor,
      soalData,
      jawabanUser
    }
  });
};

  return (
    <div style={{
      display: "flex",
      height: "100vh",
      background: "linear-gradient(135deg, #ffb347, #ffcc33)"
    }}>

      {/* SIDEBAR */}
      <div style={{
        width: "240px",
        background: "#fff",
        padding: "20px",
        borderTopRightRadius: "15px",
        borderBottomRightRadius: "15px",
        boxShadow: "2px 0 10px rgba(0,0,0,0.1)"
      }}>
        <h4>Nomor Soal</h4>

        <div style={{
          display: "grid",
          gridTemplateColumns: "repeat(5,1fr)",
          gap: "10px",
          marginTop: "10px"
        }}>
          {soalData.map((_, i) => (
            <div
              key={i}
              onClick={() => setCurrent(i)}
              style={{
                width: "35px",
                height: "35px",
                borderRadius: "50%",
                display: "flex",
                justifyContent: "center",
                alignItems: "center",
                cursor: "pointer",
                fontWeight: "bold",
                background:
                  current === i
                    ? "#ff9800"
                    : jawabanUser[i]
                    ? "#4caf50"
                    : "#eee"
              }}
            >
              {i + 1}
            </div>
          ))}
        </div>
      </div>

      {/* CONTENT */}
      <div style={{ flex: 1, padding: "30px" }}>

        {/* TOP BAR */}
        <div style={{
          display: "flex",
          justifyContent: "space-between",
          marginBottom: "15px"
        }}>
          <button
            onClick={() => navigate("/dashboard")}
            style={{
              padding: "8px 14px",
              borderRadius: "8px",
              border: "1px solid #ccc",
              background: "#fff",
              cursor: "pointer"
            }}
          >
            ⬅ Dashboard
          </button>

          <span style={{ fontWeight: "bold" }}>
            Soal {current + 1} / {soalData.length}
          </span>
        </div>

        {/* CARD */}
        <div style={{
          background: "#fff",
          padding: "25px",
          borderRadius: "15px",
          boxShadow: "0 5px 20px rgba(0,0,0,0.1)"
        }}>
          <h3>Soal Nomor {current + 1}</h3>

          {soal.teks && (
            <p style={{ fontSize: "13px", lineHeight: "1.6" }}>
              {soal.teks}
            </p>
          )}

          {/* ✅ FIX GAMBAR */}
          {soal.gambar && (
            <img
              src={soal.gambar}   // 🔥 INI YANG DIPERBAIKI
              alt="gambar"
              style={{
                maxWidth: "300px",
                borderRadius: "8px",
                marginBottom: "10px"
              }}
            />
          )}

          <p style={{ fontSize: "14px", lineHeight: "1.5" }}>
            <b>{soal.pertanyaan}</b>
          </p>

          {[soal.opsi_a, soal.opsi_b, soal.opsi_c, soal.opsi_d]
            .filter(Boolean)
            .map((opsi, i) => (
              <div
                key={i}
                onClick={() => handleJawab(opsi)}
                style={{
                  padding: "8px",
                  fontSize: "13px",
                  border: "1px solid #ddd",
                  borderRadius: "8px",
                  marginBottom: "10px",
                  cursor: "pointer",
                  background:
                    jawabanUser[current] === opsi ? "#fff3e0" : "#fff"
                }}
              >
                {opsi}
              </div>
          ))}

          {/* NAV */}
          <div style={{
            marginTop: "20px",
            display: "flex",
            justifyContent: "space-between"
          }}>
            <button
              disabled={current === 0}
              onClick={() => setCurrent(current - 1)}
              style={{
                padding: "5px 10px",
                fontSize: "12px",
                borderRadius: "8px",
                border: "none",
                background: "#ff9800",
                color: "#fff",
                cursor: "pointer"
              }}
            >
              ⬅ Prev
            </button>

            {current === soalData.length - 1 ? (
              <button
                onClick={handleSubmit}
                style={{
                  padding: "8px 16px",
                  borderRadius: "8px",
                  border: "none",
                  background: "#4caf50",
                  color: "#fff",
                  cursor: "pointer"
                }}
              >
                Submit
              </button>
            ) : (
              <button
                onClick={() => setCurrent(current + 1)}
                style={{
                  padding: "8px 16px",
                  borderRadius: "8px",
                  border: "none",
                  background: "#ff9800",
                  color: "#fff",
                  cursor: "pointer"
                }}
              >
                Next ➡
              </button>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Soal;