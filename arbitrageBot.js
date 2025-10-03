// arbitrageBot.js
const dotenv = require("dotenv");
const { ethers } = require("ethers");
const sendNotification = require('./telegramBot'); // Telegram helper

dotenv.config();

const POLYGON_RPC = process.env.POLYGON_RPC;
const PRIVATE_KEY = process.env.PRIVATE_KEY;
const TOKEN_IN = process.env.TOKEN_IN;
const TOKEN_OUT = process.env.TOKEN_OUT;
const DEX1_ADDRESS = process.env.DEX1_ADDRESS;
const DEX2_ADDRESS = process.env.DEX2_ADDRESS;

const provider = new ethers.JsonRpcProvider(POLYGON_RPC);
const wallet = new ethers.Wallet(PRIVATE_KEY, provider);

// Minimal ABI for Uniswap/Sushiswap price fetch
const dexAbi = [
    "function getAmountsOut(uint amountIn, address[] memory path) view returns (uint[] memory)"
];

const dex1 = new ethers.Contract(DEX1_ADDRESS, dexAbi, provider);
const dex2 = new ethers.Contract(DEX2_ADDRESS, dexAbi, provider);

const AMOUNT_IN = ethers.parseUnits("1", 18); // 1 WETH
const SWAP_FEE_BP = 30n; // 0.3% fee in basis points
const BASIS_POINTS = 10000n;
const ESTIMATED_GAS_USDC = 2n * 10n ** 6n; // 2 USDC in 6 decimals

async function checkArbitrage(amountIn) {
    const path = [TOKEN_IN, TOKEN_OUT];

    try {
        const dex1Out = await dex1.getAmountsOut(amountIn, path);
        const dex2Out = await dex2.getAmountsOut(amountIn, path);

        let dex1USDC = dex1Out[1];
        let dex2USDC = dex2Out[1];

        // Apply swap fee and gas (BigInt math)
        const dex1AfterFee = (dex1USDC * (BASIS_POINTS - SWAP_FEE_BP)) / BASIS_POINTS - ESTIMATED_GAS_USDC;
        const dex2AfterFee = (dex2USDC * (BASIS_POINTS - SWAP_FEE_BP)) / BASIS_POINTS - ESTIMATED_GAS_USDC;

        const profitBuyDEX1 = dex2AfterFee - dex1AfterFee;
        const profitBuyDEX2 = dex1AfterFee - dex2AfterFee;

        const timestamp = new Date().toLocaleTimeString();

        console.log(`\n[${timestamp}] Swap Check`);
        console.log(`DEX1 Output (USDC): ${ethers.formatUnits(dex1USDC, 6)}`);
        console.log(`DEX2 Output (USDC): ${ethers.formatUnits(dex2USDC, 6)}`);

        // Notify via console + Telegram
        if (profitBuyDEX1 > 0) {
            const profitUSDC = ethers.formatUnits(profitBuyDEX1, 6);
            const message = `💰 Opportunity: Buy on DEX1 → Sell on DEX2 | Profit ≈ ${profitUSDC} USDC`;
            console.log(message);
            sendNotification(message);
        } else if (profitBuyDEX2 > 0) {
            const profitUSDC = ethers.formatUnits(profitBuyDEX2, 6);
            const message = `💰 Opportunity: Buy on DEX2 → Sell on DEX1 | Profit ≈ ${profitUSDC} USDC`;
            console.log(message);
            sendNotification(message);
        } else {
            console.log("No arbitrage opportunity right now 🔄");
        }

        console.log("----------------------------");

    } catch (err) {
        console.error("Error fetching swap rates:", err);
    }
}

async function main() {
    console.log("Starting Assignment-Friendly Arbitrage Bot...");
    console.log("Wallet (simulation):", wallet.address);

    setInterval(async () => {
        await checkArbitrage(AMOUNT_IN);
    }, 5000); // checks every 5 seconds
}

main();
