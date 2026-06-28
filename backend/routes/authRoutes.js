const express = require("express");
const router = express.Router();

// IMPORT DULU
const controller = require("../controllers/authController");

// DEBUG (setelah import)
console.log("UPDATE:", controller.updateSoal);

// ================= AUTH =================
router.post("/login", controller.login);
router.post("/register", controller.register);

// ================= SOAL =================
router.get("/soal", controller.getSoal);
router.post("/soal", controller.tambahSoal);
router.put("/soal/:id", controller.updateSoal); 
router.delete("/soal/:id", controller.hapusSoal);

// ================= VIDEO =================
router.get("/video", controller.getVideo);
router.post("/video", controller.tambahVideo);
router.delete("/video/:id", controller.hapusVideo);

// ================= NILAI =================
router.get("/hasil", controller.getSemuaHasil);
router.post("/hasil", controller.tambahHasil);

module.exports = router;