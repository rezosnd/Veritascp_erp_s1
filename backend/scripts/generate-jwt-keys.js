const { generateKeyPairSync } = require('crypto');
const fs = require('fs');
const path = require('path');

function b64(str) {
  return Buffer.from(str).toString('base64');
}

const { privateKey, publicKey } = generateKeyPairSync('rsa', {
  modulusLength: 2048,
  publicKeyEncoding: { type: 'spki', format: 'pem' },
  privateKeyEncoding: { type: 'pkcs8', format: 'pem' },
});

const privB64 = b64(privateKey);
const pubB64 = b64(publicKey);

console.log('PRIVATE_BASE64=' + privB64);
console.log('PUBLIC_BASE64=' + pubB64);

const envPath = path.join(__dirname, '..', '.env');
if (fs.existsSync(envPath)) {
  let env = fs.readFileSync(envPath, 'utf8');
  env = env.replace(/JWT_PRIVATE_KEY_BASE64=.*\n/, `JWT_PRIVATE_KEY_BASE64="${privB64}"\n`);
  env = env.replace(/JWT_PUBLIC_KEY_BASE64=.*\n/, `JWT_PUBLIC_KEY_BASE64="${pubB64}"\n`);
  fs.writeFileSync(envPath, env, 'utf8');
  console.log('Updated .env with new JWT keys');
} else {
  console.log('.env file not found at', envPath);
  console.log('Run the following lines in your .env:');
  console.log(`JWT_PRIVATE_KEY_BASE64="${privB64}"`);
  console.log(`JWT_PUBLIC_KEY_BASE64="${pubB64}"`);
}
