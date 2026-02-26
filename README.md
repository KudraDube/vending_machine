💰 FundMe: A Decentralized Crowdfunding Hub
A simple yet robust Ethereum smart contract that allows users to pool funds together. This project serves as a practical implementation of Chainlink Price Feeds, ensuring that all contributions meet a minimum value in "real-world" USD, regardless of ETH price volatility.

📖 How it Works
Minimum Entry: To keep the pool meaningful, every "fund" transaction must be worth at least $5 USD.

Oracle Integration: The contract communicates with a Chainlink Aggregator to get the latest ETH/USD exchange rate on-chain.

Secure Ownership: Only the person who deployed the contract (the i_owner) has the authority to withdraw the collected funds.

Optimized Logic: I've included a cheaperWithdraw function. By caching the funders array into memory, we significantly reduce the gas costs usually associated with looping over storage arrays.

🛠 Tech Stack
Solidity 0.8.19 (Smart Contract Logic)

Hardhat (Development, Testing & Deployment Framework)

Chainlink (Decentralized Oracles for Price Data)

Ethers.js (Interacting with the Ethereum blockchain)

🚀 Getting Started
1. Installation
Clone the repo and install the necessary dependencies using npm or yarn:

Bash
git clone <your-repo-url>
cd fund-me-hardhat
npm install
2. Compilation
To compile the smart contracts and generate the necessary artifacts (ABI and Bytecode):

Bash
npx hardhat compile
3. Testing
I've focused on ensuring the security of the onlyOwner modifier and the accuracy of the price conversion. Run the test suite with:

Bash
npx hardhat test
4. Deployment
To deploy this to a local Hardhat network:

Bash
npx hardhat run scripts/deploy.js
To deploy to a live testnet (like Sepolia), make sure you have your .env file set up with your PRIVATE_KEY and RPC_URL:

Bash
npx hardhat run scripts/deploy.js --network sepolia
🏗 Contract Structure
fund(): The public gateway to contribute ETH.

withdraw(): The standard withdrawal function for the owner.

cheaperWithdraw(): The "gas-saver" version of the withdrawal function.

Getters: Includes various view functions to check the owner, the amount funded per address, and the current price feed version.

📝 Credits
This project was built while following the educational path laid out by Patrick Collins. It's a great deep dive into the "Lego blocks" of DeFi.
