import { Edit2, Trash2, Plus } from "lucide-react";

const logs = [
  { id: 1, date: "2026-05-03", category: "Organic", production: 500, waste: 12 },
  { id: 2, date: "2026-05-02", category: "Biogas", production: 200, waste: 5 },
  { id: 3, date: "2026-05-01", category: "Compost", production: 300, waste: 8 },
  { id: 4, date: "2026-04-30", category: "Plastic", production: 150, waste: 25 },
  { id: 5, date: "2026-04-29", category: "Organic", production: 450, waste: 10 },
];

export default function LogbookPage() {
  return (
    <div className="p-8 space-y-8 max-w-6xl">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Logbook</h2>
        <p className="text-slate-600 mt-1">Manage and track your daily production logs.</p>
      </div>

      <div className="bg-white rounded-2xl overflow-hidden">
        <div className="overflow-x-auto">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-emerald-800 uppercase bg-emerald-50 border-b border-gray-200">
              <tr>
                <th scope="col" className="px-6 py-4 font-semibold">Date</th>
                <th scope="col" className="px-6 py-4 font-semibold">Category</th>
                <th scope="col" className="px-6 py-4 font-semibold text-right">Production (kg)</th>
                <th scope="col" className="px-6 py-4 font-semibold text-right">Waste (kg)</th>
                <th scope="col" className="px-6 py-4 font-semibold text-center">Actions</th>
              </tr>
            </thead>
            <tbody>
              {logs.map((log, index) => (
                <tr
                  key={log.id}
                  className={`border-b border-gray-200 hover:bg-emerald-50/50 transition-colors ${index === logs.length - 1 ? 'border-b-0' : ''}`}
                >
                  <td className="px-6 py-4 font-medium text-gray-900">
                    {log.date}
                  </td>
                  <td className="px-6 py-4">
                    <span className="bg-emerald-100 text-emerald-800 text-xs font-medium px-2.5 py-0.5 rounded-full">
                      {log.category}
                    </span>
                  </td>
                  <td className="px-6 py-4 text-right text-gray-900 font-medium">
                    {log.production}
                  </td>
                  <td className="px-6 py-4 text-right text-red-600 font-medium">
                    {log.waste}
                  </td>
                  <td className="px-6 py-4">
                    <div className="flex items-center justify-center gap-3">
                      <button className="text-emerald-600 hover:text-emerald-900 transition-colors" title="Edit">
                        <Edit2 className="w-4 h-4" />
                      </button>
                      <button className="text-red-500 hover:text-red-700 transition-colors" title="Delete">
                        <Trash2 className="w-4 h-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}
