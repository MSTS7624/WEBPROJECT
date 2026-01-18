"use client";

import React, { useState } from "react";
import {
  HomeIcon,
  ClipboardDocumentListIcon,
  ChatBubbleBottomCenterTextIcon,
  UserIcon,
} from "@heroicons/react/24/outline";
import Link from "next/link";

interface MenuItem {
  name: string;
  icon: JSX.Element;
  href: string;
}

const menuItems: MenuItem[] = [
  { name: "Overview", icon: <HomeIcon className="w-6 h-6" />, href: "/dashboard" },
  { name: "My Posts", icon: <ClipboardDocumentListIcon className="w-6 h-6" />, href: "/dashboard/posts" },
  { name: "Messages", icon: <ChatBubbleBottomCenterTextIcon className="w-6 h-6" />, href: "/dashboard/messages" },
  { name: "Profile", icon: <UserIcon className="w-6 h-6" />, href: "/dashboard/profile" },
];

export default function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);

  return (
    <div className="flex min-h-screen">
      {/* Sidebar */}
      <aside
        className={`fixed top-0 left-0 mt-16 h-full bg-gray-900 text-white p-4 transition-all duration-300 ${
          collapsed ? "w-20" : "w-64"
        }`}
      >
        <div className="flex items-center justify-between mb-6">
          {!collapsed && <h2 className="text-xl font-bold">Dashboard</h2>}
          <button
            className="text-white focus:outline-none"
            onClick={() => setCollapsed(!collapsed)}
          >
            {collapsed ? "➡️" : "⬅️"}
          </button>
        </div>

        <ul className="space-y-3">
          {menuItems.map((item) => (
            <li key={item.name}>
              <Link
                href={item.href}
                className="flex items-center space-x-3 p-2 rounded hover:bg-gray-700"
              >
                {item.icon}
                {!collapsed && <span>{item.name}</span>}
              </Link>
            </li>
          ))}
        </ul>
      </aside>

      {/* Main Content */}
      <main
        className={`flex-1 bg-gray-100 p-6 transition-all duration-300 ${
          collapsed ? "ml-20" : "ml-64"
        }`}
      >
        {children}
      </main>

    </div>
  );
}
