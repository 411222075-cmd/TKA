import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";

function KelolaSoal() {
  const navigate = useNavigate();
  const [soalData, setSoalData] = useState([]);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");

  const [form, setForm] = useState({
    teks: "",
    pertanyaan: "",
    a: "", b: "", c: "", d: "",
    jawaban: "A",
    gambar: "",
    mapel: ""
  });

  const loadData = () => {
    fetch("http://localhost:5000/api/soal")
      .then(res => res.json())
      .then(data => {
        console.log("DATA SOAL:", data);
        setSoalData(data);
      });
  };

  useEffect(() => { loadData(); }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = () => {
    const url = editId
      ? `http://localhost:5000/api/soal/${editId}`
      : "http://localhost:5000/api/soal";
    const method = editId ? "PUT" : "POST";

    fetch(url, {
      method,
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(form)
    })
      .then(res => res.json())
      .then(data => {
        alert(JSON.stringify(data));
        if (
          data.message === "Berhasil tambah soal" ||
          data.message === "Berhasil update soal"
        ) {
          resetForm();
          loadData();
        }
      })
      .catch(err => alert("Gagal mengirim data: " + err.message));
  };

  const handleEdit = (s) => {
    setForm({
      teks: s.teks,
      pertanyaan: s.pertanyaan,
      a: s.opsi_a, b: s.opsi_b, c: s.opsi_c, d: s.opsi_d,
      jawaban: s.jawaban,
      gambar: s.gambar,
      mapel: s.mapel
    });
    setEditId(s.id);
  };

  const handleHapus = (id) => {
    if (!window.confirm("Hapus soal ini?")) return;
    fetch(`http://localhost:5000/api/soal/${id}`, { method: "DELETE" })
      .then(() => { alert("Soal dihapus"); loadData(); });
  };

  const resetForm = () => {
    setForm({ teks: "", pertanyaan: "", a: "", b: "", c: "", d: "", jawaban: "A", gambar: "", mapel: "" });
    setEditId(null);
  };

  const filtered = soalData.filter(s =>
    s.pertanyaan?.toLowerCase().includes(search.toLowerCase()) ||
    s.mapel?.toLowerCase().includes(search.toLowerCase())
  );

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
                ...(item.path === "/admin/soal" ? s.navActive : {})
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
          <span style={s.breadCurrent}>Kelola Soal</span>
        </div>

        <h2 style={s.pageTitle}>Kelola Soal Admin</h2>
       

        {/* Search */}
        <div style={s.searchWrap}>
          <span style={s.searchIcon}></span>
          <input
            placeholder="Cari soal ....."
            value={search}
            onChange={e => setSearch(e.target.value)}
            style={s.searchInput}
          />
        </div>

        {/* ===== FORM ===== */}
        <div style={s.card}>
          <h3 style={s.cardTitle}>{editId ? "Edit Soal" : "Tambah Soal Baru"}</h3>

          <label style={s.label}>Pertanyaan</label>
          <input
            name="pertanyaan"
            value={form.pertanyaan}
            onChange={handleChange}
            style={s.input}
          />

          <div style={s.grid2}>
            <div>
              <label style={s.label}>Opsi A</label>
              <input name="a"  value={form.a} onChange={handleChange} style={s.input} />
            </div>
            <div>
              <label style={s.label}>Opsi B</label>
              <input name="b" value={form.b} onChange={handleChange} style={s.input} />
            </div>
            <div>
              <label style={s.label}>Opsi C</label>
              <input name="c"  value={form.c} onChange={handleChange} style={s.input} />
            </div>
            <div>
              <label style={s.label}>Opsi D</label>
              <input name="d"  value={form.d} onChange={handleChange} style={s.input} />
            </div>
          </div>

          <div style={s.grid3}>
            <div>
              <label style={s.label}>Jawaban Benar</label>
              <select name="jawaban" value={form.jawaban} onChange={handleChange} style={s.input}>
                <option value="">Pilih jawaban yang benar</option>
                <option value="A">A</option>
                <option value="B">B</option>
                <option value="C">C</option>
                <option value="D">D</option>
              </select>
            </div>
            <div>
              <label style={s.label}>Gambar (Opsional)</label>
              <input name="gambar" placeholder="Tidak ada file dipilih" value={form.gambar} onChange={handleChange} style={s.input} />
            </div>
            <div>
              <label style={s.label}>Mata Pelajaran</label>
              <select name="mapel" value={form.mapel} onChange={handleChange} style={s.input}>
                <option value="">Pilih mapel</option>
                <option value="Matematika">Matematika</option>
                <option value="IPA">IPA</option>
                <option value="IPS">IPS</option>
                <option value="Bahasa Indonesia">Bahasa Indonesia</option>
              </select>
            </div>
          </div>

          <button onClick={handleSubmit} style={s.btnTambah}>
            {editId ? "Update Soal" : "Tambah Soal"}
          </button>
          {editId && (
            <button onClick={resetForm} style={s.btnCancel}>Batal Edit</button>
          )}
        </div>

        {/* ===== TABEL ===== */}
        <div style={s.card}>
          <h3 style={s.cardTitle}>Daftar Soal</h3>
          <div style={{ overflowX: "auto" }}>
            <table style={s.table}>
              <thead>
               <tr style={s.theadRow}>
                  <th style={{ ...s.th, width: "40px" }}>No</th>
                 <th style={{ ...s.th, width: "120px" }}>Gambar</th>
                  <th style={s.th}>Pertanyaan</th>
                  <th style={{ ...s.th, width: "100px" }}>Mapel</th>
                  <th style={{ ...s.th, width: "80px" }}>Jawaban</th>
                  <th style={{ ...s.th, width: "110px" }}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {filtered.length === 0 ? (
                  <tr>
                    <td colSpan={6} style={s.tdEmpty}>Tidak ada soal ditemukan</td>
                  </tr>
                ) : (
                  filtered.map((item, i) => (
                    <tr key={item.id} style={i % 2 !== 0 ? { background: "#f8fafc" } : {}}>
                      <td style={s.td}>{i + 1}</td>
                      <td style={s.td}>
                        {item.gambar ? (
                          <img src={item.gambar} alt="Gambar Soal" style={{ width: "100px", height: "auto" }} />
                        ) : (
                          "Tidak ada gambar"
                        )}
                      </td>
                      <td style={s.td}>{item.pertanyaan}</td>
                      <td style={s.td}>{item.mapel}</td>
                      <td style={s.td}>{item.jawaban}</td>
                      <td style={s.td}>
                        <button onClick={() => handleEdit(item)} style={s.btnEdit}>Edit</button>
                        <button onClick={() => handleHapus(item.id)} style={s.btnHapus}>Hapus</button>
                      </td>
                    </tr>
                  ))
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
    marginBottom: "10px"
  },
  brandLabel: {
    fontSize: "15px",
    letterSpacing: "0.1em",
    color: "#64748b",
    textTransform: "uppercase",
    margin: 0,
    marginBottom: "4px"
  },
  brandName: {
    fontSize: "25px",
    fontWeight: "600",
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
    fontSize: "11px",
    fontWeight: "500",
    color: "#94a3b8",
    margin: 0
  },
  footerSub: {
    fontSize: "11px",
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
    fontSize: "13px",
    color: "#94a3b8",
    margin: 0,
    marginBottom: "16px"
  },

  // --- Search ---
  searchWrap: {
    display: "flex",
    alignItems: "center",
    background: "#fff",
    border: "0.5px solid #e2e8f0",
    borderRadius: "8px",
    padding: "0 12px",
    marginBottom: "16px"
  },
  searchIcon: { fontSize: "14px", marginRight: "8px", color: "#94a3b8" },
  searchInput: {
    flex: 1,
    border: "none",
    outline: "none",
    padding: "10px 0",
    fontSize: "13px",
    color: "#1e293b",
    background: "transparent"
  },

  // --- Card ---
  card: {
    background: "#fff",
    border: "0.5px solid #e2e8f0",
    borderRadius: "10px",
    padding: "18px 20px",
    marginBottom: "16px"
  },
  cardTitle: {
    fontSize: "14px",
    fontWeight: "600",
    color: "#1e293b",
    margin: 0,
    marginBottom: "14px"
  },
  label: {
    fontSize: "12px",
    fontWeight: "500",
    color: "#475569",
    display: "block",
    marginBottom: "4px"
  },
  input: {
    width: "100%",
    padding: "8px 10px",
    border: "0.5px solid #e2e8f0",
    borderRadius: "6px",
    fontSize: "13px",
    color: "#1e293b",
    marginBottom: "12px",
    outline: "none",
    boxSizing: "border-box",
    background: "#fff"
  },
  grid2: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr",
    gap: "0 16px"
  },
  grid3: {
    display: "grid",
    gridTemplateColumns: "1fr 1fr 1fr",
    gap: "0 16px"
  },
  btnTambah: {
    width: "100%",
    padding: "10px",
    background: "#22c55e",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    fontSize: "13px",
    fontWeight: "500",
    cursor: "pointer",
    marginTop: "4px"
  },
  btnCancel: {
    width: "100%",
    padding: "10px",
    background: "#94a3b8",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    fontSize: "13px",
    cursor: "pointer",
    marginTop: "8px"
  },

  // --- Table ---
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
    padding: "24px",
    color: "#94a3b8",
    fontSize: "13px"
  },
  btnEdit: {
    background: "#eff6ff",
    color: "#3b82f6",
    border: "0.5px solid #bfdbfe",
    padding: "4px 10px",
    borderRadius: "5px",
    fontSize: "12px",
    cursor: "pointer",
    marginRight: "6px"
  },
  btnHapus: {
    background: "#fff1f2",
    color: "#f43f5e",
    border: "0.5px solid #fecdd3",
    padding: "4px 10px",
    borderRadius: "5px",
    fontSize: "12px",
    cursor: "pointer"
  }
};

export default KelolaSoal;