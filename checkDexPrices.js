// Load modules using CommonJS
const dotenv = require("dotenv");
const { ethers } = require("ethers");

// Load .env variables
dotenv.config();

const POLYGON_RPC = process.env.POLYGON_RPC;
const TOKEN_IN = process.env.TOKEN_IN;   
const TOKEN_OUT = process.env.TOKEN_OUT; 
const DEX1_ADDRESS = process.env.DEX1_ADDRESS; // QuickSwap
const DEX2_ADDRESS = process.env.DEX2_ADDRESS; // SushiSwap

// Connect to Polygon
const provider = new ethers.JsonRpcProvider(POLYGON_RPC);

// Minimal ABI for getAmountsOut
const dexAbi = [
    "function getAmountsOut(uint amountIn, address[] memory path) view returns (uint[] memory)"
];

// Connect to DEX contracts
const dex1 = new ethers.Contract(DEX1_ADDRESS, dexAbi, provider);
const dex2 = new ethers.Contract(DEX2_ADDRESS, dexAbi, provider);

// Function to check swap rates
async function checkSwap(amountIn) {
    const path = [TOKEN_IN, TOKEN_OUT];

    try {
        const dex1Out = await dex1.getAmountsOut(amountIn, path);
        const dex2Out = await dex2.getAmountsOut(amountIn, path);

        console.log("=== Swap Check ===");
        console.log("DEX1 Output (USDC):", ethers.formatUnits(dex1Out[1], 6));
        console.log("DEX2 Output (USDC):", ethers.formatUnits(dex2Out[1], 6));

        if (dex1Out[1] > dex2Out[1]) {
            console.log("DEX1 gives better rate ✅");
        } else if (dex2Out[1] > dex1Out[1]) {
            console.log("DEX2 gives better rate ✅");
        } else {
            console.log("Rates are equal 🔄");
        }
    } catch (err) {
        console.error("Error fetching swap rates:", err);
    }
}

// Example: check 1 WETH swap
async function main() {
    const amountIn = ethers.parseUnits("1", 18); // 1 WETH
    await checkSwap(amountIn);
}

main();
