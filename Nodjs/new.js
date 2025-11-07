const express = require('express');
const fs = require('fs');
const status = require('express-status-monitor');

const app = express();
app.use(status());

app.get("/", (req, res) => {
  const stream = fs.createReadStream("./file.txt", "utf-8");

  stream.on("error", (err) => {
    console.error("File read error:", err);
    if (err.code === 'ENOENT') {
      return res.status(404).send("File not found");
    } else if (err.code === 'EACCES') {
      return res.status(403).send("Access denied: permission error");
    } else {
      return res.status(500).send("Error reading file");
    }
  });

  stream.pipe(res);
});

const PORT = 5000;
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});
