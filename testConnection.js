// Load modules using CommonJS
const dotenv = require("dotenv");
const { ethers } = require("ethers");

// Load .env variables
dotenv.config();

const POLYGON_RPC = process.env.POLYGON_RPC;
const PRIVATE_KEY = process.env.PRIVATE_KEY;
const TOKEN_IN = process.env.TOKEN_IN;
const TOKEN_OUT = process.env.TOKEN_OUT;

// Initialize provider and wallet
const provider = new ethers.JsonRpcProvider(POLYGON_RPC);
const wallet = new ethers.Wallet(PRIVATE_KEY, provider);

async function main() {
    console.log("Wallet address:", wallet.address);

    // Get balance of MATIC (native currency)
    const maticBalance = await provider.getBalance(wallet.address);
    console.log("MATIC Balance:", ethers.formatEther(maticBalance), "MATIC");

    // ERC20 token ABI for balance check
    const erc20Abi = [
        "function balanceOf(address owner) view returns (uint256)",
        "function decimals() view returns (uint8)"
    ];

    const tokenInContract = new ethers.Contract(TOKEN_IN, erc20Abi, provider);
    const tokenOutContract = new ethers.Contract(TOKEN_OUT, erc20Abi, provider);

    const tokenInBalanceRaw = await tokenInContract.balanceOf(wallet.address);
    const tokenInDecimals = await tokenInContract.decimals();
    const tokenOutBalanceRaw = await tokenOutContract.balanceOf(wallet.address);
    const tokenOutDecimals = await tokenOutContract.decimals();

   console.log(
    "Token In Balance:",
    ethers.formatUnits(tokenInBalanceRaw, tokenInDecimals)
);
console.log(
    "Token Out Balance:",
    ethers.formatUnits(tokenOutBalanceRaw, tokenOutDecimals)
);

}

main().catch((err) => console.error(err));
