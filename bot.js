require("dotenv").config();
const { Telegraf, Markup } = require("telegraf");

const bot = new Telegraf(process.env.BOT_TOKEN);

bot.start((ctx) => {
  ctx.reply(
    "أهلًا بك في Taskora 🌙",
    Markup.inlineKeyboard([
      Markup.button.webApp("افتح التطبيق", process.env.MINI_APP_URL)
    ])
  );
});

bot.launch();

console.log("Bot is running...");