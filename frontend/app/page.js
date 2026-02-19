"use client";
import { useState, useEffect } from "react";
import { ethers } from "ethers";
import { CONTRACT_ADDRESS, ABI } from "../constants";

export default function Home() {
  const [stock, setStock] = useState("Loading...");
  const [userCokes, setUserCokes] = useState("0");
  const [account, setAccount] = useState("");

  // Function to connect wallet
  async function connect() {
    if (window.ethereum) {
      const accounts = await window.ethereum.request({ method: "eth_requestAccounts" });
      setAccount(accounts[0]);
      updateUI();
    }
  }

  // Function to refresh data from blockchain
  async function updateUI() {
    const provider = new ethers.BrowserProvider(window.ethereum);
    const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, provider);
    
    const currentStock = await contract.getVendingMachineBalance();
    setStock(currentStock.toString());

    if (window.ethereum.selectedAddress) {
      const balance = await contract.cokeBalances(window.ethereum.selectedAddress);
      setUserCokes(balance.toString());
    }
  }

  // Function to Buy
  async function buy() {
    try {
      const provider = new ethers.BrowserProvider(window.ethereum);
      const signer = await provider.getSigner();
      const contract = new ethers.Contract(CONTRACT_ADDRESS, ABI, signer);

      const tx = await contract.purchase(1, { 
        value: ethers.parseEther("0.001"),
        gasLimit: 100000
      });
      
      console.log("Processing...");
      await tx.wait();
      alert("Purchase Successful!");
      updateUI();
    } catch (err) {
      console.error(err);
      alert("Transaction failed! Make sure you have 2 Sepolia ETH.");
    }
  }

  useEffect(() => { updateUI(); }, []);

  return (
    <main className="p-10 font-mono">
      <h1 className="text-2xl font-bold border-b-2 pb-2">VENDING MACHINE v1.0</h1>
      
      <div className="mt-6 space-y-2">
        <button onClick={connect} className="bg-black text-white p-2 text-sm">
          {account ? `Connected: ${account.slice(0,6)}...` : "CONNECT WALLET"}
        </button>
        <p>MACHINE STOCK: <span className="text-blue-600">{stock}</span></p>
        <p>MY COKES: <span className="text-green-600">{userCokes}</span></p>
      </div>

      <div className="mt-8 border-2 border-dashed p-4 inline-block">
        <p className="mb-2">PRICE: 0.001 ETH</p>
        <button onClick={buy} className="bg-red-500 text-white px-6 py-3 font-bold hover:bg-red-700">
          PUSH TO BUY COKE
        </button>
      </div>
    </main>
  );
}