require("dotenv").config();
const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(cors());
app.use(express.json());

/* ================= HASH SCAN ================= */
app.post("/scan-hash", async (req, res) => {
  try {
    const { hash } = req.body;

    const vtRes = await axios.get(
      `https://www.virustotal.com/api/v3/files/${hash}`,
      {
        headers: { "x-apikey": process.env.VT_API_KEY }
      }
    );

    return res.json({
      success: true,
      stats: vtRes.data.data.attributes.last_analysis_stats
    });

  } catch (err) {
    return res.status(200).json({
      success: false,
      message: "VirusTotal API error or rate limit"
    });
  }
});

/* ================= URL SCAN ================= */
app.post("/scan-url", async (req, res) => {
  try {
    const { url } = req.body;

    // Submit URL
    const submit = await axios.post(
      "https://www.virustotal.com/api/v3/urls",
      new URLSearchParams({ url }),
      {
        headers: {
          "x-apikey": process.env.VT_API_KEY,
          "content-type": "application/x-www-form-urlencoded"
        }
      }
    );

    const analysisId = submit.data.data.id;

    // Wait (FREE API needs more time)
    await new Promise(r => setTimeout(r, 6000));

    const result = await axios.get(
      `https://www.virustotal.com/api/v3/analyses/${analysisId}`,
      {
        headers: { "x-apikey": process.env.VT_API_KEY }
      }
    );

    return res.json({
      success: true,
      stats: result.data.data.attributes.stats
    });

  } catch (err) {
    return res.status(200).json({
      success: false,
      message: "URL scan failed (rate limit or timeout)"
    });
  }
});

/* ================= SERVER ================= */
const PORT = process.env.PORT || 4000;
app.listen(PORT, () =>
  console.log(`Server running on port ${PORT}`)
);
