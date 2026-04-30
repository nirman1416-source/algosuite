"use client";

import { useRouter } from "next/navigation";
import Navbar from "../components/Navbar";
import AnalyticsChart from "../components/AnalyticsChart";

export default function DashboardPage() {
  const router = useRouter();

  return (
    <>
      <Navbar />

      <main className="min-h-screen bg-[#0B0F1A] text-white px-6 py-8">
        <div className="max-w-6xl mx-auto space-y-10">

          {/* HEADER */}
          <section>
            <h1 className="text-3xl font-bold">⚡ AlgoSuite Dashboard</h1>
            <p className="text-gray-400 mt-1">
              Your financial activity overview
            </p>
          </section>

          {/* STATS */}
          <section className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {[
              {
                label: "Balance",
                value: "12.4 ALGO",
                color: "text-green-400",
              },
              {
                label: "Total Spent",
                value: "5.2 ALGO",
                color: "text-red-400",
              },
              {
                label: "AI Requests",
                value: "24",
                color: "text-blue-400",
              },
            ].map((item, index) => (
              <div
                key={index}
                className="bg-[#121826]/70 backdrop-blur-xl border border-gray-800 p-6 rounded-xl shadow-lg"
              >
                <p className="text-gray-400">{item.label}</p>
                <h3 className={`text-2xl font-bold mt-2 ${item.color}`}>
                  {item.value}
                </h3>
              </div>
            ))}
          </section>

          {/* CHART */}
          <section>
            <AnalyticsChart />
          </section>

          {/* QUICK ACTIONS */}
          <section>
            <h3 className="text-xl font-semibold mb-4">Quick Actions</h3>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {[
                {
                  title: "⚡ Use AI",
                  desc: "Pay per prompt using Algorand",
                  path: "/dashboard",
                  color: "from-blue-500 to-blue-600",
                },
                {
                  title: "💸 Split Expense",
                  desc: "Share and settle instantly",
                  path: "/split",
                  color: "from-purple-500 to-purple-600",
                },
                {
                  title: "📊 Track Expenses",
                  desc: "Monitor your monthly spending",
                  path: "/expenses",
                  color: "from-green-500 to-green-600",
                },
              ].map((action, index) => (
                <div
                  key={index}
                  onClick={() => router.push(action.path)}
                  className={`cursor-pointer bg-gradient-to-r ${action.color} 
                  p-6 rounded-xl shadow-lg hover:scale-105 transition`}
                >
                  <p className="text-lg font-semibold">{action.title}</p>
                  <p className="text-sm mt-2 opacity-80">{action.desc}</p>
                </div>
              ))}
            </div>
          </section>

        </div>
      </main>
    </>
  );
}