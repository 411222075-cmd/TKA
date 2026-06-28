import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function NilaiSiswa() {
  const navigate = useNavigate();
  const [data, setData] = useState([]);

  useEffect(() => {
    fetch("http://localhost:5000/api/hasil")
      .then((res) => res.json())
      .then((result) => setData(result))
      .catch((err) => console.log(err));
  }, []);

  const getNilaiColor = (nilai) => {
    if (nilai >= 80) return { bg: "#f0fdf4", text: "#16a34a", border: "#bbf7d0" };
    if (nilai >= 60) return { bg: "#fffbeb", text: "#d97706", border: "#fde68a" };
    return { bg: "#fff1f2", text: "#f43f5e", border: "#fecdd3" };
  };

  return (
    <div style={s.container}>

      {/* ===== SIDEBAR ===== */}
      <div style={s.sidebar}>
        <div style={s.sidebarBrand}>
          <p style={s.brandName}>Admin</p>
        </div>
        <nav>
          {[
            { label: "Dashboard",    path: "/admin" },
            { label: "Kelola Soal",  path: "/admin/soal" },
            { label: "Kelola Video", path: "/admin/video" },
            { label: "Nilai Siswa",  path: "/admin/nilai" },
          ].map(item => (
            <div
              key={item.path}
              onClick={() => navigate(item.path)}
              style={{
                ...s.navItem,
                ...(item.path === "/admin/nilai" ? s.navActive : {})
              }}
            >
              {item.label}
            </div>
          ))}
        </nav>
      </div>

      {/* ===== MAIN ===== */}
      <div style={s.main}>

        {/* Breadcrumb */}
        <div style={s.breadcrumb}>
          <span style={s.breadLink} onClick={() => navigate("/admin")}>Dashboard</span>
          <span style={s.breadSep}> / </span>
          <span style={s.breadCurrent}>Nilai Siswa</span>
        </div>

        <h2 style={s.pageTitle}>Data Nilai Siswa</h2>
        <p style={s.pageSub}>Rekap hasil ujian seluruh siswa dalam sistem.</p>

        {/* Stat Cards */}
        <div style={s.statsRow}>
          <div style={s.statCard}>
            <div style={{ ...s.statIcon, background: "#eff6ff", color: "#3b82f6" }}></div>
            <div>
              <p style={s.statLabel}>Total Siswa</p>
              <p style={s.statValue}>{data.length}</p>
            </div>
          </div>
          <div style={s.statCard}>
            <div style={{ ...s.statIcon, background: "#f0fdf4", color: "#22c55e" }}></div>
            <div>
              <p style={s.statLabel}>Nilai Tertinggi</p>
              <p style={s.statValue}>
                {data.length > 0 ? Math.max(...data.map(d => d.nilai)) : "-"}
              </p>
            </div>
          </div>
          <div style={s.statCard}>
            <div style={{ ...s.statIcon, background: "#fff1f2", color: "#f43f5e" }}></div>
            <div>
              <p style={s.statLabel}>Nilai Terendah</p>
              <p style={s.statValue}>
                {data.length > 0 ? Math.min(...data.map(d => d.nilai)) : "-"}
              </p>
            </div>
          </div>
          <div style={s.statCard}>
            <div style={{ ...s.statIcon, background: "#fffbeb", color: "#f59e0b" }}></div>
            <div>
              <p style={s.statLabel}>Rata-rata</p>
              <p style={s.statValue}>
                {data.length > 0
                  ? (data.reduce((a, b) => a + b.nilai, 0) / data.length).toFixed(1)
                  : "-"}
              </p>
            </div>
          </div>
        </div>

        {/* Tabel */}
        <div style={s.card}>
          <h3 style={s.cardTitle}>Daftar Nilai Siswa</h3>
          <div style={{ overflowX: "auto" }}>
            <table style={s.table}>
              <thead>
                <tr style={s.theadRow}>
                  <th style={{ ...s.th, width: "50px" }}>No</th>
                  <th style={s.th}>Nama Siswa</th>
                  <th style={{ ...s.th, width: "120px" }}>Nilai</th>
                  <th style={{ ...s.th, width: "200px" }}>Tanggal</th>
                  <th style={{ ...s.th, width: "120px" }}>Status</th>
                </tr>
              </thead>
              <tbody>
                {data.length === 0 ? (
                  <tr>
                    <td colSpan={5} style={s.tdEmpty}>Belum ada data nilai</td>
                  </tr>
                ) : (
                  data.map((item, index) => {
                    const color = getNilaiColor(item.nilai);
                    const status = item.nilai >= 80 ? "Lulus" : item.nilai >= 60 ? "Cukup" : "Perlu Bimbingan";
                    return (
                      <tr key={index} style={index % 2 !== 0 ? { background: "#f8fafc" } : {}}>
                        <td style={s.td}>{index + 1}</td>
                        <td style={{ ...s.td, fontWeight: "500", color: "#1e293b" }}>
                          {item.username}
                        </td>
                        <td style={s.td}>
                          <span style={{
                            background: color.bg,
                            color: color.text,
                            border: `0.5px solid ${color.border}`,
                            padding: "4px 12px",
                            borderRadius: "99px",
                            fontSize: "13px",
                            fontWeight: "600"
                          }}>
                            {item.nilai}
                          </span>
                        </td>
                        <td style={s.td}>
                          {new Date(item.tanggal).toLocaleString("id-ID")}
                        </td>
                        <td style={s.td}>
                          <span style={{
                            background: color.bg,
                            color: color.text,
                            border: `0.5px solid ${color.border}`,
                            padding: "4px 10px",
                            borderRadius: "6px",
                            fontSize: "12px",
                            fontWeight: "500"
                          }}>
                            {status}
                          </span>
                        </td>
                      </tr>
                    );
                  })
                )}
              </tbody>
            </table>
          </div>
        </div>

      </div>
    </div>
  );
}

// ===== STYLES =====
const s = {
  container: {
    display: "flex",
    minHeight: "100vh",
    fontFamily: "Times New Roman",
    background: "#f8fafc"
  },

  // --- Sidebar ---
  sidebar: {
    width: "200px",
    minHeight: "100vh",
    background: "#1a1f2e",
    color: "#e2e8f0",
    display: "flex",
    flexDirection: "column",
    flexShrink: 0,
    position: "sticky",
    top: 0,
    height: "100vh"
  },
  sidebarBrand: {
    padding: "20px",
    borderBottom: "0.5px solid rgba(255,255,255,0.08)",
    marginBottom: "8px"
  },
  brandLabel: {
    fontSize: "11px",
    letterSpacing: "0.1em",
    color: "#64748b",
    textTransform: "uppercase",
    margin: 0,
    marginBottom: "4px"
  },
  brandName: {
    fontSize: "25px",
    fontWeight: "500",
    color: "#f1f5f9",
    margin: 0
  },
  navItem: {
    padding: "9px 20px",
    fontSize: "17px",
    color: "#94a3b8",
    cursor: "pointer",
    borderLeft: "2px solid transparent"
  },
  navActive: {
    color: "#f1f5f9",
    background: "rgba(99,102,241,0.15)",
    borderLeftColor: "#6366f1"
  },
  sidebarFooter: {
    marginTop: "auto",
    padding: "16px 20px",
    borderTop: "0.5px solid rgba(255,255,255,0.08)"
  },
  footerLabel: {
    fontSize: "11x",
    fontWeight: "500",
    color: "#94a3b8",
    margin: 0
  },
  footerSub: {
    fontSize: "11x",
    color: "#64748b",
    margin: 0,
    marginTop: "2px"
  },

  // --- Main ---
  main: {
    flex: 1,
    padding: "24px 28px",
    minWidth: 0
  },
  breadcrumb: {
    fontSize: "12px",
    marginBottom: "8px",
    color: "#94a3b8"
  },
  breadLink: {
    color: "#6366f1",
    cursor: "pointer"
  },
  breadSep: { color: "#cbd5e1" },
  breadCurrent: { color: "#64748b" },
  pageTitle: {
    fontSize: "20px",
    fontWeight: "600",
    color: "#1e293b",
    margin: 0,
    marginBottom: "4px"
  },
  pageSub: {
    fontSize: "12",
    color: "#94a3b8",
    margin: 0,
    marginBottom: "11x"
  },

  // --- Stat Cards ---
  statsRow: {
    display: "grid",
    gridTemplateColumns: "repeat(4, 1fr)",
    gap: "10px",
    marginBottom: "16px"
  },
  statCard: {
    background: "#fff",
    border: "0.5px solid #e2e8f0",
    borderRadius: "10px",
    padding: "14px 16px",
    display: "flex",
    alignItems: "center",
    gap: "12px"
  },
  statIcon: {
    width: "38px",
    height: "38px",
    borderRadius: "9px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "17px",
    flexShrink: 0
  },
  statLabel: {
    fontSize: "11px",
    color: "#94a3b8",
    margin: 0,
    marginBottom: "2px"
  },
  statValue: {
    fontSize: "15",
    fontWeight: "600",
    color: "#1e293b",
    margin: 0,
    lineHeight: 1
  },

  // --- Card & Table ---
  card: {
    background: "#fff",
    border: "0.5px solid #e2e8f0",
    borderRadius: "10px",
    padding: "18px 20px"
  },
  cardTitle: {
    fontSize: "17px",
    fontWeight: "600",
    color: "#1e293b",
    margin: 0,
    marginBottom: "14px"
  },
  table: {
    width: "100%",
    borderCollapse: "collapse",
    fontSize: "13px"
  },
  theadRow: {
    background: "#f8fafc",
    borderBottom: "0.5px solid #e2e8f0"
  },
  th: {
    padding: "10px 12px",
    textAlign: "left",
    fontSize: "12px",
    fontWeight: "600",
    color: "#64748b",
    borderBottom: "0.5px solid #e2e8f0"
  },
  td: {
    padding: "10px 12px",
    color: "#334155",
    borderBottom: "0.5px solid #f1f5f9",
    fontSize: "13px"
  },
  tdEmpty: {
    textAlign: "center",
    padding: "28px",
    color: "#94a3b8",
    fontSize: "13px"
  }
};

export default NilaiSiswa;