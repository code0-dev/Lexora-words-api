const express = require("express");
const cors = require("cors");
const fs = require("fs");
const app = express();
const PORT = 5000;

app.use(cors());

let words = [];
fs.readFile("words.json", "utf8", (err, data) => {
    if (err) {
        console.error("Failed to read words file:", err);
        return;
    }
    words = JSON.parse(data);
});

app.get("/words", (req, res) => {
    res.json(words);
});

app.listen(PORT, () => {
    console.log(`Server running on http://localhost:${PORT}`);
});