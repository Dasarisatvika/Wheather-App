const express = require("express");
const axios = require("axios");
const cors = require("cors");
require("dotenv").config();

const app = express();
app.use(cors());
app.use(express.json());

const API_KEY = process.env.API_KEY;

// Weather route
app.get("/weather/:city", async (req, res) => {
  let city = req.params.city.trim();
  let country = req.query.country ? req.query.country.toUpperCase() : "IN"; // default to India
  const query = `${city},${country}`;

  try {
    // Current weather
    const currentRes = await axios.get(
      `https://api.openweathermap.org/data/2.5/weather?q=${query}&units=metric&appid=${API_KEY}`
    );

    // 5-day forecast
    const forecastRes = await axios.get(
      `https://api.openweathermap.org/data/2.5/forecast?q=${query}&units=metric&appid=${API_KEY}`
    );

    res.json({
      current: currentRes.data,
      forecast: forecastRes.data
    });

  } catch (error) {
    console.error(error.response?.data || error.message);
    res.status(500).json({ error: `City "${city}" not found or API error` });
  }
});

const PORT = process.env.PORT || 5000;
app.listen(PORT, () => console.log(`Server running on port ${PORT}`));
