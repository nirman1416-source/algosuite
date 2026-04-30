"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import algosdk from "algosdk";
import { PeraWalletConnect } from "@perawallet/connect";
import Navbar from "../components/Navbar";

const peraWallet = new PeraWalletConnect();

const algodClient = new algosdk.Algodv2(
  "",
  "https://testnet-api.algonode.cloud",
  ""
);

export default function AlgoSplit() {
  const router = useRouter();

  const [account, setAccount] = useState<string | null>(null);
  const [amount, setAmount] = useState("");
  const [friendAddress, setFriendAddress] = useState("");
  const [balance, setBalance] = useState(0);
  const [txId, setTxId] = useState("");
  const [loading, setLoading] = useState(false);

  // 🔐 Restore session (important UX upgrade)
  useEffect(() => {
    peraWallet.reconnectSession().then((accounts) => {
      if (accounts.length) setAccount(accounts[0]);
    });
  }, []);

  // 🔐 Connect Wallet
  const connectWallet = async () => {
    try {
      const acc = await peraWallet.connect();
      setAccount(acc[0]);
    } catch (err) {
      alert("Wallet connection failed");
    }
  };

  // ➕ Add Expense
  const addExpense = () => {
    if (!amount || !friendAddress) {
      alert("Please fill all fields");
      return;
    }

    if (isNaN(Number(amount)) || Number(amount) <= 0) {
      alert("Enter valid amount");
      return;
    }

    const split = Number(amount) / 2;
    setBalance((prev) => prev + split);
    setAmount("");
  };

  // 💸 Settle Payment
  const settle = async () => {
    if (!account) return alert("Connect wallet first");
    if (balance <= 0) return alert("No balance to settle");

    try {
      setLoading(true);

      const params = await algodClient.getTransactionParams().do();

      const txn = algosdk.makePaymentTxnWithSuggestedParamsFromObject({
        sender: account,
        receiver: friendAddress,
        amount: Math.floor(balance * 1_000_000),
        suggestedParams: params,
      });

      const encoded = algosdk.encodeUnsignedTransaction(txn);

      const signed = await peraWallet.signTransaction([encoded] as any);

      const txResponse = await algodClient
        .sendRawTransaction(signed[0])
        .do();

      setTxId(txResponse.txid);
      setBalance(0);
    } catch (err) {
      console.error(err);
      alert("Transaction failed");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-gradient-to-br from-[#0B0F1A] to-[#0E1425] text-white flex flex-col items-center p-6">

        {/* BACK BUTTON */}
        <button
          onClick={() => router.back()}
          className="self-start mb-4 text-sm text-gray-400 hover:text-white"
        >
          ← Back
        </button>

        {/* TITLE */}
        <h1 className="text-4xl font-bold mb-6 bg-gradient-to-r from-green-400 to-blue-500 bg-clip-text text-transparent">
          💸 AlgoSplit
        </h1>

        {/* WALLET */}
        <button
          onClick={connectWallet}
          className="mb-6 bg-[#1C2333] px-5 py-2 rounded-xl border border-gray-700 hover:bg-[#222b40] transition"
        >
          {account
            ? `🟢 ${account.slice(0, 6)}...${account.slice(-4)}`
            : "🔐 Connect Wallet"}
        </button>

        {/* MAIN CARD */}
        <div className="w-full max-w-md bg-[#121826]/70 backdrop-blur-xl border border-gray-800 p-6 rounded-2xl shadow-2xl">

          {/* INPUTS */}
          <input
            placeholder="Amount (ALGO)"
            value={amount}
            onChange={(e) => setAmount(e.target.value)}
            className="w-full p-3 mb-3 bg-[#1C2333] rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
          />

          <input
            placeholder="Friend Wallet Address"
            value={friendAddress}
            onChange={(e) => setFriendAddress(e.target.value)}
            className="w-full p-3 mb-4 bg-[#1C2333] rounded-xl outline-none focus:ring-2 focus:ring-blue-500"
          />

          {/* ADD */}
          <button
            onClick={addExpense}
            className="w-full bg-blue-500 py-3 rounded-xl hover:bg-blue-600 transition font-medium"
          >
            ➕ Add Expense
          </button>

          {/* BALANCE */}
          <div className="mt-5 text-center">
            <p className="text-gray-400 text-sm">Outstanding</p>
            <p className="text-green-400 text-2xl font-bold">
              {balance.toFixed(2)} ALGO
            </p>
          </div>

          {/* SETTLE */}
          <button
            onClick={settle}
            disabled={loading}
            className="w-full bg-green-500 py-3 rounded-xl mt-5 hover:bg-green-600 transition font-medium"
          >
            {loading ? "⏳ Processing..." : "💸 Settle on Algorand"}
          </button>

          {/* TX */}
          {txId && (
            <div className="mt-5 text-sm bg-[#0F1629] p-3 rounded-xl border border-gray-700">
              <p className="text-gray-400">Transaction ID:</p>
              <p className="text-blue-400 break-all">{txId}</p>

              <a
                href={`https://testnet.algoexplorer.io/tx/${txId}`}
                target="_blank"
                rel="noopener noreferrer"
                className="text-blue-300 underline mt-1 inline-block"
              >
                View on AlgoExplorer ↗
              </a>
            </div>
          )}

        </div>
      </main>
    </>
  );
}