import crypto from 'node:crypto';

function getKey() {
  const secret = process.env.CAPSULE_SECRET || 'galaxy-2027-local-dev-secret-change-in-production-32chars';
  return crypto.createHash('sha256').update(secret).digest();
}

export function encryptMessage(plainText) {
  const iv = crypto.randomBytes(12);
  const cipher = crypto.createCipheriv('aes-256-gcm', getKey(), iv);
  let encrypted = cipher.update(plainText, 'utf8', 'base64');
  encrypted += cipher.final('base64');
  const authTag = cipher.getAuthTag().toString('base64');
  return {
    encryptedBody: encrypted,
    iv: iv.toString('base64'),
    authTag,
  };
}

export function decryptMessage(encryptedBody, ivBase64, authTagBase64) {
  const decipher = crypto.createDecipheriv(
    'aes-256-gcm',
    getKey(),
    Buffer.from(ivBase64, 'base64')
  );
  decipher.setAuthTag(Buffer.from(authTagBase64, 'base64'));
  let decrypted = decipher.update(encryptedBody, 'base64', 'utf8');
  decrypted += decipher.final('utf8');
  return decrypted;
}

export function generateAccessKey() {
  const seg = () => crypto.randomBytes(2).toString('hex').toUpperCase();
  return `G27-${seg()}-${seg()}-${seg()}`;
}

export function hashAccessKey(key) {
  return crypto.createHash('sha256').update(key.trim().toUpperCase()).digest('hex');
}
