const express = require('express');
const app = express();

app.get('/', (req, res) => {
  res.send('Hello, Web Security Seminar! はじめてのWebサーバーです。');
});

app.listen(3000, () => {
  console.log('サーバーが起動しました！ http://localhost:3000 にアクセスしてください');
});