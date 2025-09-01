const http = require('http');

const server = http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(`
    <!DOCTYPE html>
    <html>
    <head>
      <title>ExpressShop - Test</title>
    </head>
    <body style="font-family: Arial; padding: 20px; background: #1a1a1a; color: white;">
      <h1>🚀 ExpressShop - Servidor de Prueba</h1>
      <p>Si puedes ver este mensaje, el puerto 3000 está funcionando.</p>
      <p>Hora: ${new Date().toLocaleString()}</p>
      <a href="/test" style="color: #4CAF50;">Ir a página de prueba</a>
    </body>
    </html>
  `);
});

const PORT = 3000;
server.listen(PORT, () => {
  console.log(`✅ Servidor funcionando en http://localhost:${PORT}`);
});
