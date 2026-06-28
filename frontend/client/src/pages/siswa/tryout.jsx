import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import bgImage from "../../assets/logo.sd.png";

function Tryout() {
  const navigate = useNavigate();
  const [jumlahSoal, setJumlahSoal] = useState(0);
  const [hover, setHover] = useState(false);

  useEffect(() => {
    fetch("/api/soal")
      .then(res => res.json())
      .then(data => setJumlahSoal(data.length))
      .catch(err => console.log(err));
  }, []);

  return (
    <div style={{
      height: "100vh",
      display: "flex",
      justifyContent: "center",
      alignItems: "center",
      backgroundImage: `url(${bgImage})`,
      backgroundSize: "contain",
      backgroundPosition: "center",
      position: "relative"
    }}>

      {/*  Overlay biar background pudar */}
      <div style={{
        position: "absolute",
        top: 0,
        left: 0,
        width: "100%",
        height: "100%",
        background: "rgba(0,0,0,0.5)" // atur 0.3 - 0.7 sesuai selera
      }} />

      {/* Card */}
      <div style={{
        position: "relative",
        background: "rgba(255,255,255,0.95)",
        padding: "40px",
        borderRadius: "15px",
        textAlign: "center",
        backdropFilter: "blur(5px)",
        boxShadow: "0 10px 30px rgba(0,0,0,0.3)"
      }}>
        <h1 style={{ marginBottom: "15px" }}>Tryout Ujian</h1>

        <p><strong>Jumlah soal:</strong> {jumlahSoal}</p>
        <p><strong>Waktu:</strong> 60 menit</p>

        <br />

        {/* Tombol keren */}
        <button
          onClick={() => navigate("/soal")}
          onMouseEnter={() => setHover(true)}
          onMouseLeave={() => setHover(false)}
          style={{
            background: "linear-gradient(135deg, #4facfe, #377376)",
            border: "Times New Roman",
            padding: "12px 30px",
            fontSize: "16px",
            color: "white",
            borderRadius: "25px",
            cursor: "pointer",
            transition: "0.3s",
            transform: hover ? "scale(1.05)" : "scale(1)",
            boxShadow: hover 
              ? "0 8px 20px rgba(0,0,0,0.3)" 
              : "0 4px 10px rgba(0,0,0,0.2)"
          }}
        >
          Mulai
        </button>
      </div>
    </div>
  );
}

export default Tryout;