export const CONTRACT_ADDRESS = "0x25637DB4bA49248e3bCc008Ce18Da6c284407568";
export const ABI = [
  "function getVendingMachineBalance() public view returns (uint256)",
  "function purchase(uint256 amount) public payable",
  "function restock(uint256 amount) public",
  "function cokeBalances(address) public view returns (uint256)"
];