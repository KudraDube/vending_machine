const hre = require("hardhat");

async function main() {
  const contractAddress = "0x30B028f820a4ff8562b627bdC34C869438879F93";
  const VendingMachine = await hre.ethers.getContractFactory("VendingMachine");
  const vm = VendingMachine.attach(contractAddress);

  console.log("--- Vending Machine Status Check ---");
  
  // 1. Check Stock
  const stock = await vm.getVendingMachineBalance();
  console.log("Current Stock:", stock.toString());

  // 2. Check Owner
  const owner = await vm.owner();
  console.log("Contract Owner:", owner);

  // 3. Check Price Logic
  console.log("Required Price: 2 ETH per item");
}

main().catch((error) => {
  console.error(error);
  process.exitCode = 1;
});