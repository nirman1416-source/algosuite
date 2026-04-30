"use client";

import { useRouter } from "next/navigation";

export default function Home() {
  const router = useRouter();

  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-[#0B0F1A] text-white">

      <h1 className="text-5xl font-bold mb-6">
        ⚡ AlgoSuite
      </h1>

      <p className="text-gray-400 mb-10">
        Algorand-powered Web3 Apps
      </p>

      <div className="flex gap-6">

        <button
          onClick={() => router.push("/split")}
          className="bg-purple-500 px-6 py-3 rounded-xl hover:bg-purple-600"
        >
          💸 Open AlgoSplit
        </button>

        <button
          onClick={() => router.push("/dashboard")}
          className="bg-blue-500 px-6 py-3 rounded-xl hover:bg-blue-600"
        >
          ⚡ Open AlgoPay
        </button>

      </div>

    </main>
  );
}