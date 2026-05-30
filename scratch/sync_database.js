/**
 * Supabase Database Sync and Migration Utility Script
 * -------------------------------------------------------------
 * This script automates the synchronization between your local codebase
 * and your remote live Supabase database.
 * 
 * It will:
 * 1. Read your schema_update_v3.sql migration file.
 * 2. Prompt you to enter your Supabase Database Password.
 * 3. Connect directly to your AWS database pooler.
 * 4. Execute all queries (create tables, enable RLS, seed daylight colors, setup storage RLS policies).
 * 
 * Running the Script:
 * -------------------
 * Open your terminal in the project directory and run:
 * node scratch/sync_database.js
 */

const fs = require('fs');
const path = require('path');
const readline = require('readline');
const { Client } = require('pg');

// Setup readline interface
const rl = readline.createInterface({
  input: process.stdin,
  output: process.stdout
});

console.log('\n\x1b[36m=================================================================\x1b[0m');
console.log('\x1b[36m   🎬 MOMEN AL-QRINAWI - SUPABASE DATABASE SYNCHRONIZER 🎬   \x1b[0m');
console.log('\x1b[36m=================================================================\x1b[0m\n');

// Read migration file
const sqlFilePath = path.join(__dirname, '..', 'schema_update_v3.sql');
let sqlContent = '';

try {
  sqlContent = fs.readFileSync(sqlFilePath, 'utf8');
  console.log('\x1b[32m✔ Successfully loaded schema_update_v3.sql migration script.\x1b[0m');
} catch (err) {
  console.error('\x1b[31m✖ Error loading schema_update_v3.sql file:\x1b[0m', err.message);
  process.exit(1);
}

// Read database URL from .env.local
const envFilePath = path.join(__dirname, '..', '.env.local');
let databaseUrlPattern = '';

try {
  const envContent = fs.readFileSync(envFilePath, 'utf8');
  const match = envContent.match(/DATABASE_URL="?([^"\n\r]+)"?/);
  if (match && match[1]) {
    databaseUrlPattern = match[1];
    console.log('\x1b[32m✔ Read database credentials from .env.local successfully.\x1b[0m');
  }
} catch (err) {
  console.warn('\x1b[33m⚠ Warning: Could not read .env.local file. Will request full connection details.\x1b[0m');
}

// Ask for password
rl.question('\n🔑 Please enter your Supabase Database Password: ', (password) => {
  if (!password) {
    console.log('\x1b[31m✖ Password cannot be empty!\x1b[0m');
    rl.close();
    process.exit(1);
  }

  let connectionString = '';
  if (databaseUrlPattern) {
    // Replace placeholder password
    connectionString = databaseUrlPattern.replace('[YOUR-PASSWORD]', encodeURIComponent(password));
  } else {
    // Fallback direct connection
    connectionString = `postgresql://postgres.vhtvajmlodsetbtzowhz:${encodeURIComponent(password)}@aws-1-ap-southeast-2.pooler.supabase.com:6543/postgres?pgbouncer=true`;
  }

  console.log('\n\x1b[33m⚡ Connecting to live Supabase PostgreSQL database...\x1b[0m');

  const client = new Client({
    connectionString: connectionString,
    ssl: { rejectUnauthorized: false }
  });

  client.connect()
    .then(async () => {
      console.log('\x1b[32m✔ Connected successfully to Supabase DB.\x1b[0m');
      console.log('⚡ Executing migration scripts, please wait...\n');
      
      try {
        await client.query(sqlContent);
        console.log('\x1b[32m✔ SUCCESS: Database schema, tables, and settings updated successfully!\x1b[0m');
        console.log('\x1b[32m✔ Daylight mode default colors (#FAF8F5, #1A1614, #8E7544) applied live.\x1b[0m');
        console.log('\x1b[32m✔ Homepage sections, featured works, and independent Hero controls successfully enabled.\x1b[0m');
      } catch (queryErr) {
        console.error('\x1b[31m✖ Query execution error:\x1b[0m', queryErr.message);
        console.log('\n\x1b[33m💡 Tip: You can also copy the contents of schema_update_v3.sql and run it directly in your Supabase SQL Editor.\x1b[0m');
      } finally {
        await client.end();
        rl.close();
      }
    })
    .catch((connErr) => {
      console.error('\x1b[31m✖ Failed to connect to Supabase DB:\x1b[0m', connErr.message);
      console.log('\x1b[33m💡 Double-check that your password is correct and has no special unescaped characters.\x1b[0m');
      rl.close();
    });
});
