const express = require("express");
const fetch = require("node-fetch");
const cors = require("cors");
const app = express();

app.use(cors());
app.use(express.static("public"));

const PIPED_SERVER = "https://pipedapi.kavin.rocks";

app.get("/videos", async (req, res) => {
  const region = req.query.region || "US";
  try {
    const response = await fetch(`${PIPED_SERVER}/trending?region=${region}`);
    const data = await response.json();

    if (!Array.isArray(data)) {
      console.error("Невірний формат даних від Piped:", data);
      return res.status(500).json({ error: "Невірний формат даних від Piped" });
    }

    res.json(data);
  } catch (err) {
    console.error(err);
    res.status(500).json({ error: "Не вдалося отримати відео" });
  }
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Сервер працює на порту ${PORT}`);
});
