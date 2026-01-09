const TelegramBot = require("node-telegram-bot-api");

const TOKEN = "8580970826:AAELILu44ydJZ2d5-XuZsdtaxWrGK4HIn8k";
const WEB_APP_URL = "https://sweet-paletas-e76adc.netlify.app/";

const bot = new TelegramBot(TOKEN, { polling: true });

bot.onText(/\/start/, (msg) => {
  const chatId = msg.chat.id;

  const rulesText =
`👋 Добро пожаловать в игру «Крестики-нолики»!

📜 Правила:
— Ты играешь за ❌
— Бот играет за ⭕
— Побеждает тот, кто первым соберёт 3 в ряд
— ❌ — зелёный
— ⭕ — синий

👇 Нажми кнопку ниже, чтобы начать игру`;

  bot.sendMessage(chatId, rulesText, {
    reply_markup: {
      inline_keyboard: [[
        {
          text: "🎮 Играть",
          web_app: { url: WEB_APP_URL }
        }
      ]]
    }
  });
});
