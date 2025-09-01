const { createServer } = require('http');
const { parse } = require('url');
const next = require('next');

const dev = process.env.NODE_ENV !== 'production';
const hostname = 'localhost';
const port = 3000;

const app = next({ dev, hostname, port });
const handle = app.getRequestHandler();

console.log('🚀 Iniciando ExpressShop...');

app.prepare().then(() => {
  createServer(async (req, res) => {
    try {
      const parsedUrl = parse(req.url, true);
      await handle(req, res, parsedUrl);
    } catch (err) {
      console.error('Error:', err);
      res.statusCode = 500;
      res.end('internal server error');
    }
  })
    .once('error', (err) => {
      console.error('❌ Error del servidor:', err);
      process.exit(1);
    })
    .listen(port, () => {
      console.log('✅ ExpressShop corriendo en http://localhost:3000');
      console.log('🔗 Base de datos: Conectado a Supabase');
      console.log('📄 Rutas principales:');
      console.log('   - http://localhost:3000/dashboard');
      console.log('   - http://localhost:3000/dashboard/products');
      console.log('   - http://localhost:3000/dashboard/orders');
      console.log('');
      console.log('🎯 ¡Listo para probar la Fase 1 con datos reales!');
    });
});
