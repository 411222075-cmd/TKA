import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function Video() {
  const [videos, setVideos] = useState([]);
  const [selectedMapel, setSelectedMapel] = useState(null);
  const [catatan, setCatatan] = useState({});
  const navigate = useNavigate();

  const mapelList = ["Matematika", "Bahasa Indonesia", "IPA"];

  const mapelIcon = {
    Matematika: "➗",
    "Bahasa Indonesia": "📖",
    IPA: "🔬"
  };

  const mapelColor = {
    Matematika: { bg: "#fff7ed", icon: "#ff9800" },
    "Bahasa Indonesia": { bg: "#eff6ff", icon: "#3b82f6" },
    IPA: { bg: "#f0fdf4", icon: "#22c55e" }
  };

  useEffect(() => {
    fetch("http://localhost:5000/api/video")
      .then(res => res.json())
      .then(data => setVideos(data))
      .catch(err => console.log(err));

    const saved = JSON.parse(localStorage.getItem("catatan")) || {};
    setCatatan(saved);
  }, []);

  const handleCatatan = (id, value) => {
    const newData = { ...catatan, [id]: value };
    setCatatan(newData);
    localStorage.setItem("catatan", JSON.stringify(newData));
  };

  const grouped = videos.reduce((acc, curr) => {
    if (!acc[curr.mapel]) acc[curr.mapel] = [];
    acc[curr.mapel].push(curr);
    return acc;
  }, {});

  const totalVideo = videos.length;
  const totalDitonton = Object.keys(catatan).length;

  return (
    <div style={s.container}>

      {/* ===== SIDEBAR ===== */}
      <div style={s.sidebar}>
        <div style={s.brand}>
          <div style={s.brandIcon}></div>
          <span style={s.brandName}>EduPlay</span>
        </div>

        <nav style={s.nav}>
  <div
    style={s.navItem}
    onClick={() => navigate("/dashboard")}
  >
    Dashboard
  </div>

  <div
    style={s.navItem}
    onClick={() => navigate("/tryout")}
  >
    Soal Tryout
  </div>

  <div
    style={s.navItem}
    onClick={() => setSelectedMapel(null)}
  >
    Daftar Video
  </div>
</nav>
      </div>

      {/* ===== CONTENT ===== */}
      <div style={s.content}>

        {/* ===== HALAMAN UTAMA ===== */}
        {selectedMapel === null && (
          <>
            {/* Header */}
            <div style={s.heroBox}>
              <div style={s.heroText}>
                <h1 style={s.heroTitle}> Nonton Yuk Video Pembelajaran</h1>
                <p style={s.heroSub}>
                  Pilih mata pelajaran yang ingin dipelajari sebelum mengerjakan Tryout TKA.
                </p>
              </div>
            </div>

            {/* Stats */}
            <div style={s.statsRow}>
              <div style={s.statCard}>
                <div style={{ ...s.statIcon, background: "#fff7ed", color: "#ff9800" }}>▶</div>
                <div>
                  <p style={s.statLabel}>Total Video</p>
                  <p style={s.statValue}>{totalVideo}</p>
                  <p style={s.statNote}>video tersedia</p>
                </div>
              </div>
              <div style={s.statCard}>
                <div style={{ ...s.statIcon, background: "#eff6ff", color: "#3b82f6" }}>📚</div>
                <div>
                  <p style={s.statLabel}>Mata Pelajaran</p>
                  <p style={s.statValue}>{mapelList.length}</p>
                  <p style={s.statNote}>mapel tersedia</p>
                </div>
              </div>
              <div style={s.statCard}>
                <div style={{ ...s.statIcon, background: "#f0fdf4", color: "#22c55e" }}>👁</div>
                <div>
                  <p style={s.statLabel}>Video Ditonton</p>
                  <p style={s.statValue}>{totalDitonton}</p>
                  <p style={s.statNote}>video</p>
                </div>
              </div>
            </div>

            {/* Kartu Mapel */}
            <div style={s.mapelGrid}>
              {mapelList.map((mapel, i) => {
                const total = (grouped[mapel] || []).length;
                const color = mapelColor[mapel];
                return (
                  <div key={i} style={s.mapelCard} onClick={() => setSelectedMapel(mapel)}>
                    <div style={{ ...s.mapelIconBox, background: color.bg, color: color.icon }}>
                      {mapelIcon[mapel]}
                    </div>
                    <h3 style={{ ...s.mapelName, color: color.icon }}>{mapel}</h3>
                    <p style={s.mapelCount}>
                      {total > 0 ? `${total} Video tersedia` : "Belum ada video"}
                    </p>
                    <div style={s.progressBar}>
                      <div style={{ ...s.progressFill, background: color.icon, width: total > 0 ? "60%" : "0%" }} />
                    </div>
                    <button style={{ ...s.btnMulai, background: color.icon }}>
                      Mulai →
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Tips */}
            <div style={s.tipsBar}>
              <span style={s.tipsBadge}> Tips Belajar</span>
              <span style={s.tipsText}>
                Tonton video sampai selesai, catat poin penting, dan kerjakan tryout untuk menguji pemahamanmu!
              </span>
            </div>
          </>
        )}

        {/* ===== HALAMAN VIDEO ===== */}
        {selectedMapel !== null && (
          <div style={s.videoPage}>
            <h2 style={s.videoPageTitle}>{selectedMapel}</h2>

            {(grouped[selectedMapel] || []).length === 0 ? (
              <div style={s.emptyBox}>
                <p style={s.emptyText}>Belum ada video untuk {selectedMapel}</p>
              </div>
            ) : (
              (grouped[selectedMapel] || []).map(video => (
                <div key={video.id} style={s.videoCard}>
                  <h3 style={s.videoTitle}>{video.judul}</h3>
                  <iframe
                    width="100%"
                    height="240"
                    src={video.link}
                    title={video.judul}
                    allowFullScreen
                    style={s.iframe}
                  />
                  <label style={s.catatanLabel}> Catatan Materi</label>
                  <textarea
                    placeholder="Tulis catatan kamu di sini..."
                    value={catatan[video.id] || ""}
                    onChange={e => handleCatatan(video.id, e.target.value)}
                    style={s.textarea}
                  />
                </div>
              ))
            )}
          </div>
        )}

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
    background: "#fda204"
  },

  // --- Sidebar ---
  sidebar: {
    width: "200px",
    minHeight: "100vh",
    background: "#ebebeb",
    borderRight: "0.5px solid #2d26e9",
    display: "flex",
    flexDirection: "column",
    flexShrink: 0,
    position: "sticky",
    top: 0,
    height: "100vh"
  },
  brand: {
    display: "flex",
    alignItems: "center",
    gap: "8px",
    padding: "20px 20px 16px",
    borderBottom: "0.5px solid #f1f5f9"
  },
  brandIcon: {
    fontSize: "30px"
  },
  brandName: {
    fontSize: "25px",
    fontWeight: "700",
    color: "#ff9800"
  },
  nav: {
    padding: "12px 0",
    flex: 1
  },
  navItem: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "10px 20px",
    fontSize: "16px",
    color: "#64748b",
    cursor: "pointer",
    borderLeft: "2px solid transparent",
    borderRadius: "0 8px 8px 0",
    margin: "2px 8px 2px 0"
  },
  navActive: {
    background: "#fff7ed",
    color: "#ff9800",
    borderLeftColor: "#ff9800",
    fontWeight: "500"
  },
  navIcon: { fontSize: "15px" },
  sidebarFooter: {
    display: "flex",
    alignItems: "center",
    gap: "10px",
    padding: "16px 20px",
    borderTop: "0.5px solid #f1f5f9"
  },
  avatarCircle: {
    width: "34px",
    height: "34px",
    background: "#fff7ed",
    borderRadius: "50%",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "20px",
    flexShrink: 0
  },
  footerName: {
    fontSize: "12px",
    fontWeight: "500",
    color: "#1e293b",
    margin: 0
  },
  footerSub: {
    fontSize: "11px",
    color: "#94a3b8",
    margin: 0
  },

  // --- Content ---
  content: {
    flex: 1,
    padding: "24px 28px",
    background: "#fffbf0",
    minWidth: 0
  },

  // --- Hero ---
  heroBox: {
    background: "linear-gradient(135deg, #ffb347 0%, #ffcc33 100%)",
    borderRadius: "16px",
    padding: "24px 28px",
    marginBottom: "20px"
  },
  heroTitle: {
    fontSize: "20px",
    fontWeight: "700",
    color: "#7c3a00",
    margin: 0,
    marginBottom: "6px"
  },
  heroSub: {
    fontSize: "13px",
    color: "#92400e",
    margin: 0
  },

  // --- Stats ---
  statsRow: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "12px",
    marginBottom: "20px"
  },
  statCard: {
    background: "#fff",
    border: "0.5px solid #f1f5f9",
    borderRadius: "12px",
    padding: "14px 16px",
    display: "flex",
    alignItems: "center",
    gap: "12px"
  },
  statIcon: {
    width: "40px",
    height: "40px",
    borderRadius: "10px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "18px",
    flexShrink: 0
  },
  statLabel: {
    fontSize: "11px",
    color: "#94a3b8",
    margin: 0
  },
  statValue: {
    fontSize: "22px",
    fontWeight: "700",
    color: "#1e293b",
    margin: 0,
    lineHeight: 1.2
  },
  statNote: {
    fontSize: "11px",
    color: "#94a3b8",
    margin: 0
  },

  // --- Mapel Cards ---
  mapelGrid: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "16px",
    marginBottom: "20px"
  },
  mapelCard: {
    background: "#fff",
    border: "0.5px solid #f1f5f9",
    borderRadius: "16px",
    padding: "20px",
    textAlign: "center",
    cursor: "pointer",
    transition: "transform 0.15s"
  },
  mapelIconBox: {
    width: "56px",
    height: "56px",
    borderRadius: "16px",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    fontSize: "26px",
    margin: "0 auto 12px"
  },
  mapelName: {
    fontSize: "15px",
    fontWeight: "700",
    margin: 0,
    marginBottom: "4px"
  },
  mapelCount: {
    fontSize: "12px",
    color: "#94a3b8",
    margin: 0,
    marginBottom: "10px"
  },
  progressBar: {
    height: "5px",
    background: "#f1f5f9",
    borderRadius: "99px",
    marginBottom: "14px",
    overflow: "hidden"
  },
  progressFill: {
    height: "100%",
    borderRadius: "99px"
  },
  btnMulai: {
    padding: "8px 20px",
    border: "none",
    borderRadius: "8px",
    color: "#fff",
    fontSize: "13px",
    fontWeight: "500",
    cursor: "pointer"
  },

  // --- Bottom Row ---
  bottomRow: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "16px",
    marginBottom: "16px"
  },
  progressCard: {
    background: "#fff",
    border: "0.5px solid #f1f5f9",
    borderRadius: "14px",
    padding: "18px 20px"
  },
  progressTitle: {
    fontSize: "13px",
    fontWeight: "600",
    color: "#1e293b",
    margin: 0,
    marginBottom: "8px"
  },
  progressPct: {
    fontSize: "28px",
    fontWeight: "700",
    color: "#ff9800",
    margin: 0,
    marginBottom: "8px"
  },
  progressBarBig: {
    height: "8px",
    background: "#f1f5f9",
    borderRadius: "99px",
    marginBottom: "10px",
    overflow: "hidden"
  },
  progressFillBig: {
    height: "100%",
    width: "60%",
    background: "linear-gradient(90deg, #ff9800, #ffcc33)",
    borderRadius: "99px"
  },
  progressNote: {
    fontSize: "12px",
    color: "#94a3b8",
    margin: 0
  },
  motivCard: {
    background: "linear-gradient(135deg, #ff9800, #ffcc33)",
    borderRadius: "14px",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    justifyContent: "center"
  },
  motivQuote: {
    fontSize: "15px",
    fontWeight: "700",
    color: "#7c3a00",
    margin: 0,
    marginBottom: "8px",
    lineHeight: 1.4
  },
  motivSub: {
    fontSize: "12px",
    color: "#92400e",
    margin: 0
  },

  // --- Tips Bar ---
  tipsBar: {
    background: "#fff",
    border: "0.5px solid #f1f5f9",
    borderRadius: "10px",
    padding: "12px 16px",
    display: "flex",
    alignItems: "center",
    gap: "12px",
    fontSize: "13px"
  },
  tipsBadge: {
    background: "#fff7ed",
    color: "#ff9800",
    padding: "4px 10px",
    borderRadius: "6px",
    fontSize: "12px",
    fontWeight: "500",
    flexShrink: 0
  },
  tipsText: {
    color: "#64748b",
    flex: 1
  },

  // --- Video Page ---
  videoPage: {
    maxWidth: "720px",
    margin: "0 auto"
  },
  videoPageTitle: {
    fontSize: "18px",
    fontWeight: "700",
    color: "#1e293b",
    marginBottom: "16px"
  },
  emptyBox: {
    background: "#fff",
    borderRadius: "12px",
    padding: "40px",
    textAlign: "center"
  },
  emptyText: {
    color: "#94a3b8",
    fontSize: "14px"
  },
  videoCard: {
    background: "#fff",
    border: "0.5px solid #f1f5f9",
    borderRadius: "14px",
    padding: "18px",
    marginBottom: "16px"
  },
  videoTitle: {
    fontSize: "15px",
    fontWeight: "600",
    color: "#1e293b",
    marginBottom: "12px"
  },
  iframe: {
    borderRadius: "10px",
    marginBottom: "12px",
    display: "block"
  },
  catatanLabel: {
    fontSize: "12px",
    fontWeight: "500",
    color: "#64748b",
    display: "block",
    marginBottom: "6px"
  },
  textarea: {
    width: "100%",
    padding: "10px 12px",
    border: "0.5px solid #e2e8f0",
    borderRadius: "8px",
    fontSize: "13px",
    color: "#334155",
    resize: "vertical",
    outline: "none",
    boxSizing: "border-box",
    minHeight: "80px"
  }
};

export default Video;