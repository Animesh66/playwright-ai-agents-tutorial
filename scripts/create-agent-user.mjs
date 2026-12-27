// Creates the test user for the AI agent, with the values from .env.mcp
import { readFileSync } from 'node:fs';
import { parseEnv } from 'node:util';

const { SHOP_EMAIL: email, SHOP_PASSWORD: password } = parseEnv(readFileSync('.env.mcp', 'utf8'));

const response = await fetch('http://localhost:3000/api/auth/register', {
  method: 'POST',
  headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ email, password, name: 'Test Agent', gender: 'other', dateOfBirth: '1990-01-01' }),
});

console.log(response.status, (await response.json()).message);
