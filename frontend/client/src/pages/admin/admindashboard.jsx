import { useNavigate } from "react-router-dom";
import { useEffect, useState } from "react";
import { Bar } from "react-chartjs-2";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
} from "chart.js";

ChartJS.register(BarElement, CategoryScale, LinearScale, Tooltip, Legend);

function AdminDashboard() {
  const navigate = useNavigate();
  const [dataHasil, setDataHasil] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/hasil")
      .then(res => res.json())
      .then(data => setDataHasil(data))
      .catch(err => console.log(err));
  }, []);

  const sorted = [...dataHasil].sort((a, b) => b.nilai - a.nilai);
  const nilaiTertinggi = sorted[0]?.nilai || 0;
  const nilaiTerendah = sorted[sorted.length - 1]?.nilai || 0;
  const jumlahSiswa = dataHasil.length;
  const rataRata =
    dataHasil.reduce((acc, curr) => acc + curr.nilai, 0) / dataHasil.length || 0;

  const dataSiswa = dataHasil.filter(item => item.username !== "admin");
  const sortedChart = [...dataSiswa].sort((a, b) => b.nilai - a.nilai);

  const chartAnalisis = {
    labels: ["Tertinggi", "Terendah", "Rata-rata"],
    datasets: [
      {
        label: "Analisis Nilai",
        data: [nilaiTertinggi, nilaiTerendah, parseFloat(rataRata.toFixed(1))],
        backgroundColor: ["#6366f1", "#f43f5e", "#f59e0b"],
        borderRadius: 4,
        borderSkipped: false,
      }
    ]
  };

  const chartData = {
    labels: sortedChart.map(item => item.username),
    datasets: [
      {
        label: "Nilai Siswa",
        data: sortedChart.map(item => item.nilai),
        backgroundColor: "#6366f1",
        borderRadius: 4,
        borderSkipped: false,
      }
    ]
  };

  const options = {
    responsive: true,
    plugins: {
      legend: { display: false }
    },
    scales: {
      y: {
        beginAtZero: true,
        max: 100,
        ticks: { stepSize: 20, font: { size: 11 }, color: "#94a3b8" },
        grid: { color: "#f1f5f9" }
      },
      x: {
        ticks: { font: { size: 11 }, color: "#94a3b8" },
        grid: { display: false }
      }
    }
  };

  const cards = [
    { label: "Total Siswa", value: jumlahSiswa, color: "#eff6ff", text: "#3b82f6" },
    { label: "Nilai Tertinggi", value: nilaiTertinggi, color: "#f0fdf4", text: "#22c55e" },
    { label: "Nilai Terendah", value: nilaiTerendah, color: "#fff1f2", text: "#f43f5e" },
    { label: "Rata-rata", value: rataRata.toFixed(1), color: "#fffbeb", text: "#f59e0b" },
  ];

  return (
    <div style={styles.container}>
      {/* SIDEBAR */}
      <div style={styles.sidebar}>
        <div style={styles.brand}>
          <p style={styles.brandName}>Administrator</p>
        </div>
        <nav style={styles.nav}>
          {[
            { label: "Dashboard", path: "/admin" },
            { label: "Kelola Soal", path: "/admin/soal" },
            { label: "Kelola Video", path: "/admin/video" },
            { label: "Nilai Siswa", path: "/admin/nilai" },
          ].map(item => (
            <p
              key={item.path}
              style={styles.menuItem}
              onClick={() => navigate(item.path)}
            >
              {item.label}
            </p>
          ))}
        </nav>
      </div>

      {/* CONTENT */}
      <div style={styles.content}>
        <div style={styles.pageHeader}>
          <h2 style={styles.pageTitle}>Dashboard Admin</h2>
          <p style={styles.pageSub}>Ringkasan data ujian siswa</p>
        </div>

        {/* CARDS */}
        <div style={styles.cards}>
          {cards.map(c => (
            <div key={c.label} style={styles.card}>
              <div style={{ ...styles.cardIcon, background: c.color, color: c.text }}>
                ■
              </div>
              <p style={styles.cardLabel}>{c.label}</p>
              <p style={styles.cardValue}>{c.value}</p>
            </div>
          ))}
        </div>

        {/* CHARTS */}
        <div style={styles.chartRow}>
          <div style={styles.chartBox}>
            <p style={styles.chartTitle}>Analisis Nilai</p>
            <Bar data={chartAnalisis} options={options} />
          </div>
          <div style={styles.chartBox}>
            <p style={styles.chartTitle}>Nilai Siswa</p>
            <Bar data={chartData} options={options} />
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    height: "100vh",
    fontFamily: "Times New Roman",
    background: "#f8fafc"
  },
  sidebar: {
    width: "200px",
    background: "#1a1f2e",
    color: "#e2e8f0",
    display: "flex",
    flexDirection: "column",
    flexShrink: 0,
  },
  brand: {
    padding: "10px",
    borderBottom: "0.5px solid rgba(255,255,255,0.08)",
    marginBottom: "8px"
  },
  brandLabel: {
    fontSize: "11px",
    letterSpacing: "0.1em",
    color: "#64748b",
    textTransform: "uppercase",
    marginBottom: "4px"
  },
  brandName: {
    fontSize: "25px",
    fontWeight: "600",
    color: "#f1f5f9"
  },
  nav: { padding: "4px 0" },
  menuItem: {
    padding: "9px 20px",
    fontSize: "17px",
    fontWeight: "500",
    color: "#94a3b8",
    cursor: "pointer",
    borderLeft: "2px solid transparent",
    margin: 0,
  },
  content: {
    flex: 1,
    padding: "20px",
    overflowY: "auto"
  },
  pageHeader: { marginBottom: "16px" },
  pageTitle: {
    fontSize: "32px",
    fontWeight: "700",
    color: "#1e293b",
    margin: 0
  },
  pageSub: {
    fontSize: "12px",
    color: "#94a3b8",
    marginTop: "2px"
  },
  cards: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "10px",
    marginBottom: "16px"
  },
  card: {
    background: "#fff",
    padding: "12px 14px",
    borderRadius: "8px",
    border: "0.5px solid #e2e8f0"
  },
  cardIcon: {
    width: "28px",
    height: "28px",
    borderRadius: "6px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    marginBottom: "8px",
    fontSize: "10px"
  },
  cardLabel: {
    fontSize: "13px",
    color: "#64748b",
    marginBottom: "4px"
  },
  cardValue: {
    fontSize: "20px",
    fontWeight: "500",
    color: "#1e293b",
    margin: 0
  },
  chartRow: {
    display: "flex",
    gap: "12px"
  },
  chartBox: {
    flex: 1,
    background: "#fff",
    border: "0.5px solid #e2e8f0",
    borderRadius: "8px",
    padding: "14px",
    minWidth: 0
  },
  chartTitle: {
    fontSize: "20px",
    fontWeight: "600",
    color: "#475569",
    marginBottom: "10px"
  }
};

export default AdminDashboard;