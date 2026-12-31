import TelegramBot from "node-telegram-bot-api";

const token = process.env.BOT_TOKEN;
const supportUrl = process.env.SUPPORT_URL || "https://t.me/YourSupportUsername";

if (!token) {
  console.error("BOT_TOKEN is missing");
  process.exit(1);
}

const bot = new TelegramBot(token, { polling: true });

const mainKeyboard = {
  inline_keyboard: [
    [
      { text: "🎁 کانفیگ رایگان", callback_data: "free_cfg" },
      { text: "🛒 خرید اشتراک", callback_data: "buy_plan" }
    ],
    [
      { text: "📊 وضعیت سرویس", callback_data: "status" },
      { text: "💬 پشتیبانی", url: supportUrl }
    ]
  ]
};

const backKeyboard = {
  inline_keyboard: [[{ text: "🔙 بازگشت به منو", callback_data: "main_menu" }]]
};

bot.onText(/\/start/, (msg) => {
  bot.sendMessage(
    msg.chat.id,
    "سلام به *Ariamehrvpn* خوش اومدید 👋\nیکی از گزینه‌های زیر رو انتخاب کنید:",
    { parse_mode: "Markdown", reply_markup: mainKeyboard }
  );
});

bot.on("callback_query", async (query) => {
  const chatId = query.message?.chat?.id;
  const data = query.data;

  if (!chatId) return;

  try {
    await bot.answerCallbackQuery(query.id);
  } catch (_) {}

  if (data === "main_menu") {
    await bot.sendMessage(
      chatId,
      "منوی اصلی *Ariamehrvpn*:",
      { parse_mode: "Markdown", reply_markup: mainKeyboard }
    );
  } else if (data === "free_cfg") {
    await bot.sendMessage(
      chatId,
      "🎁 *کانفیگ تست / رایگان*\nکانفیگ‌های رایگان در کانال منتشر می‌شن.",
      { parse_mode: "Markdown", reply_markup: backKeyboard }
    );
  } else if (data === "buy_plan") {
    await bot.sendMessage(
      chatId,
      "🛒 *تعرفه‌های Ariamehrvpn*\n• یک‌ماهه: [مبلغ]\n• سه‌ماهه: [مبلغ]\n\nبرای سفارش به پشتیبانی پیام بدید.",
      { parse_mode: "Markdown", reply_markup: backKeyboard }
    );
  } else if (data === "status") {
    await bot.sendMessage(
      chatId,
      "✅ وضعیت سرورها: فعال و پایدار",
      { parse_mode: "Markdown", reply_markup: backKeyboard }
    );
  }
});
