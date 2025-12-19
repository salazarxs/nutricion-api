const crypto = require('crypto');

// 1. Generamos 32 bytes de datos aleatorios criptográficamente seguros
const buffer = crypto.randomBytes(32);

// 2. Los convertimos a formato base64url
const secureSecret = buffer.toString('base64url');

console.log('Tu nueva clave segura es:');
console.log(secureSecret);