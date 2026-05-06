const express = require('express');
const path = require('path');
const app = express();
const DEFAULT_PORT = 4000;
const FALLBACK_PORT = 4001;
const PORT = Number(process.env.PORT) || DEFAULT_PORT;

app.use(express.static(path.join(__dirname, 'public')));

app.get('/', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

const startServer = (port) => {
  const srv = app.listen(port, '127.0.0.1');

  srv.on('listening', () => {
    const address = srv.address();
    const activePort = address && address.port ? address.port : port;
    console.log(`✅ الموقع يعمل على: http://localhost:${activePort}`);
  });

  srv.on('error', (err) => {
    if (err.code === 'EACCES' && port === DEFAULT_PORT) {
      console.warn(`⚠️ منفذ ${DEFAULT_PORT} غير متاح، أحاول الانتقال إلى ${FALLBACK_PORT}...`);
      startServer(FALLBACK_PORT);
      return;
    }

    console.error(err);
    process.exit(1);
  });
};

startServer(PORT);
