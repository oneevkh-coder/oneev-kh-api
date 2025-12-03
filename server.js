const express = require('express');
const app = express();

app.use(express.json());

// Basic route to test
app.get('/', (req, res) => {
  res.json({ 
    message: '✅ Server is running!',
    timestamp: new Date().toISOString(),
    status: 'OK'
  });
});

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'healthy',
    uptime: process.uptime(),
    timestamp: new Date()
  });
});


app.get('/api/health-2', (req, res) => {
  res.json({ 
    status: 'healthy sss',
    uptime: process.uptime(),
    timestamp: new Date()
  });
});


// Test POST endpoint
app.post('/api/test', (req, res) => {
  res.json({ 
    message: 'POST request received',
    data: req.body,
    success: true
  });
});

const PORT = process.env.PORT || 3000;
app.listen(PORT, () => {
  console.log(`🚀 Server running at: http://localhost:${PORT}`);
  console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
});