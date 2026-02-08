"use client";

import { useMemo } from "react";
import { motion } from "framer-motion";
import {
  AreaChart,
  Area,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";
import { Goal } from "@/types";
import { formatCurrency } from "@/utils/currency";

interface ChartVisualizationProps {
  goals: Goal[];
}

export function ChartVisualization({ goals }: ChartVisualizationProps) {
  const chartData = useMemo(() => {
    // Aggregate all history entries and create timeline
    const allEntries: {
      date: string;
      goalId: string;
      goalName: string;
      amount: number;
    }[] = [];

    goals.forEach((goal) => {
      let runningTotal = 0;
      goal.history.forEach((entry) => {
        runningTotal += entry.type === "deposit" ? entry.amount : -entry.amount;
        allEntries.push({
          date: entry.date.split("T")[0],
          goalId: goal.id,
          goalName: goal.name,
          amount: runningTotal,
        });
      });
    });

    // Sort by date
    allEntries.sort(
      (a, b) => new Date(a.date).getTime() - new Date(b.date).getTime(),
    );

    // Group by date and create data points
    const dateMap = new Map<string, Record<string, number>>();

    allEntries.forEach((entry) => {
      if (!dateMap.has(entry.date)) {
        dateMap.set(entry.date, {});
      }
      const dateData = dateMap.get(entry.date)!;
      dateData[entry.goalName] = entry.amount;
    });

    // Convert to array format
    const data: Record<string, string | number>[] = [];
    let lastValues: Record<string, number> = {};

    dateMap.forEach((values, date) => {
      lastValues = { ...lastValues, ...values };
      data.push({
        date: new Date(date).toLocaleDateString("en-US", {
          month: "short",
          day: "numeric",
        }),
        ...lastValues,
      });
    });

    return data;
  }, [goals]);

  const goalNames = useMemo(() => {
    return goals.map((g) => g.name);
  }, [goals]);

  const colors = [
    "#7c3aed",
    "#22c55e",
    "#eab308",
    "#ec4899",
    "#06b6d4",
    "#f97316",
  ];

  if (chartData.length === 0) {
    return (
      <motion.div
        className="p-8 text-center rounded-xl bg-white/5 border border-white/10"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <p className="text-gray-500 dark:text-gray-400">
          📊 Start saving to see your progress chart!
        </p>
      </motion.div>
    );
  }

  return (
    <motion.div
      className="w-full h-[300px] p-4 rounded-xl bg-white/5 border border-white/10"
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
    >
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart
          data={chartData}
          margin={{ top: 10, right: 30, left: 0, bottom: 0 }}
        >
          <defs>
            {goalNames.map((name, index) => (
              <linearGradient
                key={name}
                id={`color${index}`}
                x1="0"
                y1="0"
                x2="0"
                y2="1"
              >
                <stop
                  offset="5%"
                  stopColor={colors[index % colors.length]}
                  stopOpacity={0.3}
                />
                <stop
                  offset="95%"
                  stopColor={colors[index % colors.length]}
                  stopOpacity={0}
                />
              </linearGradient>
            ))}
          </defs>
          <CartesianGrid strokeDasharray="3 3" stroke="#374151" opacity={0.3} />
          <XAxis
            dataKey="date"
            stroke="#9ca3af"
            fontSize={12}
            tickLine={false}
          />
          <YAxis
            stroke="#9ca3af"
            fontSize={12}
            tickLine={false}
            tickFormatter={(value) => `$${value}`}
          />
          <Tooltip
            contentStyle={{
              backgroundColor: "rgba(17, 24, 39, 0.9)",
              border: "1px solid rgba(255, 255, 255, 0.1)",
              borderRadius: "8px",
              color: "#fff",
            }}
            formatter={(value, name) => [
              formatCurrency(typeof value === "number" ? value : 0, "USD"),
              name,
            ]}
          />
          <Legend />
          {goalNames.map((name, index) => (
            <Area
              key={name}
              type="monotone"
              dataKey={name}
              stroke={colors[index % colors.length]}
              strokeWidth={2}
              fillOpacity={1}
              fill={`url(#color${index})`}
            />
          ))}
        </AreaChart>
      </ResponsiveContainer>
    </motion.div>
  );
}
