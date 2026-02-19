const hre = require("hardhat");

async function main() {
  console.log("Deploying VendingMachine contract...");

  // This line needs hre.ethers
  const VendingMachine = await hre.ethers.getContractFactory("VendingMachine");
  
  const vm = await VendingMachine.deploy();

  // In newer versions of Hardhat/Ethers (v6), use waitForDeployment()
  await vm.waitForDeployment();

  const address = await vm.getAddress();
  console.log("Vending Machine deployed to:", address);
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});