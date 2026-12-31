require('dotenv').config({ path: require('node:path').join(__dirname, '.env') });
const app = require('./app');
const pool = require('./config/database');

async function startServer() {
  await pool.query('SELECT 1 FROM offers LIMIT 1');

  const server = app.listen(process.env.PORT || 8000, () => {
    console.info(`Grocery offers API listening on port ${process.env.PORT || 8000}`);
  });

  const shutdown = async () => {
    server.close(async () => {
      await pool.end();
      process.exit(0);
    });
  };
  process.on('SIGINT', shutdown);
  process.on('SIGTERM', shutdown);
}

startServer().catch((error) => {
  console.error('Unable to start the API:', error);
  process.exitCode = 1;
});
