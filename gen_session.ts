import fs from 'fs';
import path from 'path';
import { StringSession } from 'telegram/sessions';
import { AuthKey } from 'telegram/crypto/AuthKey';

const sessionDir = path.join(process.cwd(), 'userbot-session');

function generate() {
  const dcId = fs.readFileSync(path.join(sessionDir, 'userbot-session%3AdcId'), 'utf8');
  const port = fs.readFileSync(path.join(sessionDir, 'userbot-session%3Aport'), 'utf8');
  const serverAddress = fs.readFileSync(path.join(sessionDir, 'userbot-session%3AserverAddress'), 'utf8');
  const authKeyRaw = fs.readFileSync(path.join(sessionDir, 'userbot-session%3AauthKey'), 'utf8');
  const authKey = Buffer.from(JSON.parse(authKeyRaw).data);

  const session = new StringSession('');
  // Set the internal fields
  (session as any)._dcId = Number(dcId);
  (session as any)._port = Number(port);
  (session as any)._serverAddress = serverAddress;
  (session as any)._authKey = new AuthKey();
  (session as any)._authKey.setKey(authKey);

  console.log('YOUR_STRING_SESSION:');
  console.log(session.save());
}

generate();
