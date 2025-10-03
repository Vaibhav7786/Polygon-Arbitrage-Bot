use ethers::prelude::*;      // Brings Provider, Middleware, etc. into scope
use ethers::providers::{Provider, Http};
use std::convert::TryFrom;
use color_eyre::eyre::Result; // For clean error handling
use dotenv::dotenv;           // To load .env file

#[tokio::main]
async fn main() -> Result<()> {
    // Initialize better error messages
    color_eyre::install()?;
    // Load environment variables from .env
    dotenv().ok();

    // Read RPC URL from environment variable
    let rpc_url = std::env::var("POLYGON_RPC")
        .expect("POLYGON_RPC must be set in .env file");

    // Connect to Polygon RPC
    let provider = Provider::<Http>::try_from(rpc_url)?;

    // Get latest block number
    let block_number = provider.get_block_number().await?;
    println!("✅ Connected to Polygon! Latest block: {:?}", block_number);

    Ok(())
}
