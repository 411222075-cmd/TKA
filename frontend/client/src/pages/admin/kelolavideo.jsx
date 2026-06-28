import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";

function KelolaVideo() {
  const navigate = useNavigate();
  const [videos, setVideos] = useState([]);
  const [editId, setEditId] = useState(null);
  const [search, setSearch] = useState("");
  

  const [form, setForm] = useState({
    mapel: "",
    judul: "",
    link: ""
  });

  // ================= LOAD DATA =================
  const getData = () => {
    fetch("http://localhost:5000/api/video")
      .then(res => res.json())
      .then(data => setVideos(data));
  };

  useEffect(() => {
    getData();
  }, []);

  // ================= HANDLE INPUT =================
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value
    });
  };

  // ================= CONVERT LINK =================
  const convertToEmbed = (url) => {
    try {
      const parsedUrl = new URL(url);

      if (parsedUrl.hostname.includes("youtube.com")) {
        const id = parsedUrl.searchParams.get("v");
        if (id) return `https://www.youtube.com/embed/${id}`;
      }

      if (parsedUrl.hostname === "youtu.be") {
        const id = parsedUrl.pathname.split("/")[1];
        return `https://www.youtube.com/embed/${id}`;
      }

      if (url.includes("embed/")) return url;

      return "";
    } catch {
      return "";
    }
  };

  // ================= TAMBAH / UPDATE =================
  const handleSubmit = () => {
    const embedLink = convertToEmbed(form.link);

    const url = editId
      ? `http://localhost:5000/api/video/${editId}`
      : "http://localhost:5000/api/video";

    const method = editId ? "PUT" : "POST";

    fetch(url, {
      method,
      headers: {
        "Content-Type": "application/json"
      },
      body: JSON.stringify({
        ...form,
        link: embedLink
      })
    }).then(() => {
      alert(editId ? "Video diupdate" : "Video ditambahkan");
      resetForm();
      getData();
    });
  };

  // ================= EDIT =================
  const handleEdit = (v) => {
    setForm({
      mapel: v.mapel,
      judul: v.judul,
      link: v.link
    });
    setEditId(v.id);
  };

  // ================= HAPUS =================
  const handleHapus = (id) => {
    fetch(`http://localhost:5000/api/video/${id}`, {
      method: "DELETE"
    }).then(() => getData());
  };

  // ================= RESET =================
  const resetForm = () => {
    setForm({
      mapel: "",
      judul: "",
      link: ""
    });
    setEditId(null);
  };

  // ================= FILTER =================
  // simple search filter (removed unused filterMapel)
  const filtered = videos.filter(v =>
    v.judul.toLowerCase().includes(search.toLowerCase())
  );

  return (
  <div style={styles.container}>

    {/* SIDEBAR */}
    <div style={styles.sidebar}>
      <div style={styles.sidebarBrand}>
        <p style={styles.brandName}>Admin</p>
      </div>

      <nav>
        <div
          style={styles.navItem}
          onClick={() => navigate("/admin")}
        >
          Dashboard
        </div>

        <div
          style={styles.navItem}
          onClick={() => navigate("/admin/soal")}
        >
          Kelola Soal
        </div>

        <div
          style={{
            ...styles.navItem,
            ...styles.navActive
          }}
        >
          Kelola Video
        </div>

        <div
          style={styles.navItem}
          onClick={() => navigate("/admin/nilai")}
        >
          Nilai Siswa
        </div>
      </nav>
    </div>

    <div style={styles.main}>

      <h2 style={styles.title}> Kelola Video Admin</h2>

        {/* FILTER */}
        <div style={styles.filterBox}>
          <input
            placeholder=" Cari video..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            style={styles.input}
          />

        </div>

        {/* FORM */}
        <div style={styles.card}>
          <h3>{editId ? "Edit Video" : "Tambah Video"}</h3>

          <input name="mapel" placeholder="Mapel" value={form.mapel} onChange={handleChange} style={styles.input}/>
          <input name="judul" placeholder="Judul Video" value={form.judul} onChange={handleChange} style={styles.input}/>
          <input name="link" placeholder="Link YouTube" value={form.link} onChange={handleChange} style={styles.input}/>

          <button onClick={handleSubmit} style={styles.btnTambah}>
            {editId ? "Update Video" : "Tambah Video"}
          </button>

          {editId && (
            <button onClick={resetForm} style={styles.btnCancel}>
              Batal Edit
            </button>
          )}
        </div>

        {/* LIST VIDEO */}
        {filtered.map((v) => (
          <div key={v.id} style={styles.card}>
            <h4>{v.mapel}</h4>
            <p>{v.judul}</p>

           <iframe
             title={v.judul}
              src={v.link}
              width="50%"
              height="300"
              allowFullScreen
          ></iframe>

            <br />

            <button onClick={() => handleEdit(v)} style={styles.btnEdit}>
              Edit
            </button>

            <button onClick={() => handleHapus(v.id)} style={styles.btnHapus}>
              Hapus
            </button>
          </div>
        ))}

      </div>
    </div>
  );
}

// ================= STYLE =================
const styles = {
sidebar: {
width: "200px",
minHeight: "100vh",
background: "#1a1f2e",
color: "#e2e8f0",
display: "flex",
flexDirection: "column",
flexShrink: 0
},

sidebarBrand: {
padding: "20px",
borderBottom: "1px solid rgba(255,255,255,0.08)"
},

brandLabel: {
fontSize: "12px",
color: "#94a3b8",
margin: 0
},

brandName: {
fontSize: "20px",
fontWeight: "bold",
color: "#fff",
marginTop: "5px"
},

navItem: {
padding: "12px 20px",
cursor: "pointer",
color: "#cbd5e1"
},

navActive: {
background: "#2d3748",
color: "#fff"
},

main: {
flex: 1,
padding: "20px"
},

 container: {
  display: "flex",
  minHeight: "100vh",
  fontFamily: "Times New Roman",
  background: "#f8fafc"
},
  btnBack: {
  background: "#397cc3",
  color: "#fffcfc",
  padding: "8px 12px",
  border: "none",
  borderRadius: "5px",
  cursor: "pointer",
  marginBottom: "12px"
},
  wrapper: {
  width: "100%",
  maxWidth: "700px",
  margin: "0 auto"
  },
  title: {
    textAlign: "center",
    marginBottom: "12px"
  },
  card: {
    background: "#fff",
    padding: "15px",
    borderRadius: "8px",
    marginBottom: "15px",
    boxShadow: "0 3px 10px rgba(0,0,0,0.1)"
  },
  input: {
    width: "90%",
    padding: "6px",
    marginBottom: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
    fontSize: "11px"
  },
  filterBox: {
    display: "flex",
    gap: "8px",
    marginBottom: "12px"
  },
  btnTambah: {
    background: "#3473cb",
    color: "white",
    padding: "8px",
    border: "none",
    borderRadius: "5px",
    width: "91%",
  },
  btnCancel: {
    background: "#7f8c8d",
    color: "white",
    padding: "8px",
    border: "none",
    borderRadius: "5px",
    marginTop: "5px",
    width: "100%"
  },
  btnEdit: {
    background: "#3498db",
    color: "white",
    padding: "5px",
    border: "none",
    marginRight: "5px",
    borderRadius: "5px"
  },
  btnHapus: {
    background: "#e74c3c",
    color: "white",
    padding: "5px",
    border: "none",
    borderRadius: "5px"
  }
};

export default KelolaVideo;