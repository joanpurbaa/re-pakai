import Link from "next/link";
import { DashboardChart } from "../components/DashboardChart";
import { Sparkles, TrendingDown, TrendingUp, Package, Factory, Trash2, Recycle } from "lucide-react";

const recentLogs = [
  { id: 1, date: "2026-05-03", wasteType: "Organic", produced: "500 kg", wasteAmount: "12 kg" },
  { id: 2, date: "2026-05-02", wasteType: "Organic", produced: "200 m3", wasteAmount: "5 kg" },
  { id: 3, date: "2026-05-01", wasteType: "Plastic", produced: "300 kg", wasteAmount: "8 kg" },
];

const currentPartners = [
  { id: 1, name: "EcoFarms", type: "FnB", desiredWaste: "Organic" },
  { id: 2, name: "StyleRecycle", type: "Textile", desiredWaste: "Plastic" },
  { id: 3, name: "GreenBites", type: "FnB", desiredWaste: "Organic" },
  { id: 4, name: "Parnter XYZ", type: "Furniture", desiredWaste: "Material" },
];

export default function Dashboard() {
  return (
    <div className="p-8 space-y-8 bg-slate-50">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Dashboard</h2>
        <p className="text-slate-600 mt-1">Welcome back! Here's your production and waste overview.</p>
      </div>

      <div className="flex gap-4">
        <div className="flex items-center gap-4 bg-white rounded-xl p-4">
          <div className="rounded-full bg-green-100 p-2">
            <Factory />
          </div>
          <div>
            <p className="font-medium text-sm text-slate-600">Today's Production</p>
            <p className="font-bold text-2xl text-slate-900">500 <span className="font-semibold text-sm text-slate-400">kg</span></p>
          </div>
        </div>

        <div className="flex items-center gap-4 bg-white rounded-xl p-4">
          <div className="rounded-full bg-red-100 p-2">
            <Trash2 />
          </div>
          <div>
            <p className="font-medium text-sm text-slate-600">Today's Waste</p>
            <p className="font-bold text-2xl text-slate-900">40 <span className="font-semibold text-sm text-slate-400">kg</span></p>
          </div>
        </div>

        <div className="self-center h-[50px] w-0.25 bg-slate-300"></div>

        <div className="flex items-center gap-4 bg-white rounded-xl p-4">
          <div className="rounded-full bg-yellow-100 p-2">
            <Recycle />
          </div>
          <div>
            <p className="font-medium text-sm text-slate-600">Total Recirculated</p>
            <p className="font-bold text-2xl text-slate-900">231 <span className="font-semibold text-sm text-slate-400">kg</span></p>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        <div className="lg:col-span-2">
          <h3 className="text-xl font-semibold text-gray-900 mb-4">Production & Waste Overview</h3>
          <div className="bg-white rounded-2xl p-6">
            <div className="flex items-center justify-end mb-6">
              <span className="text-sm font-medium text-emerald-600 bg-emerald-100 px-3 py-1 rounded-full">
                Past 6 Months
              </span>
            </div>
            <DashboardChart />
          </div>
        </div>

        <div className="bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-2xl p-6 border border-emerald-200">
          <div className="flex items-center gap-2 mb-6">
            <Sparkles className="w-6 h-6 text-emerald-600" />
            <h3 className="text-xl font-semibold text-emerald-900">AI Insights</h3>
          </div>
          <ul className="space-y-8">
            <li className="flex items-start gap-3">
              <div className="mt-1 bg-emerald-200 p-1 rounded-full"><TrendingDown className="w-4 h-4 text-emerald-700" /></div>
              <p className="text-sm text-emerald-800 leading-relaxed">
                Your waste production has decreased by <strong>15%</strong> compared to last month. Keep up the good work!
              </p>
            </li>
            <li className="flex items-start gap-3">
              <div className="mt-1 bg-emerald-200 p-1 rounded-full"><TrendingUp className="w-4 h-4 text-emerald-700" /></div>
              <p className="text-sm text-emerald-800 leading-relaxed">
                Based on today's organic fertilizer production, we estimate <strong>12 kg</strong> of organic waste.
              </p>
            </li>
            <li className="flex items-start gap-3">
              <div className="mt-1 bg-emerald-200 p-1 rounded-full"><Package className="w-4 h-4 text-emerald-700" /></div>
              <p className="text-sm text-emerald-800 leading-relaxed">
                Consider connecting with <strong>FarmCorp</strong> in the partners page; they are looking for organic waste.
              </p>
            </li>
          </ul>
        </div>
      </div>

      <div className="grid grid-cols-1 xl:grid-cols-2 gap-8">
        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-semibold text-gray-900">Recent Logbook Entries</h3>
            <Link href="/logbook" className="text-sm font-medium text-emerald-600 hover:underline cursor-pointer">View All</Link>
          </div>
          <div className="flex flex-col gap-8 bg-white rounded-xl p-5">
            {recentLogs.map((log) => (
              <div key={log.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <span className="text-xs font-medium text-emerald-600 bg-emerald-50 px-2 py-1 rounded">
                    {log.date}
                  </span>
                  <span className="text-xs font-medium text-blue-600 bg-blue-50 px-2 py-1 rounded">
                    {log.wasteType}
                  </span>
                </div>
                <div className="flex items-center gap-6 text-sm">
                  <div>
                    <span className="text-gray-500 block text-xs mb-0.5">Amount Prod.</span>
                    <span className="font-medium text-gray-900">{log.produced}</span>
                  </div>
                  <div>
                    <span className="text-gray-500 block text-xs mb-0.5">Waste Prod.</span>
                    <span className="font-medium text-red-600">{log.wasteAmount}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>

        <div>
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-semibold text-gray-900">Current Partners</h3>
            <Link href="/partners" className="text-sm font-medium text-emerald-600 hover:underline cursor-pointer">View All</Link>
          </div>
          <div className="flex flex-col gap-4 bg-white rounded-xl p-5">
            {currentPartners.map((partner) => (
              <div key={partner.id} className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
                <div className="flex items-center gap-2">
                  <h4 className="font-semibold text-gray-900">{partner.name}</h4>
                  <span className="text-xs font-medium text-purple-600 bg-purple-50 px-2 py-1 rounded">{partner.type}</span>
                </div>
                <div className="text-sm">
                  <span className="text-gray-500 block text-xs mb-0.5">Desired Waste</span>
                  <span className="font-medium text-blue-600">{partner.desiredWaste}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}
