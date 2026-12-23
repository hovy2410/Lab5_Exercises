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

let todos = [
  { id: 1, title: 'Học Express cơ bản', done: true },
  { id: 2, title: 'Cài đặt Postman để test API', done: true },
  { id: 3, title: 'Xây dựng ứng dụng React', done: false },
  { id: 4, title: 'Hoàn thành bài tập CRUD', done: false },
  { id: 5, title: 'Đẩy code lên GitHub', done: false }
];
let nextId = 6;

// GET /api/todos (Hỗ trợ lọc ?done=true/false và tìm kiếm ?q=...)
app.get('/api/todos', (req, res) => {
  let result = [...todos];
  const { done, q } = req.query;

  if (done !== undefined) {
    const isDone = done === 'true';
    result = result.filter(t => t.done === isDone);
  }

  if (q) {
    const keyword = q.toLowerCase();
    result = result.filter(t => t.title.toLowerCase().includes(keyword));
  }

  res.json(result);
});

app.listen(PORT, () => {
  console.log(`Server chạy tại http://localhost:${PORT}`);
});
