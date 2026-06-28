import { useState } from "react";
import { useNavigate } from "react-router-dom";
import bg from "../assets/sekolah.jpeg";

function Login() {
  const navigate = useNavigate();

  const [isRegister, setIsRegister] = useState(false);
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");


  const handleLogin = async () => {
    try {
      const response = await fetch("/api/login", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });

      const result = await response.json();

      if (result.message === "Login berhasil") {
        localStorage.setItem("role", result.role);
        localStorage.setItem("username", result.user.username);

        localStorage.setItem(
       "user",
       JSON.stringify(result.user)
    );

        if (result.role === "admin") {
          navigate("/admin");
        } else {
          navigate("/dashboard");
        }
      } else {
        alert("Login gagal");
      }
    } catch (err) {
      console.log(err);
      alert("Server error");
    }
  };

  
  const handleRegister = async () => {
    if (!username || !password || !confirmPassword) {
      alert("Isi semua field");
      return;
    }

    if (password !== confirmPassword) {
      alert("Password tidak sama");
      return;
    }

    try {
      const response = await fetch("/api/register", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password })
      });

      const result = await response.json();

      if (result.message === "Register berhasil") {
        alert("Berhasil daftar, silakan login");
        setIsRegister(false);
      } else {
        alert(result.message);
      }
    } catch (err) {
      console.log(err);
      alert("Server error");
    }
  };

  return (
    <div style={styles.container}>
      <div style={styles.overlay}></div>

      <div style={styles.card}>
        <h2>{isRegister ? "Register" : "Login"}</h2>

        <input
          style={styles.input}
          placeholder="Username"
          value={username}
          onChange={(e) => setUsername(e.target.value)}
        />

        <input
          style={styles.input}
          type="password"
          placeholder="Password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />

        {isRegister && (
          <input
            style={styles.input}
            type="password"
            placeholder="Konfirmasi Password"
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
          />
        )}

        <button
          style={styles.button}
          onClick={isRegister ? handleRegister : handleLogin}
        >
          {isRegister ? "Register" : "Login"}
        </button>

        <p style={styles.switch} onClick={() => setIsRegister(!isRegister)}>
          {isRegister
            ? "Sudah punya akun? Login"
            : "Belum punya akun? Register"}
        </p>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
    backgroundImage: `url(${bg})`,
    backgroundSize: "100%",
    backgroundPosition: "center",
    backgroundRepeat: "no-repeat",
    position: "relative"
  },

  overlay: {
    position: "absolute",
    width: "100%",
    height: "100%",
    background: "rgba(0,0,0,0.4)",
    backdropFilter: "blur(3px)"
  },

  card: {
    position: "relative",
    zIndex: 2,
    background: "rgba(255, 255, 255, 0.05)",
    backdropFilter: "blur(3px)",
    padding: "30px",
    borderRadius: "10px",
    width: "300px",
    textAlign: "center"
  },

  input: {
    width: "90%",
    padding: "10px",
    margin: "8px 0",
    borderRadius: "6px",
    border: "1px solid #cccccca1"
  },

  button: {
    width: "95%",
    padding: "10px",
    background: "#026523",
    color: "#fff",
    border: "none",
    borderRadius: "6px",
    cursor: "pointer"
  },

  switch: {
    marginTop: "10px",
    cursor: "pointer",
    color: "#fff"
  }
};

export default Login;