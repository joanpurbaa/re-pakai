"use client";

import { useState, useEffect } from "react";
import { CheckCircle2 } from "lucide-react";
import TextField from "@/app/components/TextField";
import Button from "@/app/components/Button";

export default function DailyEntryPage() {
  const [productName, setProductName] = useState("");
  const [productQuantity, setProductQuantity] = useState(0);
  const [waste, setWaste] = useState([{ produced: "", quantity: 0 }]);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [time, setTime] = useState<Date | null>(null);

  useEffect(() => {
    setTime(new Date());
    const timer = setInterval(() => setTime(new Date()), 1000);
    return () => clearInterval(timer);
  }, []);

  const handleSubmit = (e: React.SubmitEvent) => {
    e.preventDefault();
    if (!productQuantity) return;

    setIsSubmitting(true);
    setTimeout(() => {
      setIsSubmitting(false);
      setShowSuccess(true);
      setProductName("");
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
          <h2 className="text-3xl font-bold text-gray-900">Daily Input</h2>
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

      <div className="bg-white rounded-2xl p-8 relative">
        <h3 className="text-lg font-semibold text-gray-800 mb-6">Production Log</h3>

        <form onSubmit={handleSubmit} className="space-y-5">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-4">
            <TextField label="Product Name" placeholder="Batagor" id="product-name" type="text" />
            <TextField label="Product Quantity" placeholder="123" id="product-quantity" type="number" />
          </div>

          <div className="flex flex-col">
            {waste.map((waste, index) => (
              <div key={index} className="grid grid-cols-2 gap-4">
                <TextField label="Waste Produced" placeholder="Tulang Ikan" id="waste-produced" type="text" /> 
                <TextField label="Waste Quantity" placeholder="1" id="waste-quantity" type="number" /> 
              </div>
            ))}

            <Button label="Add More Waste" mode="ghost" type="button" onClick={() => setWaste([...waste, { produced: "", quantity: 0 }])} />
          </div>

          <Button label="Submit Logbook" type="button" disabled={isSubmitting || !productName} />

          {showSuccess && (
            <div className="p-4 bg-emerald-50 text-emerald-800 rounded-xl flex items-center justify-center gap-2 text-sm font-bold border border-emerald-200 shadow-sm animate-in fade-in slide-in-from-bottom-4 duration-300">
              <CheckCircle2 className="w-5 h-5 text-emerald-600" />
              Daily entry successfully added to the logbook!
            </div>
          )}
        </form>
      </div>
    </div>
  );
}