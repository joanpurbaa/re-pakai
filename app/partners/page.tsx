"use client";

import { useState } from "react";
import { Users, Handshake, Mail, Search } from "lucide-react";

const currentPartners = [
  { id: 1, name: "EcoFertilizers Inc.", type: "Agriculture", desiredWaste: "Organic Waste", status: "Active" },
  { id: 2, name: "GreenPlastics Co.", type: "Manufacturing", desiredWaste: "Plastic Waste", status: "Active" },
];

const potentialPartners = [
  { id: 3, name: "City Biogas Plant", type: "Energy", desiredWaste: "Organic Waste", match: "95%" },
  { id: 4, name: "PaperRecycle Ltd.", type: "Recycling", desiredWaste: "Paper Waste", match: "82%" },
  { id: 5, name: "GlassWorks", type: "Manufacturing", desiredWaste: "Glass Waste", match: "78%" },
  { id: 6, name: "FarmCorp", type: "Agriculture", desiredWaste: "Organic Waste", match: "99%" },
];

export default function PartnersPage() {
  const [activeTab, setActiveTab] = useState<'active' | 'potential'>('active');

  return (
    <div className="p-8 space-y-8 max-w-6xl">
      <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900">Partners Network</h2>
          <p className="text-slate-600 mt-1">Connect with other SMEs and promote a circular economy.</p>
        </div>
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-emerald-600" />
          <input
            type="text"
            placeholder="Search partners..."
            className="pl-9 pr-4 py-2 border border-emerald-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent bg-white shadow-sm w-full md:w-64 text-sm"
          />
        </div>
      </div>

      <div className="flex space-x-1 border-b border-gray-200">
        <button
          onClick={() => setActiveTab('active')}
          className={`flex items-center gap-2 py-3 px-4 text-sm font-medium border-b-2 transition-colors ${activeTab === 'active'
            ? 'border-green-600 text-green-700'
            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
        >
          <Handshake className="w-4 h-4" />
          Your Active Partners
        </button>
        <button
          onClick={() => setActiveTab('potential')}
          className={`flex items-center gap-2 py-3 px-4 text-sm font-medium border-b-2 transition-colors ${activeTab === 'potential'
            ? 'border-green-600 text-green-700'
            : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
            }`}
        >
          <Users className="w-4 h-4" />
          Potential Partners
        </button>
      </div>

      <div>
        {activeTab === 'active' && (
          <div className="bg-white rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-emerald-800 uppercase bg-emerald-50 border-b border-gray-200">
                  <tr>
                    <th scope="col" className="px-6 py-4 font-semibold">Partner Name</th>
                    <th scope="col" className="px-6 py-4 font-semibold">Type</th>
                    <th scope="col" className="px-6 py-4 font-semibold">Needs Waste</th>
                    <th scope="col" className="px-6 py-4 font-semibold text-center">Status</th>
                    <th scope="col" className="px-6 py-4 font-semibold text-center">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {currentPartners.map((partner, index) => (
                    <tr key={partner.id} className={`border-b border-gray-200 hover:bg-emerald-50/50 transition-colors ${index === currentPartners.length - 1 ? 'border-b-0' : ''}`}>
                      <td className="px-6 py-4 font-medium text-gray-900">{partner.name}</td>
                      <td className="px-6 py-4 text-gray-500">{partner.type}</td>
                      <td className="px-6 py-4 font-medium text-green-600">{partner.desiredWaste}</td>
                      <td className="px-6 py-4 text-center">
                        <span className="bg-emerald-100 text-emerald-800 text-[10px] font-bold px-2 py-1 rounded uppercase tracking-wide">
                          {partner.status}
                        </span>
                      </td>
                      <td className="px-6 py-4 flex justify-center">
                        <button className="flex items-center gap-2 px-3 py-1.5 bg-white border border-emerald-200 rounded-lg text-sm font-medium text-emerald-700 hover:bg-emerald-50 transition-colors">
                          <Mail className="w-4 h-4" />
                          Contact
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}

        {activeTab === 'potential' && (
          <div className="bg-white rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-emerald-800 uppercase bg-emerald-50 border-b border-gray-200">
                  <tr>
                    <th scope="col" className="px-6 py-4 font-semibold">Partner Name</th>
                    <th scope="col" className="px-6 py-4 font-semibold">Type</th>
                    <th scope="col" className="px-6 py-4 font-semibold">Desired Waste</th>
                    <th scope="col" className="px-6 py-4 font-semibold w-48">Match Score</th>
                    <th scope="col" className="px-6 py-4 font-semibold text-center">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {potentialPartners.map((partner, index) => (
                    <tr key={partner.id} className={`border-b border-gray-200 hover:bg-emerald-50/50 transition-colors ${index === potentialPartners.length - 1 ? 'border-b-0' : ''}`}>
                      <td className="px-6 py-4 font-medium text-gray-900">{partner.name}</td>
                      <td className="px-6 py-4 text-gray-500">{partner.type}</td>
                      <td className="px-6 py-4 font-medium text-gray-900">
                        <span className="bg-emerald-50 px-2 py-1 rounded">{partner.desiredWaste}</span>
                      </td>
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-2">
                          <div className="flex-1 bg-gray-100 rounded-full h-2">
                            <div className="bg-green-600 h-2 rounded-full" style={{ width: partner.match }} />
                          </div>
                          <span className="text-xs font-bold text-emerald-700 w-8">{partner.match}</span>
                        </div>
                      </td>
                      <td className="px-6 py-4 flex justify-center">
                        <button className="px-4 py-1.5 bg-green-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors shadow-sm">
                          Connect
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
