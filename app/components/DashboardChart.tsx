"use client";

import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  ResponsiveContainer,
  Legend,
} from "recharts";

const data = [
  { name: "Jan", waste: 120, production: 800 },
  { name: "Feb", waste: 98, production: 950 },
  { name: "Mar", waste: 150, production: 1100 },
  { name: "Apr", waste: 110, production: 1050 },
  { name: "May", waste: 85, production: 1200 },
  { name: "Jun", waste: 65, production: 1350, predictedWaste: 65, predictedProduction: 1350 },
  { name: "Jul (Est)", predictedWaste: 55, predictedProduction: 1500 },
];

export function DashboardChart() {
  return (
    <div className="h-[300px] w-full">
      <ResponsiveContainer width="100%" height="100%">
        <LineChart data={data} margin={{ top: 5, right: 0, bottom: 5, left: 0 }}>
          <CartesianGrid stroke="#dcfce7" strokeDasharray="3 3" vertical={false} />
          <XAxis dataKey="name" stroke="#022c22" tick={{ fill: '#022c22' }} axisLine={false} tickLine={false} />
          <YAxis yAxisId="left" stroke="#047857" tick={{ fill: '#047857' }} axisLine={false} tickLine={false} width={40} />
          <YAxis yAxisId="right" orientation="right" stroke="#34d399" tick={{ fill: '#34d399' }} axisLine={false} tickLine={false} width={40} />
          <Tooltip
            contentStyle={{ backgroundColor: '#ffffff', borderRadius: '8px', border: '1px solid #dcfce7', color: '#022c22' }}
            itemStyle={{ fontWeight: 'bold' }}
          />
          <Legend wrapperStyle={{ paddingTop: '20px' }} />

          <Line yAxisId="left" type="monotone" dataKey="production" name="Production" stroke="#047857" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />
          <Line yAxisId="right" type="monotone" dataKey="waste" name="Waste" stroke="#34d399" strokeWidth={3} dot={{ r: 4, strokeWidth: 2 }} activeDot={{ r: 6 }} />

          <Line yAxisId="left" type="monotone" dataKey="predictedProduction" name="Pred. Production" stroke="#047857" strokeWidth={3} strokeDasharray="5 5" dot={false} activeDot={{ r: 6 }} legendType="none" />
          <Line yAxisId="right" type="monotone" dataKey="predictedWaste" name="Pred. Waste" stroke="#34d399" strokeWidth={3} strokeDasharray="5 5" dot={false} activeDot={{ r: 6 }} legendType="none" />
        </LineChart>
      </ResponsiveContainer>
    </div>
  );
}
