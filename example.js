const express = require("express");
const autoCorsLite = require("./index.js"); // Use "auto-cors-lite" in your project

const app = express();

// Enable CORS for all origins
app.use(autoCorsLite());

// Or configure for specific origins
// app.use(autoCorsLite({
//   allowOrigins: ["https://myapp.com", "http://localhost:3000"],
//   allowCredentials: true
// }));

app.get("/api/data", (req, res) => {
  res.json({ 
    message: "Hello from auto-cors-lite!",
    timestamp: new Date().toISOString(),
    cors: "enabled"
  });
});

app.post("/api/data", (req, res) => {
  res.json({ 
    message: "POST request successful",
    received: req.body || {}
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`);
  console.log(`Test CORS: curl -i -X OPTIONS http://localhost:${PORT}/api/data -H "Origin: http://example.com"`);
});