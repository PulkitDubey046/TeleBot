const TelegramBot = require('node-telegram-bot-api');
const dotenv = require('dotenv');
const axios = require('axios');   

dotenv.config();

const TOKEN = process.env.BOT_TOKEN;

if (!TOKEN) {
  console.error("BOT_TOKEN is missing. Check your .env file.");
  process.exit(1);
}

const bot = new TelegramBot(TOKEN, { polling: true });

bot.on('message', (msg) => {
  const text = msg.text || '';
  console.log("Message received:", text);
  bot.sendMessage(msg.chat.id, "You said: " + text);
});

bot.onText(/\/start/, (msg) => {
  bot.sendMessage(msg.chat.id, "Hello! I am a bot. How can I help you?");
});

bot.onText(/\/help/, (msg) => {
  bot.sendMessage(msg.chat.id, "Commands: /start /help /joke");
});



bot.onText(/\/joke/, async (msg) => {
  try {
    const res = await axios.get('https://official-joke-api.appspot.com/random_joke');
    const { setup, punchline } = res.data;
    bot.sendMessage(msg.chat.id, `${setup}\n\n${punchline}`);
  } catch (err) {
    console.error(err);
    bot.sendMessage(msg.chat.id, "The joke machine coughed. Try again later.");
  }
});
