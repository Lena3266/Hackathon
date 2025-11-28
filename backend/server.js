const express = require('express');
const path = require('path');
const app = express();
const PORT = process.env.PORT || 3000;

// Serve static frontend (if built) from ../frontend/build
app.use(express.static(path.join(__dirname, '..', 'frontend', 'build')));

app.get('/api/health', (req, res) => {
  res.json({status: 'ok'});
});

// Fallback to index.html for SPA
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, '..', 'frontend', 'build', 'index.html'));
});

app.listen(PORT, () => console.log(`Server started on port ${PORT}`));
