"use client";

import React, { useEffect, useState } from "react";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
  PieChart,
  Pie,
  Cell,
} from "recharts";

// Sample data placeholders
const weeklyActivityData = [
  { day: "Mon", posts: 2, messages: 3, contacts: 1 },
  { day: "Tue", posts: 5, messages: 2, contacts: 2 },
  { day: "Wed", posts: 3, messages: 4, contacts: 1 },
  { day: "Thu", posts: 6, messages: 5, contacts: 3 },
  { day: "Fri", posts: 4, messages: 3, contacts: 2 },
  { day: "Sat", posts: 7, messages: 6, contacts: 2 },
  { day: "Sun", posts: 5, messages: 2, contacts: 1 },
];

const pieData = [
  { name: "Posts", value: 12 },
  { name: "Messages", value: 5 },
  { name: "Contacts", value: 20 },
];

const COLORS = ["#3b82f6", "#f59e0b", "#ef4444"];

export default function DashboardPage() {
  // Simulate fetching data
  const [summary, setSummary] = useState({
    totalPosts: 0,
    activePosts: 0,
    messages: 0,
    contacts: 0,
  });

  useEffect(() => {
    // Placeholder for API fetch
    setSummary({
      totalPosts: 12,
      activePosts: 8,
      messages: 5,
      contacts: 20,
    });
  }, []);

  return (
    <div className="space-y-8">
      <h1 className="text-3xl font-bold">Dashboard Overview</h1>

      {/* Summary Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <Card title="Total Posts" value={summary.totalPosts} color="bg-blue-500" />
        <Card title="Active Posts" value={summary.activePosts} color="bg-green-500" />
        <Card title="Messages" value={summary.messages} color="bg-yellow-500" />
        <Card title="Contacts" value={summary.contacts} color="bg-red-500" />
      </div>

      {/* Charts Section */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {/* Line Chart */}
        <div className="bg-white rounded shadow p-5">
          <h2 className="text-xl font-bold mb-4">Weekly User Activity</h2>
          <ResponsiveContainer width="100%" height={300}>
            <LineChart data={weeklyActivityData}>
              <XAxis dataKey="day" />
              <YAxis />
              <Tooltip />
              <Line type="monotone" dataKey="posts" stroke="#3b82f6" strokeWidth={2} />
              <Line type="monotone" dataKey="messages" stroke="#f59e0b" strokeWidth={2} />
              <Line type="monotone" dataKey="contacts" stroke="#ef4444" strokeWidth={2} />
            </LineChart>
          </ResponsiveContainer>
        </div>

        {/* Pie Chart */}
        <div className="bg-white rounded shadow p-5">
          <h2 className="text-xl font-bold mb-4">Summary Distribution</h2>
          <ResponsiveContainer width="100%" height={300}>
            <PieChart>
              <Pie
                data={pieData}
                dataKey="value"
                nameKey="name"
                cx="50%"
                cy="50%"
                outerRadius={100}
                fill="#8884d8"
                label
              >
                {pieData.map((entry, index) => (
                  <Cell key={`cell-${index}`} fill={COLORS[index % COLORS.length]} />
                ))}
              </Pie>
              <Tooltip />
            </PieChart>
          </ResponsiveContainer>
        </div>
      </div>

      {/* Progress Bars Example */}
      <div className="bg-white rounded shadow p-5">
        <h2 className="text-xl font-bold mb-4">User Progress</h2>
        <ProgressBar label="Posts Completed" value={75} color="bg-blue-500" />
        <ProgressBar label="Messages Responded" value={60} color="bg-yellow-500" />
        <ProgressBar label="Contacts Handled" value={90} color="bg-red-500" />
      </div>
    </div>
  );
}

// Card Component
function Card({ title, value, color }: { title: string; value: number; color: string }) {
  return (
    <div className={`rounded shadow p-5 text-white ${color} flex flex-col justify-between`}>
      <p className="text-gray-100">{title}</p>
      <h2 className="text-3xl font-bold">{value}</h2>
    </div>
  );
}

// ProgressBar Component
function ProgressBar({
  label,
  value,
  color,
}: {
  label: string;
  value: number;
  color: string;
}) {
  return (
    <div className="mb-4">
      <div className="flex justify-between mb-1">
        <span>{label}</span>
        <span>{value}%</span>
      </div>
      <div className="w-full bg-gray-200 h-4 rounded">
        <div className={`${color} h-4 rounded`} style={{ width: `${value}%` }}></div>
      </div>
    </div>
  );
}
