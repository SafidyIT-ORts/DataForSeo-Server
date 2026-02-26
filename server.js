require("dotenv").config();
const express = require("express");
const axios = require("axios");
const cors = require("cors");

const app = express();
app.use(express.json());
app.use(cors());

const dfs = axios.create({
  baseURL: "https://api.dataforseo.com/v3",
  auth: {
    username: process.env.DFS_LOGIN,
    password: process.env.DFS_PASSWORD,
  },
});

// ✅ Google Ads Search Volume
app.post("/search-volume", async (req, res) => {
  try {
    const { location_name, language_code, keywords } = req.body;

    const response = await dfs.post(
      "/keywords_data/google_ads/search_volume/live",
      [
        {
          location_name,
          language_code,
          keywords,
        },
      ]
    );

    res.json(response.data);
  } catch (err) {
    console.error("Search Volume Error:", err.response?.data || err.message);
    res.status(500).json(err.response?.data || { error: err.message });
  }
});

// ✅ Google Trends Explore
app.post("/google-trends", async (req, res) => {
  try {
    const { location_name, language_code, keywords, type, time_range } =
      req.body;

    const response = await dfs.post(
      "/keywords_data/google_trends/explore/live",
      [
        {
          location_name,
          language_code,
          keywords,
          type: type || "web",
          time_range: time_range || "past_12_months",
        },
      ]
    );

    res.json(response.data);
  } catch (err) {
    console.error("Google Trends Error:", err.response?.data || err.message);
    res.status(500).json(err.response?.data || { error: err.message });
  }
});

// ✅ DataForSEO Trends Explore
app.post("/dfs-trends", async (req, res) => {
  try {
    const { location_name, keywords, type, time_range } = req.body;

    const response = await dfs.post(
      "/keywords_data/dataforseo_trends/explore/live",
      [
        {
          location_name,
          keywords,
          type: type || "web",
          time_range: time_range || "past_12_months",
        },
      ]
    );

    res.json(response.data);
  } catch (err) {
    console.error("DFS Trends Error:", err.response?.data || err.message);
    res.status(500).json(err.response?.data || { error: err.message });
  }
});

// ✅ Trends Demography
app.post("/demography", async (req, res) => {
  try {
    const { location_name, keywords, type, time_range } = req.body;

    const response = await dfs.post(
      "/keywords_data/dataforseo_trends/demography/live",
      [
        {
          location_name,
          keywords,
          type: type || "web",
          time_range: time_range || "past_7_days",
        },
      ]
    );

    res.json(response.data);
  } catch (err) {
    console.error("Demography Error:", err.response?.data || err.message);
    res.status(500).json(err.response?.data || { error: err.message });
  }
});

// ✅ Subregion Interests
app.post("/subregion", async (req, res) => {
  try {
    const { location_name, keywords, type, time_range } = req.body;

    const response = await dfs.post(
      "/keywords_data/dataforseo_trends/subregion_interests/live",
      [
        {
          location_name,
          keywords,
          type: type || "web",
          time_range: time_range || "past_12_months",
        },
      ]
    );

    res.json(response.data);
  } catch (err) {
    console.error("Subregion Error:", err.response?.data || err.message);
    res.status(500).json(err.response?.data || { error: err.message });
  }
});

app.listen(process.env.PORT || 3000, () => {
  console.log("✅ DataForSEO Proxy running on port 3000");
});