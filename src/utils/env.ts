// Load environment variables from a .env file at the project root.
// This supports local configuration for base URLs, API endpoints, report folders, and browser settings.
import dotenv from 'dotenv';
import path from 'path';

const envFile = path.resolve(process.cwd(), '.env');
const result = dotenv.config({ path: envFile });

if (result.error && process.env.NODE_ENV !== 'production') {
  // Allow running without .env when using CI or default environment values.
  console.warn(`dotenv: no .env file found at ${envFile}, using environment variables only.`);
}
