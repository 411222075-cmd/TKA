import { useNavigate } from "react-router-dom";
import bgImage from "../../assets/kartun.png"; 

export default function Dashboard() {
  const navigate = useNavigate();

  return (


    <div style={styles.container}>
      <div style={styles.overlay}>
        <h1 style={styles.title}>Dashboard Siswa</h1>
        <p style={styles.subtitle}>Selamat datang! Pilih menu pembelajaran</p>
        

        <div style={styles.menu}>
          <div
            style={styles.card}
            onClick={() => navigate("/tryout")} 
          >
            <h2>Tryout</h2>
            <p>Latihan soal </p>
          </div>

          <div
            style={styles.card}
            onClick={() => navigate("/video")}
          >
            <h2> Video</h2>
            <p>Video Pembelajaran </p>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    backgroundImage: `url(${bgImage})`, // 
    backgroundSize: "cover",
    backgroundPosition: "center",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  overlay: {
    background: "rgba(0,0,0,0.6)",
    padding: "40px",
    borderRadius: "20px",
    textAlign: "center",
    color: "white",
    width: "80%",
    maxWidth: "700px",
  },

  title: {
    fontSize: "28px",
    marginBottom: "10px",
  },

  subtitle: {
    fontSize: "14px",
    marginBottom: "25px",
    color: "#ddd",
  },

  menu: {
    display: "flex",
    justifyContent: "center",
    gap: "20px",
    flexWrap: "wrap",
  },

  card: {
    background: "linear-gradient(135deg, #ff9800, #ff5722)",
    padding: "20px",
    borderRadius: "12px",
    width: "180px",
    cursor: "pointer",
    transition: "0.3s",
    boxShadow: "0 8px 20px rgba(0,0,0,0.3)",
  }
};