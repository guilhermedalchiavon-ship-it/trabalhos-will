const http = require('http');
const controller = require('./controllers/tarefasController');

const servidor = http.createServer((req, res) => {
  if (req.method === 'POST' && req.url === '/tarefas') {
    return controller.criar(req, res);
  }
  res.writeHead(404, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ erro: 'Rota não encontrada' }));
});

servidor.listen(3000, () => console.log('API rodando em http://localhost:3000'));