"use client";

import { useState, useEffect } from "react";
import { Calculator, Save, AlertCircle, CheckCircle2, Clock, Copy, X } from "lucide-react";

// Product Data Definition with Detailed Breakdown
const PRODUCT_DATA = {
  "Product A": {
    wasteType: "Waste A",
    ratio: 0.10,
    breakdown: [
      { name: "Plastic", percentage: 0.60 },
      { name: "Oil", percentage: 0.20 },
      { name: "Organic", percentage: 0.20 }
    ]
  },
  "Product B": {
    wasteType: "Waste B",
    ratio: 0.05,
    breakdown: [
      { name: "Cardboard", percentage: 0.80 },
      { name: "Plastic", percentage: 0.20 }
    ]
  },
  "Product C": {
    wasteType: "Waste C",
    ratio: 0.08,
    breakdown: [
      { name: "Organic", percentage: 0.80 },
      { name: "Metal", percentage: 0.20 }
    ]
  },
};

type ProductKey = keyof typeof PRODUCT_DATA;

// Mocked logbook data for the modal
const MOCK_LOGBOOK = [
  { id: "LOG-001", date: "2026-05-03", product: "Product A", production: "500" },
  { id: "LOG-002", date: "2026-05-02", product: "Product B", production: "850" },
  { id: "LOG-003", date: "2026-05-01", product: "Product C", production: "1200" },
  { id: "LOG-004", date: "2026-04-30", product: "Product A", production: "450" },
];

export default function DailyEntryPage() {
  const [production, setProduction] = useState("");
  const [product, setProduct] = useState<ProductKey>("Product A");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showLogbookModal, setShowLogbookModal] = useState(false);
  const [isCalculated, setIsCalculated] = useState(false);

  // Real-time clock state
  const [time, setTime] = useState<Date | null>(null);

  useEffect(() => {
    setTime(new Date());
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const currentProductData = PRODUCT_DATA[product];
  const productionNum = parseFloat(production);
  const estimatedWaste = !isNaN(productionNum) ? (productionNum * currentProductData.ratio).toFixed(2) : "0.00";

  const handleProductChange = (e: React.ChangeEvent<HTMLSelectElement>) => {
    setProduct(e.target.value as ProductKey);
    setIsCalculated(false);
  };

  const handleProductionChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setProduction(e.target.value);
    setIsCalculated(false);
  };

  const handleSelectLogbookEntry = (entry: typeof MOCK_LOGBOOK[0]) => {
    setProduct(entry.product as ProductKey);
    setProduction(entry.production);
    setIsCalculated(false);
    setShowLogbookModal(false);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!production || isNaN(productionNum)) return;

    setIsSubmitting(true);
    // Simulate an API call delay
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
      setProduction("");
      setProduct("Product A");
      setIsCalculated(false);
      setTimeout(() => setShowSuccess(false), 3000);
    }, 800);
  };

  const formatDate = (date: Date) => {
    return date.toLocaleDateString('en-US', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' });
  };

  const formatTime = (date: Date) => {
    return date.toLocaleTimeString('en-US', { hour: '2-digit', minute: '2-digit', second: '2-digit' });
  };

  return (
    <div className="p-8 space-y-8 bg-slate-50 min-h-[calc(100vh-2rem)]">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Daily Entry</h2>
          <p className="text-slate-600 mt-1">Record today's production and calculate estimated waste.</p>
        </div>
        {time && (
          <div className="flex items-center gap-3 px-5 py-3">
            <div className="text-right">
              <div className="text-sm font-bold text-gray-900">{formatTime(time)}</div>
              <div className="text-xs font-medium text-slate-500">{formatDate(time)}</div>
            </div>
          </div>
        )}
      </div>

      <div className="bg-white rounded-2xl p-8 relative max-w-3xl mx-auto">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-800">Production Log</h3>
          <button
            type="button"
            onClick={() => setShowLogbookModal(true)}
            className="flex items-center gap-2 text-sm font-semibold text-emerald-700 bg-emerald-50 hover:bg-emerald-100 px-4 py-2 rounded-lg transition-colors border border-emerald-200 shadow-sm hover:shadow"
          >
            <Copy className="w-4 h-4" />
            Load from Logbook
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-8">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label htmlFor="product" className="block text-sm font-semibold text-gray-700 mb-2">
                Product Type
              </label>
              <div className="relative">
                <select
                  id="product"
                  value={product}
                  onChange={handleProductChange}
                  className="block w-full rounded-xl border border-slate-300 py-3.5 px-4 text-lg text-gray-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all bg-white appearance-none"
                >
                  {Object.keys(PRODUCT_DATA).map((key) => (
                    <option key={key} value={key}>{key}</option>
                  ))}
                </select>
                <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
                  <svg className="w-5 h-5 text-gray-400" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                </div>
              </div>
            </div>

            <div>
              <label htmlFor="production" className="block text-sm font-semibold text-gray-700 mb-2">
                Total Production Amount
              </label>
              <div className="relative">
                <input
                  id="production"
                  type="number"
                  step="0.01"
                  min="0"
                  value={production}
                  onChange={handleProductionChange}
                  placeholder="e.g. 500"
                  required
                  className="block w-full rounded-xl border border-slate-300 py-3.5 px-4 text-lg text-gray-900 focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all placeholder:text-slate-400"
                />
                <div className="absolute inset-y-0 right-0 flex items-center pr-4 pointer-events-none">
                  <span className="text-gray-500 font-medium bg-slate-100 px-2 py-1 rounded">kg</span>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end pt-2 pb-4 border-b border-slate-100">
            <button
              type="button"
              onClick={() => setIsCalculated(true)}
              disabled={!production || isNaN(productionNum) || productionNum <= 0}
              className="w-full sm:w-auto flex items-center justify-center gap-2 bg-slate-800 hover:bg-slate-900 text-white font-semibold py-3 px-6 rounded-xl transition-all disabled:opacity-50 disabled:cursor-not-allowed shadow-sm hover:shadow"
            >
              <Calculator className="w-5 h-5" />
              Calculate Waste
            </button>
          </div>

          {isCalculated ? (
            <div className="bg-gradient-to-br from-emerald-50 to-teal-50 rounded-2xl p-6 border border-emerald-100 flex flex-col md:flex-row md:items-start gap-5 shadow-inner">
            <div className="bg-white p-3 rounded-xl mt-0.5 shadow-sm border border-emerald-100 shrink-0">
              <Calculator className="w-6 h-6 text-emerald-600" />
            </div>
            <div className="flex-1 w-full">
              <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-2">
                <h4 className="text-sm font-semibold text-emerald-900">Estimated Waste Generated</h4>
                <div className="text-emerald-800 font-semibold bg-white px-3 py-1.5 rounded-lg border border-emerald-200/60 shadow-sm text-sm">
                  Generated Type: <span className="text-emerald-600">{currentProductData.wasteType}</span>
                </div>
              </div>

              <div className="flex items-baseline gap-2 mt-3 mb-5">
                <span className="text-5xl font-black text-emerald-700 tracking-tight">{estimatedWaste}</span>
                <span className="text-emerald-600 font-bold text-xl">kg</span>
              </div>

              {/* Detailed Breakdown */}
              {productionNum > 0 && (
                <div className="bg-white/70 p-5 rounded-xl border border-emerald-100/80 mb-4 shadow-sm">
                  <p className="text-sm font-bold text-emerald-900 mb-3 border-b border-emerald-100/50 pb-2">Waste Breakdown Details:</p>
                  <ul className="space-y-2">
                    {currentProductData.breakdown.map((item, idx) => {
                      const amount = (parseFloat(estimatedWaste) * item.percentage).toFixed(2);
                      return (
                        <li key={idx} className="flex justify-between items-center text-sm">
                          <span className="text-emerald-800 flex items-center gap-2.5 font-medium">
                            <span className="w-1.5 h-1.5 rounded-full bg-emerald-500"></span>
                            {item.name} <span className="text-emerald-600/70 text-xs">({(item.percentage * 100).toFixed(0)}%)</span>
                          </span>
                          <span className="font-bold text-emerald-900">{amount} kg</span>
                        </li>
                      );
                    })}
                  </ul>
                </div>
              )}

              <p className="text-xs text-emerald-700/80 mt-2 flex items-center gap-1.5 px-2">
                <AlertCircle className="w-4 h-4 shrink-0 text-emerald-500" />
                Based on {(currentProductData.ratio * 100).toFixed(0)}% overall waste ratio model for {product}
              </p>
            </div>
          </div>
          ) : (
            <div className="bg-slate-50 rounded-2xl p-8 border-2 border-slate-200 border-dashed flex flex-col items-center justify-center text-center gap-4 text-slate-500 py-12">
               <div className="bg-slate-100 p-3 rounded-full">
                 <Calculator className="w-8 h-8 text-slate-400" />
               </div>
               <p className="max-w-sm text-sm">Enter your production amount above and click <strong>Calculate Waste</strong> to generate your estimated waste breakdown.</p>
            </div>
          )}

          <div className="pt-4">
            <button
              type="submit"
              disabled={isSubmitting || !production || !isCalculated}
              className="w-full flex items-center justify-center gap-2 bg-emerald-600 hover:bg-emerald-700 text-white font-bold py-4 px-6 rounded-xl transition-all duration-200 disabled:opacity-50 disabled:hover:bg-emerald-600 focus:ring-4 focus:ring-emerald-200 outline-none text-lg shadow-md hover:shadow-lg active:scale-[0.98]"
            >
              {isSubmitting ? (
                <span className="flex items-center gap-2">
                  <svg className="animate-spin -ml-1 mr-2 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                    <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                    <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                  </svg>
                  Saving Entry...
                </span>
              ) : (
                <>
                  <Save className="w-5 h-5" />
                  Submit Logbook Entry
                </>
              )}
            </button>
          </div>

          {showSuccess && (
            <div className="p-4 bg-emerald-50 text-emerald-800 rounded-xl flex items-center justify-center gap-2 text-sm font-bold border border-emerald-200 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-300">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              Daily entry successfully added to the logbook!
            </div>
          )}
        </form>
      </div>

      {/* Logbook Selection Modal */}
      {showLogbookModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-900/40 backdrop-blur-sm animate-in fade-in duration-200">
          <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden flex flex-col max-h-[85vh] animate-in zoom-in-95 duration-200">
            <div className="flex items-center justify-between p-6 border-b border-slate-100 bg-slate-50/50">
              <div>
                <h3 className="text-xl font-bold text-gray-900">Select from Logbook</h3>
                <p className="text-sm text-slate-500 mt-1">Pick a previous entry to populate the form</p>
              </div>
              <button
                onClick={() => setShowLogbookModal(false)}
                className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-200 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>

            <div className="p-6 overflow-y-auto">
              <div className="space-y-3">
                {MOCK_LOGBOOK.map((entry) => (
                  <button
                    key={entry.id}
                    onClick={() => handleSelectLogbookEntry(entry)}
                    className="w-full flex items-center justify-between p-4 rounded-xl border border-slate-200 hover:border-emerald-500 hover:bg-emerald-50 hover:shadow-md transition-all text-left group"
                  >
                    <div>
                      <div className="font-semibold text-gray-900 group-hover:text-emerald-800 transition-colors">
                        {entry.product}
                      </div>
                      <div className="text-sm text-slate-500 mt-1">
                        {entry.date} • ID: {entry.id}
                      </div>
                    </div>
                    <div className="text-right">
                      <div className="text-xs text-slate-500 mb-0.5">Production</div>
                      <div className="font-bold text-gray-900 group-hover:text-emerald-700 transition-colors">
                        {entry.production} <span className="text-sm font-medium text-slate-500 group-hover:text-emerald-600">kg</span>
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}