/* eslint-env node */

import { config } from "dotenv";
config({
  path: `.env.${process.env.NODE_ENV || 'development'}.local`
});

// Ensure process is defined (works in Node.js)
export const { PORT, NODE_ENV , DB_URI, JWT_SECRET, JWT_EXPIRES_IN} = process.env;