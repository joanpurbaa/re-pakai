"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Factory, Sparkles, Check, Plus } from "lucide-react";

export default function ProfileSetupPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [smeName, setSmeName] = useState("");
  const [smeType, setSmeType] = useState("");
  const [city, setCity] = useState("");

  const [predictedWastes, setPredictedWastes] = useState<string[]>([]);
  const [selectedWastes, setSelectedWastes] = useState<string[]>([]);
  const [customWaste, setCustomWaste] = useState("");

  // Dummy AI prediction logic
  useEffect(() => {
    let wastes: string[] = [];
    switch (smeType) {
      case "FnB":
        wastes = ["Organic Waste", "Used Cooking Oil", "Plastic Packaging"];
        break;
      case "Textile":
        wastes = ["Fabric Scraps", "Thread Waste", "Dye Sludge"];
        break;
      case "Furniture":
        wastes = ["Wood Scraps", "Sawdust", "Metal Parts"];
        break;
      case "Electronics":
        wastes = ["E-Waste", "Batteries", "Plastic Housings"];
        break;
      case "Other":
        wastes = ["General Waste", "Cardboard"];
        break;
      default:
        wastes = [];
    }
    setPredictedWastes(wastes);
    // Auto-select predicted wastes to save user time
    setSelectedWastes(wastes);
  }, [smeType]);

  const handleToggleWaste = (waste: string) => {
    setSelectedWastes((prev) =>
      prev.includes(waste) ? prev.filter((w) => w !== waste) : [...prev, waste]
    );
  };

  const handleAddCustomWaste = () => {
    if (customWaste.trim() && !selectedWastes.includes(customWaste.trim())) {
      setSelectedWastes((prev) => [...prev, customWaste.trim()]);
      setCustomWaste("");
    }
  };

  const handleComplete = (e: React.FormEvent) => {
    e.preventDefault();
    // Simulate completing setup and redirect to dashboard
    router.push("/");
  };

  const allDisplayWastes = Array.from(new Set([...predictedWastes, ...selectedWastes]));

  return (
    <div className="flex items-center justify-center min-h-full p-4 md:p-8 bg-slate-50 py-12">
      <div className="w-full max-w-2xl bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
        <div className="p-8">
          <div className="flex justify-center mb-6">
            <div className="bg-emerald-100 p-3 rounded-xl">
              <Factory className="w-8 h-8 text-emerald-600" />
            </div>
          </div>
          <h2 className="text-2xl font-bold text-center text-slate-900 mb-2">Complete Your Profile</h2>
          <p className="text-center text-slate-500 mb-8">Tell us about your business so we can tailor the experience.</p>

          <form onSubmit={handleComplete} className="space-y-6">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Full Name</label>
                <input
                  type="text"
                  required
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-colors"
                  placeholder="John Doe"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">Business (SME) Name</label>
                <input
                  type="text"
                  required
                  value={smeName}
                  onChange={(e) => setSmeName(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-colors"
                  placeholder="Green Farms"
                />
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">SME Type</label>
                <select
                  required
                  value={smeType}
                  onChange={(e) => setSmeType(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-colors bg-white"
                >
                  <option value="" disabled>Select a type...</option>
                  <option value="FnB">Food & Beverage</option>
                  <option value="Textile">Textile & Apparel</option>
                  <option value="Furniture">Furniture</option>
                  <option value="Electronics">Electronics</option>
                  <option value="Other">Other</option>
                </select>
              </div>

              <div>
                <label className="block text-sm font-medium text-slate-700 mb-1">City</label>
                <select
                  required
                  value={city}
                  onChange={(e) => setCity(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-colors bg-white"
                >
                  <option value="" disabled>Select your city...</option>
                  <option value="Jakarta">Jakarta</option>
                  <option value="Bandung">Bandung</option>
                  <option value="Surabaya">Surabaya</option>
                  <option value="Yogyakarta">Yogyakarta</option>
                  <option value="Bali">Bali</option>
                </select>
              </div>
            </div>

            {/* AI Waste Prediction Section */}
            {smeType && (
              <div className="mt-8 p-6 bg-gradient-to-br from-emerald-50 to-emerald-100 rounded-xl border border-emerald-200">
                <div className="flex items-center gap-2 mb-4">
                  <Sparkles className="w-5 h-5 text-emerald-600" />
                  <h3 className="text-lg font-semibold text-emerald-900">AI Predicted Waste Streams</h3>
                </div>
                <p className="text-sm text-emerald-800 mb-4">
                  Based on your business type, we predict you might generate the following waste. Please check the ones that apply to you.
                </p>

                <div className="space-y-2 mb-6">
                  {allDisplayWastes.map((waste) => {
                    const isPredicted = predictedWastes.includes(waste);
                    const isSelected = selectedWastes.includes(waste);
                    return (
                      <label key={waste} className="flex items-center gap-3 p-3 bg-white rounded-lg border border-emerald-100 cursor-pointer hover:border-emerald-300 transition-colors shadow-sm">
                        <div className={`flex items-center justify-center w-5 h-5 rounded border ${isSelected ? 'bg-emerald-600 border-emerald-600' : 'border-slate-300'}`}>
                          {isSelected && <Check className="w-3 h-3 text-white" />}
                        </div>
                        <input
                          type="checkbox"
                          className="hidden"
                          checked={isSelected}
                          onChange={() => handleToggleWaste(waste)}
                        />
                        <span className="text-sm font-medium text-slate-700">{waste}</span>
                        {isPredicted && (
                          <span className="ml-auto text-xs bg-emerald-100 text-emerald-700 px-2 py-0.5 rounded-full font-medium">Predicted</span>
                        )}
                      </label>
                    );
                  })}
                </div>

                <div className="flex gap-2">
                  <input
                    type="text"
                    value={customWaste}
                    onChange={(e) => setCustomWaste(e.target.value)}
                    placeholder="Add other waste type..."
                    className="flex-1 px-4 py-2 rounded-lg border border-emerald-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 text-sm"
                    onKeyDown={(e) => {
                      if (e.key === 'Enter') {
                        e.preventDefault();
                        handleAddCustomWaste();
                      }
                    }}
                  />
                  <button
                    type="button"
                    onClick={handleAddCustomWaste}
                    className="flex items-center gap-1 px-4 py-2 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-lg transition-colors text-sm"
                  >
                    <Plus className="w-4 h-4" /> Add
                  </button>
                </div>
              </div>
            )}

            <div className="pt-6">
              <button
                type="submit"
                className="w-full py-3 px-4 bg-emerald-600 hover:bg-emerald-700 text-white font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2"
              >
                Complete Setup
              </button>
            </div>
          </form>
        </div>
      </div>
    </div>
  );
}
