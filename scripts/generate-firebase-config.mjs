import { existsSync, readFileSync, writeFileSync } from 'node:fs';
import { resolve } from 'node:path';

for (const localEnvPath of [resolve('.env.local'), resolve('.env')]) {
  if (!existsSync(localEnvPath)) continue;
  const lines = readFileSync(localEnvPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const match = line.match(/^\s*([A-Za-z_][A-Za-z0-9_]*)\s*=\s*(.*?)\s*$/);
    if (!match || match[1] in process.env) continue;

    let value = match[2];
    if (
      value.length >= 2 &&
      ((value.startsWith('"') && value.endsWith('"')) ||
        (value.startsWith("'") && value.endsWith("'")))
    ) {
      value = value.slice(1, -1);
    }
    process.env[match[1]] = value;
  }
}

const requiredVariables = [
  'FIREBASE_API_KEY',
  'FIREBASE_AUTH_DOMAIN',
  'FIREBASE_PROJECT_ID',
  'FIREBASE_STORAGE_BUCKET',
  'FIREBASE_MESSAGING_SENDER_ID',
  'FIREBASE_APP_ID'
];
const unconfiguredVariables = requiredVariables.filter(name => {
  const value = process.env[name]?.trim();
  return !value || value === 'replace-me';
});

if (unconfiguredVariables.length) {
  console.error(
    `Firebase config is missing or still has placeholders: ${unconfiguredVariables.join(', ')}. ` +
    'Copy .env.example to .env.local and set the Firebase client configuration.'
  );
  process.exit(1);
}

const firebaseConfig = {
  apiKey: process.env.FIREBASE_API_KEY,
  authDomain: process.env.FIREBASE_AUTH_DOMAIN,
  projectId: process.env.FIREBASE_PROJECT_ID,
  storageBucket: process.env.FIREBASE_STORAGE_BUCKET,
  messagingSenderId: process.env.FIREBASE_MESSAGING_SENDER_ID,
  appId: process.env.FIREBASE_APP_ID,
  ...(process.env.FIREBASE_DATABASE_URL
    ? { databaseURL: process.env.FIREBASE_DATABASE_URL }
    : {}),
  ...(process.env.FIREBASE_MEASUREMENT_ID
    ? { measurementId: process.env.FIREBASE_MEASUREMENT_ID }
    : {})
};
const generatedPath = resolve('src/environments/firebase-config.generated.ts');

writeFileSync(
  generatedPath,
  `export const firebaseConfig = ${JSON.stringify(firebaseConfig, null, 2)} as const;\n`,
  { mode: 0o600 }
);
console.log('Generated local Firebase config (values omitted).');
