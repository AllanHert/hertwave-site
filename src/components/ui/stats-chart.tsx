"use client";

import { Area, AreaChart, ResponsiveContainer, Tooltip } from "recharts";

interface DataPoint {
  name: string;
  value: number;
}

const GROWTH_DATA: readonly DataPoint[] = [
  { name: "Jan", value: 20 },
  { name: "Fev", value: 35 },
  { name: "Mar", value: 50 },
  { name: "Abr", value: 70 },
  { name: "Mai", value: 95 },
  { name: "Jun", value: 120 },
  { name: "Jul", value: 155 },
];

export const StatsChart = () => {
  return (
    <div className="mt-8 h-48 w-full">
      <ResponsiveContainer width="100%" height="100%">
        <AreaChart data={GROWTH_DATA.slice()}>
          <defs>
            <linearGradient id="colorBrand" x1="0" y1="0" x2="0" y2="1">
              <stop offset="5%" stopColor="#0070F3" stopOpacity={0.4} />
              <stop offset="95%" stopColor="#0070F3" stopOpacity={0} />
            </linearGradient>
          </defs>
          <Tooltip
            contentStyle={{
              backgroundColor: "#FAFAFA",
              border: "1px solid #E5E7EB",
              borderRadius: "8px",
              fontSize: "14px",
            }}
          />
          <Area
            type="monotone"
            dataKey="value"
            stroke="#0070F3"
            strokeWidth={2}
            fillOpacity={1}
            fill="url(#colorBrand)"
          />
        </AreaChart>
      </ResponsiveContainer>
    </div>
  );
};
