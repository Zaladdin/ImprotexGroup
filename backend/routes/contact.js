import { Router } from "express";
const router = Router();

// POST /api/contact  { name, email, subject, message }
router.post("/", async (req, res) => {
  const { name, email, subject, message } = req.body || {};

  if (!name || !email || !message) {
    return res.status(400).json({ ok: false, error: "Ad, e-poçt və mesaj tələb olunur." });
  }
  const emailOk = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
  if (!emailOk) {
    return res.status(400).json({ ok: false, error: "E-poçt ünvanı düzgün deyil." });
  }

  // TODO: nodemailer ilə e-poçt göndərişi (.env SMTP dəyərləri ilə).
  // Hazırda sadəcə log edirik ki, forma axını test oluna bilsin.
  console.log("[contact]", { name, email, subject: subject || "(mövzu yoxdur)", message });

  return res.json({ ok: true });
});

export default router;
