const fs = require('node:fs');
const path = require('node:path');
const { Pool } = require('pg');

require('dotenv').config({ path: path.resolve(__dirname, '../.env') });

function connectionOptions(env) {
  const mode = (env.DB_MODE ?? 'local').trim().toLowerCase();
  if (env.VERCEL === '1' && mode !== 'supabase') {
    throw new Error('Set DB_MODE=supabase on Vercel.');
  }
  if (mode === 'local') {
    const ca = env.DATABASE_CA?.replace(/\\n/g, '\n');
    return {
      connectionString: env.LOCAL_DATABASE_URL || env.DATABASE_URL,
      ssl: env.DATABASE_SSL === 'true' ? { rejectUnauthorized: true, ca } : undefined,
    };
  }
  if (mode !== 'supabase') throw new Error('DB_MODE must be local or supabase.');

  const uri = env.SUPABASE_DATABASE_URL;
  let url;
  try {
    url = new URL(uri);
  } catch {
    throw new Error('Set SUPABASE_DATABASE_URL in backend/.env.');
  }
  if (!['postgres:', 'postgresql:'].includes(url.protocol) || !url.hostname ||
      !url.username || url.password || url.search || url.hash) {
    throw new Error('Supply a Supabase PostgreSQL URI without a password and no query or fragment.');
  }
  if (!env.SUPABASE_DB_PASSWORD) {
    throw new Error('Set SUPABASE_DB_PASSWORD in backend/.env.');
  }
  const ssl = { rejectUnauthorized: true };
  ssl.ca = env.SUPABASE_CA_FILE && env.VERCEL !== '1'
    ? fs.readFileSync(env.SUPABASE_CA_FILE, 'utf8')
    : fs.readFileSync(path.join(__dirname, 'supabase-root.crt'), 'utf8');
  return {
    host: url.hostname,
    port: Number(url.port || 5432),
    user: decodeURIComponent(url.username),
    database: decodeURIComponent(url.pathname.slice(1)),
    password: env.SUPABASE_DB_PASSWORD,
    ssl,
  };
}

const pool = new Pool({
  max: process.env.VERCEL === '1' ? 3 : 10,
  connectionTimeoutMillis: 5000,
  idleTimeoutMillis: process.env.VERCEL === '1' ? 5000 : 30000,
  ...connectionOptions(process.env),
});

pool.on('error', (error) => {
  console.error('Unexpected PostgreSQL pool error:', error);
});

module.exports = pool;
