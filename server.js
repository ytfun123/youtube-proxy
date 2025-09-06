const express = require("express");
const fetch = require("node-fetch");
const app = express();

app.use(express.static("public"));

const PIPED_SERVER = "https://piped.kavin.rocks"; // безкоштовний Piped сервер

// Отримуємо топ відео за регіоном
app.get("/videos", async (req, res) => {
  const region = req.query.region || "US";
  try {
    const response = await fetch(`${PIPED_SERVER}/trending?region=${region}`);
    const data = await response.json();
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
