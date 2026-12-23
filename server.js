const express = require('express');
const cors = require('cors');

const app = express();
const PORT = 3000;

app.use(cors());
app.use(express.json());
app.use(express.static('public')); 

// 1. GET /api/health
app.get('/api/health', (req, res) => {
  res.json({
    status: 'ok',
    time: new Date().toISOString()
  });
});

// 2. GET /api/about
app.get('/api/about', (req, res) => {
  res.json({
    name: 'Hồ Ngọc Thúy Vy',
    studentId: '26560071',
    course: 'Tên môn học'
  });
});

app.listen(PORT, () => {
  console.log(`Server chạy tại http://localhost:${PORT}`);
});
