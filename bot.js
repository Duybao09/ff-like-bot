const TelegramBot = require("node-telegram-bot-api");
const axios = require("axios");

const TOKEN = "7313986400:AAEEAyIkTFG1d1qhqAL7TSwCmva2bgPnF0M";

const bot = new TelegramBot(TOKEN, { polling: true });

const API = "http://160.250.135.43:2026/likes?keys=anoto&uid=";

bot.onText(/\/start/, (msg) => {
    bot.sendMessage(msg.chat.id,
`🤖 BOT BUFF LIKE FREE FIRE

📌 Cách dùng:
/like UID

Ví dụ:
/like 1947010039`);
});

bot.onText(/\/like (.+)/, async (msg, match) => {
    const chatId = msg.chat.id;
    const uid = match[1];

    const loading = await bot.sendMessage(chatId,"⏳ Đang gửi like...");

    try {

        const res = await axios.get(API + uid);
        const data = res.data;

        const text = `
✅ Gửi Like Thành Công

👤 UID: ${uid}
👍 Before: ${data.Likesbefore}
👍 After: ${data.Likesafter}
🔥 Added: ${data.Likesgiven}
`;

        bot.editMessageText(text,{
            chat_id: chatId,
            message_id: loading.message_id
        });

    } catch (err) {

        bot.editMessageText("❌ UID không tồn tại hoặc API lỗi",{
            chat_id: chatId,
            message_id: loading.message_id
        });

    }
});

console.log("Bot Telegram đang chạy...");
