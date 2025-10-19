const express = require('express');
const app = express();

require('./db'); 
const Url = require('./model/url'); 
const shortid = require('shortid');
const PORT = process.env.PORT
app.use(express.json());

app.get('/', (req, res) => {
  res.send("Welcome to URL Shortener Project");
});

app.post('/add', async (req, res) => {
  try {
    const originalUrl = req.body.originalUrl;
    if (!originalUrl) {
      return res.status(400).json({ error: "originalUrl cannot be empty" });
    }

    const shortId = shortid.generate();
    const savedData = new Url({ shortId, originalUrl });
    await savedData.save();
    return res.status(201).json(savedData);
  } catch (err) {
    console.error("Error saving URL:", err);
    return res.status(500).json({ error: "Server error", details: err.message });
  }
});

app.get('/:short_id', async (req, res) => {
  try {
    const shortId = req.params.short_id;
    if (!shortId) return res.status(400).json({ error: "short_id required" });

    const urlDoc = await Url.findOne({ shortId });

    if (!urlDoc) {
      return res.status(404).json({ error: "Short id not found" });
    }

    return res.redirect(urlDoc.originalUrl);

  } catch (err) {
    console.error("GET /:short_id error:", err);
    return res.status(500).json({ error: "Server error", details: err.message });
  }
});

app.listen(PORT, () => {
  console.log(`Server is running on ${PORT}...`);
});
