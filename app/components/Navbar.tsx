"use client";

import { useRouter, usePathname } from "next/navigation";

export default function Navbar() {
  const router = useRouter();
  const pathname = usePathname();

  const navItem = (path: string, label: string) => (
    <button
      onClick={() => router.push(path)}
      className={`px-3 py-1 rounded-lg transition ${
        pathname === path
          ? "bg-blue-500 text-white"
          : "text-gray-400 hover:text-blue-400"
      }`}
    >
      {label}
    </button>
  );

  return (
    <div className="w-full flex justify-between items-center px-6 py-4 
    border-b border-gray-800 
    bg-[#0B0F1A]/80 backdrop-blur-xl 
    sticky top-0 z-50 shadow-lg">

      {/* LOGO */}
      <h1
        onClick={() => router.push("/dashboard")}
        className="text-xl font-bold cursor-pointer bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent"
      >
        ⚡ AlgoSuite
      </h1>

      {/* NAV LINKS */}
      <div className="flex gap-3 items-center">

        {navItem("/dashboard", "Dashboard")}
        {navItem("/split", "AlgoSplit")}
        {navItem("/expenses", "Expenses")}

        {/* LOGOUT */}
        <button
          onClick={() => router.push("/")}
          className="ml-3 bg-red-500 hover:bg-red-600 px-4 py-1.5 rounded-lg text-white text-sm transition"
        >
          Logout
        </button>
      </div>
    </div>
  );
}