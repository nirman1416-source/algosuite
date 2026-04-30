"use client";

import { useState } from "react";
import Navbar from "../components/Navbar";

type Expense = {
  title: string;
  amount: number;
  date: string;
};

export default function ExpensesPage() {
  const [expenses, setExpenses] = useState<Expense[]>([]);
  const [title, setTitle] = useState("");
  const [amount, setAmount] = useState("");

  const addExpense = () => {
    if (!title || !amount || isNaN(Number(amount))) {
      alert("Enter valid details");
      return;
    }

    const newExpense: Expense = {
      title,
      amount: Number(amount),
      date: new Date().toLocaleDateString(),
    };

    setExpenses([newExpense, ...expenses]);
    setTitle("");
    setAmount("");
  };

  const total = expenses.reduce((sum, e) => sum + e.amount, 0);

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#0B0F1A] text-white px-6 py-8 flex justify-center">
        <div className="w-full max-w-2xl space-y-6">

          {/* HEADER */}
          <div>
            <h1 className="text-3xl font-bold">📊 Expenses</h1>
            <p className="text-gray-400">Track your spending</p>
          </div>

          {/* FORM */}
          <div className="bg-[#121826]/70 border border-gray-800 p-6 rounded-xl space-y-4">

            <input
              placeholder="Expense Title"
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              className="w-full p-3 bg-[#1C2333] rounded-lg outline-none"
            />

            <input
              placeholder="Amount (ALGO)"
              value={amount}
              onChange={(e) => setAmount(e.target.value)}
              className="w-full p-3 bg-[#1C2333] rounded-lg outline-none"
            />

            <button
              onClick={addExpense}
              className="w-full bg-blue-500 hover:bg-blue-600 py-3 rounded-lg transition"
            >
              Add Expense
            </button>

            <p className="text-green-400 font-semibold">
              Total: {total.toFixed(2)} ALGO
            </p>
          </div>

          {/* LIST */}
          <div className="space-y-3">
            {expenses.length === 0 && (
              <p className="text-gray-500 text-sm">No expenses yet</p>
            )}

            {expenses.map((e, i) => (
              <div
                key={i}
                className="bg-[#121826]/70 border border-gray-800 p-4 rounded-lg flex justify-between"
              >
                <div>
                  <p className="font-medium">{e.title}</p>
                  <p className="text-xs text-gray-400">{e.date}</p>
                </div>

                <p className="text-blue-400 font-semibold">
                  {e.amount} ALGO
                </p>
              </div>
            ))}
          </div>

        </div>
      </main>
    </>
  );
}