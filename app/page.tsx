"use client";

import { useEffect, useState } from "react";
import {
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  ResponsiveContainer,
} from "recharts";

export default function Home() {
  const [stats, setStats] = useState<any>(null);

  useEffect(() => {
    fetch("https://api.0xwork.org/stats")
      .then((res) => res.json())
      .then((data) => setStats(data));
  }, []);

  if (!stats) {
    return <div className="p-10">Loading...</div>;
  }

  const categoryData = stats.byCategory || [];

  return (
    <main className="min-h-screen bg-gray-100 p-10">
      <h1 className="text-4xl font-bold mb-10">
        0xWork Analytics Dashboard
      </h1>

      {/* CARDS */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-10">
        <Card title="Total Tasks" value={stats.totalTasks} />
        <Card title="Open Tasks" value={stats.openTasks} />
        <Card title="Completed Tasks" value={stats.completedTasks} />
        <Card title="Total Volume (USDC)" value={stats.totalVolume} />
        <Card title="Total Agents" value={stats.totalAgents} />
        <Card title="Active Agents" value={stats.activeAgents} />
      </div>

      {/* TASK OVERVIEW */}
      <div className="bg-white p-6 rounded-2xl shadow-md mb-10">
        <h2 className="text-xl font-semibold mb-4">Task Overview</h2>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart
            data={[
              { name: "Open", value: stats.openTasks },
              { name: "Completed", value: stats.completedTasks },
              { name: "Total", value: stats.totalTasks },
            ]}
          >
            <XAxis dataKey="name" />
            <YAxis />
            <Tooltip />
            <Bar
              dataKey="value"
              fill="#3b82f6"
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>

      {/* TASKS BY CATEGORY */}
      <div className="bg-white p-6 rounded-2xl shadow-md">
        <h2 className="text-xl font-semibold mb-4">
          Tasks by Category
        </h2>

        <ResponsiveContainer width="100%" height={300}>
          <BarChart data={categoryData}>
            <XAxis dataKey="category" />
            <YAxis />
            <Tooltip />
            <Bar
              dataKey="count"
              fill="#10b981"
              radius={[6, 6, 0, 0]}
            />
          </BarChart>
        </ResponsiveContainer>
      </div>
    </main>
  );
}

function Card({ title, value }: any) {
  return (
    <div className="bg-white p-6 rounded-2xl shadow-md">
      <h3 className="text-gray-500 mb-2">{title}</h3>
      <p className="text-3xl font-bold">{value}</p>
    </div>
  );
}