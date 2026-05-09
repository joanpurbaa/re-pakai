import { Edit2, Trash2 } from "lucide-react";

const logs = [
  { id: 1, date: "2026-05-03", product: "Batagor", productQuantity: 500, waste: "tulang bekas", wasteQuantity: 10 },
  { id: 2, date: "2026-05-02", product: "Batagor", productQuantity: 200, waste: "tulang bekas", wasteQuantity: 10 },
  { id: 3, date: "2026-05-01", product: "Batagor", productQuantity: 300, waste: "tulang bekas", wasteQuantity: 10 },
  { id: 4, date: "2026-04-30", product: "Batagor", productQuantity: 150, waste: "tulang bekas", wasteQuantity: 10 },
  { id: 5, date: "2026-04-29", product: "Batagor", productQuantity: 450, waste: "tulang bekas", wasteQuantity: 10 },
];

export default function LogbookPage() {
  return (
    <div className="p-8 space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-gray-900">Logbook</h2>
        <p className="text-slate-600 mt-1">Manage and track your daily production logs.</p>
      </div>

      <div className="bg-white rounded-2xl overflow-hidden">
          <table className="w-full text-sm text-left">
            <thead className="text-xs text-emerald-800 uppercase bg-emerald-50 border-b border-gray-200">
              <tr>
                <th scope="col" className="px-6 py-4 font-semibold">Date</th>
                <th scope="col" className="px-6 py-4 font-semibold">Product</th>
                <th scope="col" className="px-6 py-4 font-semibold text-center">Product Quantity</th>
                <th scope="col" className="px-6 py-4 font-semibold">Waste</th>
                <th scope="col" className="px-6 py-4 font-semibold text-center">Waste Quantity</th>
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
                    {log.product}
                  </td>
                  <td className="px-6 py-4 text-center text-gray-900">
                    {log.productQuantity}
                  </td>
                  <td className="px-6 py-4 text-gray-900">
                    {log.waste}
                  </td>
                  <td className="px-6 py-4 text-center text-gray-900">
                    {log.wasteQuantity}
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
  );
}
