import { scryptSync, randomBytes } from 'crypto';

// SQL Injection
const username = 'admin';
const queryString = 'SELECT * FROM Users WHERE username = ?';
const queryParams = [username];

// XSS
const userInput = '<script>alert("XSS");</script>';

const safeInput = userInput
  .replace(/&/g, '&amp;')
  .replace(/</g, '&lt;')
  .replace(/>/g, '&gt;')
  .replace(/"/g, '&quot;')
  .replace(/'/g, '&#39;');

const html = `<div>${safeInput}</div>`;

// Deserialización
function parseData(body: string): unknown {
  return JSON.parse(body);
}

// Credenciales
const config = {
  dbUsername: process.env.DB_USERNAME,
  dbPassword: process.env.DB_PASSWORD,
  apiKey: process.env.API_KEY,
};

// Protección de contraseñas
function hashPassword(password: string): string {
  const salt = randomBytes(16).toString('hex');
  const hash = scryptSync(password, salt, 64).toString('hex');

  return `${salt}:${hash}`;
}

console.log('Configuración de seguridad inicializada');

export {
  queryString,
  queryParams,
  html,
  parseData,
  config,
  hashPassword,
};
