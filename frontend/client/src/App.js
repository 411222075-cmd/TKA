import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Login from "./pages/login";
import Register from "./pages/register";
import Tryout from "./pages/siswa/tryout";
import Video from "./pages/siswa/video";

// siswa
import Dashboard from "./pages/siswa/Dashboard";
import Soal from "./pages/siswa/soal";
import Hasil from "./pages/siswa/hasil";

// admin
import AdminDashboard from "./pages/admin/admindashboard";
import KelolaSoal from "./pages/admin/kelolasoal";
import KelolaVideo from "./pages/admin/kelolavideo";
import NilaiSiswa from "./pages/admin/nilaisiswa";

function App() {
  return (
    <Router>
      <Routes>
        {/* login */}
        <Route path="/" element={<Login />} />
        <Route path="/register" element={<Register />} />

        {/* siswa */}
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/soal" element={<Soal />} />
        <Route path="/hasil" element={<Hasil />} />
        <Route path="/tryout" element={<Tryout />} />
        <Route path="/video" element={<Video />} />

        {/* admin */}
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/soal" element={<KelolaSoal />} />
        <Route path="/admin/video" element={<KelolaVideo />} />
        <Route path="/admin/nilai" element={<NilaiSiswa />} />
      </Routes>
    </Router>
  );
}

export default App;