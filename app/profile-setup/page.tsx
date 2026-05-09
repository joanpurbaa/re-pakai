"use client";

import { useRouter } from "next/navigation";
import { Factory } from "lucide-react";
import TextField from "../components/TextField";
import Dropdown from "../components/Dropdown";
import Button from "../components/Button";

export default function ProfileSetupPage() {
  const router = useRouter();

  const SME_TYPE = ["Food and Beverage", "Textile", "Furniture", "Service"]
  const CITY = ["Bandung", "Jakarta", "Surabaya", "Semarang", "Malang", "Medan"]

  const handleComplete = (e: React.SubmitEvent) => {
    e.preventDefault();
    router.push("/");
  };

  return (
    <div className="flex items-center justify-center min-h-full p-4 md:p-8 bg-slate-50 py-12">
      <div className="p-8 w-full max-w-xl bg-white rounded-2xl shadow-xl border border-slate-100 overflow-hidden">
        <div className="flex justify-center mb-6">
          <div className="bg-emerald-100 p-3 rounded-xl">
            <Factory className="w-8 h-8 text-emerald-600" />
          </div>
        </div>
        <h2 className="text-2xl font-bold text-center text-slate-900 mb-2">Complete Your Profile</h2>
        <p className="text-center text-slate-500 mb-8">Tell us about your business so we can tailor the experience.</p>

        <form onSubmit={handleComplete} className="space-y-5">
          <TextField label="Full Name" placeholder="John Doe" id="full-name" type="text" />
          <TextField label="SME Name" placeholder="Batagor Sejuta Umat" id="sme-name" type="text" />
          <Dropdown label="SME Type" placeholder="Select a type..." data={SME_TYPE} />
          <TextField label="SME Description" placeholder="Batagor yang terbuat dari tepung pilihan dengan harga terjangkau!" id="sme-description" type="text" />
          <Dropdown label="City" placeholder="Select you city..." data={CITY} />
          <Button label="Complete Setup" type="submit" />
        </form>
      </div>
    </div>
  );
}
