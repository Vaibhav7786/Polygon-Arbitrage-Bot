// telegramBot.js
const fetch = require("node-fetch"); // make sure to `npm install node-fetch@2`

require("dotenv").config();

const TELEGRAM_BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN;
const TELEGRAM_CHAT_ID = process.env.TELEGRAM_CHAT_ID;

async function sendNotification(message) {
  try {
    const url = `https://api.telegram.org/bot${TELEGRAM_BOT_TOKEN}/sendMessage`;
    const params = {
      chat_id: TELEGRAM_CHAT_ID,
      text: message,
      parse_mode: "HTML", // optional, allows formatting
    };

    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(params),
    });

    const data = await response.json();

    if (!data.ok) {
      console.error("Telegram API error:", data);
    }
  } catch (err) {
    console.error("Failed to send Telegram message:", err);
  }
}

module.exports = sendNotification;
