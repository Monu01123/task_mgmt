const { execSync } = require('child_process');

process.env.DATABASE_URL = "file:./dev.db";

console.log('Setting DATABASE_URL and running prisma generate...');
try {
  execSync('npx prisma generate', { stdio: 'inherit', env: { ...process.env, DATABASE_URL: "file:./dev.db" } });
  console.log('Generation successful.');
} catch (error) {
  console.error('Generation failed:', error.message);
  process.exit(1);
}
