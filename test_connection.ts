import { TelegramClient } from 'telegram';
import { StringSession } from 'telegram/sessions';
import * as dotenv from 'dotenv';
dotenv.config();

const apiId = Number(process.env.USERBOT_API_ID);
const apiHash = process.env.USERBOT_API_HASH || '';

async function run() {
  console.log('Testing connection to Telegram...');
  const client = new TelegramClient(new StringSession(''), apiId, apiHash, {
    connectionRetries: 5,
    useWSS: true,
  });
  try {
    await client.connect();
    console.log('Successfully connected to Telegram!');
    process.exit(0);
  } catch (err) {
    console.error('Failed to connect:', err);
    process.exit(1);
  }
}

run();
