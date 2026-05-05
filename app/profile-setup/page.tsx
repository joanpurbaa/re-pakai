"use client";

import { useState, useEffect } from "react";
import { useRouter } from "next/navigation";
import { Factory, Sparkles, Check, Plus } from "lucide-react";

export default function ProfileSetupPage() {
  const router = useRouter();
  const [fullName, setFullName] = useState("");
  const [smeName, setSmeName] = useState("");
  const [smeType, setSmeType] = useState("");
  const [smeDescription, setSmeDescription] = useState("");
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
            <div className="grid grid-cols-1 gap-6">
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
                <label className="block text-sm font-medium text-slate-700 mb-1">SME Name</label>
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
                <label className="block text-sm font-medium text-slate-700 mb-1">SME Description</label>
                <input
                  type="text"
                  required
                  value={smeDescription}
                  onChange={(e) => setSmeDescription(e.target.value)}
                  className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-colors"
                  placeholder="Green Farms"
                />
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
