const express = require('express');
const fs = require('fs');
const status = require('express-status-monitor'); // Make sure this package is installed

const app = express();
app.use(status());

app.get("/", (req, res) => {
  const stream = fs.createReadStream("file.txt", "utf-8");
  // ... (rest of your routing logic)
});

const PORT = 5050;
app.listen(PORT, () => {
  console.log(`Server is running at http://localhost:${PORT}`);
});