# Polygon Arbitrage Bot (Assignment-Friendly Version)

## Overview
This project is a **simulated arbitrage bot** on the Polygon network.  
It checks price differences between two decentralized exchanges (DEXs) — **Uniswap** and **SushiSwap** — and identifies potential arbitrage opportunities between **WETH** and **USDC**.  

> ⚠️ **Assignment-friendly:** This bot only **simulates swaps** and **does not perform real transactions**. It can also send notifications via Telegram for demonstration purposes.

---

## Features
- Reads wallet balance and token balances on Polygon.
- Fetches prices from **Uniswap** and **SushiSwap** routers.
- Calculates potential profit after fees and gas.
- Sends simulated arbitrage notifications to console and optionally to Telegram.
- Runs locally with interval-based live tracking.

---

## Tech Stack
- **Node.js** (v20+ recommended)
- **ethers.js** for Web3 interactions
- **dotenv** for environment variables
- **Telegram Bot API** for notifications

---

## Getting Started

### 1. Clone the repository
```bash
git clone <your-github-repo-url>
cd Polygon-Arbitrage-Bot

2. Install dependencies
bash

npm install

3. Create environment file
Copy .env.example to .env and fill in your values:

cp .env.example .env

Example .env:

POLYGON_RPC=https://polygon-rpc.com
PRIVATE_KEY=YOUR_PRIVATE_KEY
TOKEN_IN=YOUR_WETH_ADDRESS
TOKEN_OUT=YOUR_USDC_ADDRESS
DEX1_ADDRESS=YOUR_UNISWAP_ROUTER
DEX2_ADDRESS=YOUR_SUSHISWAP_ROUTER
TELEGRAM_BOT_TOKEN=YOUR_TELEGRAM_BOT_TOKEN
TELEGRAM_CHAT_ID=YOUR_CHAT_ID
🔹 Use test addresses or your own wallet for simulation.
🔹 Do not share your real private keys publicly.

4. Run the bot

node arbitrageBot.js

The console will display:

Current swap rates

Detected arbitrage opportunities

Potential profit

If Telegram is configured, notifications are sent to your chat.

Telegram Notifications

The bot can notify you on Telegram whenever an arbitrage opportunity is detected.

Steps:
Create a bot via BotFather on Telegram.

Copy the bot token and add it to .env:

TELEGRAM_BOT_TOKEN=YOUR_TELEGRAM_BOT_TOKEN
Get your chat ID:

Start a chat with your bot

Send any message

Visit:

bash

https://api.telegram.org/bot<YOUR_BOT_TOKEN>/getUpdates
Find "chat":{"id":<your_chat_id>} in the JSON response

Add chat ID to .env:

ini

TELEGRAM_CHAT_ID=YOUR_CHAT_ID
Run the bot; it will send notifications when profit > 0:

csharp

💰 Opportunity: Buy on DEX2 → Sell on DEX1 | Profit ≈ XX.XX USDC
Folder Structure
perl

Polygon-Arbitrage-Bot/
│
├─ arbitrageBot.js       # Main bot script
├─ checkDexPrices.js     # Script to test DEX price fetching
├─ telegramBot.js        # Telegram notification helper
├─ package.json
├─ package-lock.json
├─ .env.example
└─ README.md
How it Works
Connects to Polygon RPC and your wallet.

Reads token balances for WETH and USDC.

Fetches swap output from both DEX routers (getAmountsOut).

Calculates potential profit considering:

Swap fee (0.3%)

Estimated gas (simulated in USDC)

Prints results in console.

Sends Telegram notifications if arbitrage opportunity exists.

Notes
Local execution only: No real trading occurs.

Assignment demo ready: Instructors can test locally by running the bot.

You can adjust:

AMOUNT_IN in arbitrageBot.js

Interval (currently 5 seconds)

Telegram integration is optional; the bot works without it.

License

This project is for educational and assignment purposes. Do not use for real trading without modifications and testing.

Detailed Description:

This project demonstrates a simulated arbitrage bot on the Polygon network. 
It fetches swap rates from Uniswap and SushiSwap for WETH/USDC, calculates potential profit, 
and can send notifications via Telegram. ⚠️ Assignment-friendly: no real trades occur. 
Designed for educational purposes and showcasing blockchain/web3 skills.

✅ Conclusion

You don’t need to deploy anything for the assignment.

Instructors can clone your repo, install dependencies, add their .env, and run the bot to verify functionality.

For a real-world bot, you would need a VPS or cloud deployment to run 24/7.