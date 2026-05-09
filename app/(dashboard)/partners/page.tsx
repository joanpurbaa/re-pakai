"use client";

import { useState } from "react";
import { Users, Handshake, Mail, Search, Inbox, Check, X, Globe, Eye } from "lucide-react";
import PartnerModal from "./partner-modal";

type PartnerType = {
  email: string;
  fullName: string;
  city: string;
  sName: string;
  sType: string;
  sDescription: string;
  wasteNeed: string[];
  wasteProduced: string[];
}

const PARTNERS: PartnerType[] = [
  { email: "sme1@mail.com", fullName: "john doe 1", city: "Bandung", sName: "SME 1", sType: "FnB", sDescription: "SME 1 is an SME built by me to help and distribute x using y waste.", wasteNeed: ["organic"], wasteProduced: ["plastic"] },
  { email: "sme2@mail.com", fullName: "john doe 2", city: "Jakarta", sName: "SME 2", sType: "Manufacturing", sDescription: "SME 2 is an SME built by me to help and distribute x using y waste.", wasteNeed: ["plastic"], wasteProduced: ["organic"] },
  { email: "sme3@mail.com", fullName: "john doe 3", city: "Surabaya", sName: "SME 3", sType: "Agriculture", sDescription: "SME 3 is an SME built by me to help and distribute x using y waste.", wasteNeed: ["organic"], wasteProduced: ["plastic"] },
  { email: "sme4@mail.com", fullName: "john doe 4", city: "Bali", sName: "SME 4", sType: "Textile", sDescription: "SME 4 is an SME built by me to help and distribute x using y waste.", wasteNeed: ["plastic"], wasteProduced: ["organic"] },
  { email: "sme5@mail.com", fullName: "john doe 5", city: "Bandung", sName: "SME 5", sType: "FnB", sDescription: "SME 5 is an SME built by me to help and distribute x using y waste.", wasteNeed: ["organic"], wasteProduced: ["plastic"] },
  { email: "sme6@mail.com", fullName: "john doe 6", city: "Jakarta", sName: "SME 6", sType: "Manufacturing", sDescription: "SME 6 is an SME built by me to help and distribute x using y waste.", wasteNeed: ["plastic"], wasteProduced: ["organic"] },
  { email: "sme7@mail.com", fullName: "john doe 7", city: "Surabaya", sName: "SME 7", sType: "Agriculture", sDescription: "SME 7 is an SME built by me to help and distribute x using y waste.", wasteNeed: ["organic"], wasteProduced: ["plastic"] },
  { email: "sme8@mail.com", fullName: "john doe 8", city: "Bali", sName: "SME 8", sType: "Textile", sDescription: "SME 8 is an SME built by me to help and distribute x using y waste.", wasteNeed: ["plastic"], wasteProduced: ["organic"] },
  { email: "sme9@mail.com", fullName: "john doe 9", city: "Bandung", sName: "SME 9", sType: "FnB", sDescription: "SME 9 is an SME built by me to help and distribute x using y waste.", wasteNeed: ["organic"], wasteProduced: ["plastic"] },
  { email: "sme10@mail.com", fullName: "john doe 10", city: "Jakarta", sName: "SME 10", sType: "Manufacturing", sDescription: "SME 10 is an SME built by me to help and distribute x using y waste.", wasteNeed: ["plastic"], wasteProduced: ["organic"] },
  { email: "sme11@mail.com", fullName: "john doe 11", city: "Surabaya", sName: "SME 11", sType: "Agriculture", sDescription: "SME 11 is an SME built by me to help and distribute x using y waste.", wasteNeed: ["organic"], wasteProduced: ["plastic"] },
  { email: "sme12@mail.com", fullName: "john doe 12", city: "Bali", sName: "SME 12", sType: "Textile", sDescription: "SME 12 is an SME built by me to help and distribute x using y waste.", wasteNeed: ["plastic"], wasteProduced: ["organic"] },
]

const TABS = [
  { slug: "active", title: "Active Partners", icon: <Handshake className="w-4 h-4" /> },
  { slug: "potential", title: "Potential Partners", icon: <Users className="w-4 h-4" /> },
  { slug: "incoming", title: "Incoming Requests", icon: <Inbox className="w-4 h-4" /> },
  { slug: "all", title: "Explore All", icon: <Globe className="w-4 h-4" /> },
]

export default function PartnersPage() {
  const [activeTab, setActiveTab] = useState<string>('active');
  const [selectedPartner, setSelectedPartner] = useState<PartnerType | null>(null);

  return (
    <div className="p-8 space-y-8 relative">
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
            className="pl-9 pr-4 py-2 border border-emerald-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-600 focus:border-transparent bg-white w-full md:w-64 text-sm"
          />
        </div>
      </div>

      <div className="flex space-x-1 border-b border-gray-200">
        {TABS.map((tab, index) => (
          <button
            key={index}
            onClick={() => setActiveTab(tab.slug)}
            className={`cursor-pointer flex items-center gap-2 py-3 px-4 text-sm font-medium border-b-2 transition-colors ${activeTab === tab.slug
              ? 'border-green-600 text-green-700'
              : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
          >
            {tab.icon}
            {tab.title}
          </button>
        ))}
      </div>

      <div>
        {activeTab === 'active' && (
          <div className="bg-white rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-emerald-800 bg-emerald-50 border-b border-gray-200">
                  <tr>
                    <th scope="col" className="px-6 py-4 font-semibold">Partner Name</th>
                    <th scope="col" className="px-6 py-4 font-semibold">Type</th>
                    <th scope="col" className="px-6 py-4 font-semibold">Needs Waste</th>
                    <th scope="col" className="px-6 py-4 font-semibold text-center">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {PARTNERS.slice(0, 3).map((partner, index) => (
                    <tr key={index} className={`border-b border-gray-200 hover:bg-emerald-50/50 transition-colors ${index === PARTNERS.length - 1 ? 'border-b-0' : ''}`}>
                      <td className="px-6 py-4 font-medium text-gray-900">{partner.sName}</td>
                      <td className="px-6 py-4 text-gray-500">{partner.sType}</td>
                      <td className="px-6 py-4 font-medium text-gray-900">
                        <span className="bg-emerald-50 px-2 py-1 rounded">{partner.wasteNeed}</span>
                      </td>
                      <td className="px-6 py-4 flex justify-center gap-2">
                        <button
                          onClick={() => setSelectedPartner(partner)}
                          className="flex items-center gap-2 px-3 py-1.5 bg-white border border-emerald-200 rounded-lg text-sm font-medium text-emerald-700 hover:bg-emerald-50 transition-colors shadow-sm"
                        >
                          <Eye className="w-4 h-4" />
                          View Profile
                        </button>
                        <button className="flex items-center gap-2 px-3 py-1.5 bg-emerald-600 border border-emerald-600 rounded-lg text-sm font-medium text-white hover:bg-emerald-700 transition-colors shadow-sm">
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
                <thead className="text-xs text-emerald-800 bg-emerald-50 border-b border-gray-200">
                  <tr>
                    <th scope="col" className="px-6 py-4 font-semibold">Partner Name</th>
                    <th scope="col" className="px-6 py-4 font-semibold">City</th>
                    <th scope="col" className="px-6 py-4 font-semibold">SME Type</th>
                    <th scope="col" className="px-6 py-4 font-semibold">Desired Waste</th>
                    <th scope="col" className="px-6 py-4 font-semibold">Match Score</th>
                    <th scope="col" className="px-6 py-4 font-semibold text-center">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {PARTNERS.slice(3, 6).map((partner, index) => (
                    <tr key={index} className={`border-b border-gray-200 hover:bg-emerald-50/50 transition-colors ${index === PARTNERS.length - 1 ? 'border-b-0' : ''}`}>
                      <td className="px-6 py-4 font-medium text-gray-900">{partner.sName}</td>
                      <td className="px-6 py-4 font-medium text-gray-900">Bandung</td>
                      <td className="px-6 py-4 text-gray-500">{partner.sType}</td>
                      <td className="px-6 py-4 font-medium text-gray-900">
                        <span className="bg-emerald-50 px-2 py-1 rounded">{partner.wasteNeed}</span>
                      </td>
                      <td className="px-6 py-4 font-medium text-gray-900">90%</td>
                      <td className="px-6 py-4 flex justify-center gap-2">
                        <button
                          onClick={() => setSelectedPartner(partner)}
                          className="flex items-center gap-2 px-3 py-1.5 bg-white border border-emerald-200 rounded-lg text-sm font-medium text-emerald-700 hover:bg-emerald-50 transition-colors shadow-sm"
                        >
                          <Eye className="w-4 h-4" />
                          View Profile
                        </button>
                        <button className="px-4 py-1.5 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors shadow-sm">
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

        {activeTab === 'incoming' && (
          <div className="bg-white rounded-2xl overflow-hidden">
            {PARTNERS.length === 0 ? (
              <div className="p-12 flex flex-col items-center justify-center text-center">
                <div className="bg-emerald-50 p-4 rounded-full mb-4">
                  <Inbox className="w-8 h-8 text-emerald-600" />
                </div>
                <h3 className="text-lg font-semibold text-gray-900 mb-1">No incoming requests</h3>
                <p className="text-gray-500 text-sm">You're all caught up! When other SMEs want to partner with you, their requests will appear here.</p>
              </div>
            ) : (
              <div className="overflow-x-auto">
                <table className="w-full text-sm text-left">
                  <thead className="text-xs text-emerald-800 bg-emerald-50 border-b border-gray-200">
                    <tr>
                      <th scope="col" className="px-6 py-4 font-semibold">Requester</th>
                      <th scope="col" className="px-6 py-4 font-semibold">Type</th>
                      <th scope="col" className="px-6 py-4 font-semibold">Waste Produced</th>
                      <th scope="col" className="px-6 py-4 font-semibold text-center">Actions</th>
                    </tr>
                  </thead>
                  <tbody>
                    {PARTNERS.slice(6, 8).map((request, index) => (
                      <tr key={index} className={`border-b border-gray-200 hover:bg-emerald-50/50 transition-colors ${index === PARTNERS.length - 1 ? 'border-b-0' : ''}`}>
                        <td className="px-6 py-4 font-medium text-gray-900">{request.sName}</td>
                        <td className="px-6 py-4 text-gray-500">{request.sType}</td>
                        <td className="px-6 py-4 font-medium text-gray-900">
                          <span className="bg-emerald-50 px-2 py-1 rounded">{request.wasteNeed}</span>
                        </td>
                        <td className="px-6 py-4 flex justify-center items-center gap-2">
                          <button
                            onClick={() => setSelectedPartner(request)}
                            className="p-1.5 bg-white border border-emerald-200 text-emerald-700 rounded-lg hover:bg-emerald-50 transition-colors shadow-sm"
                            title="View Profile"
                          >
                            <Eye className="w-4 h-4" />
                          </button>
                          <button
                            className="flex items-center gap-1 px-3 py-1.5 bg-emerald-600 text-white rounded-lg text-xs font-medium hover:bg-emerald-700 transition-colors shadow-sm"
                          >
                            <Check className="w-3.5 h-3.5" /> Accept
                          </button>
                          <button
                            className="flex items-center gap-1 px-3 py-1.5 bg-white border border-gray-300 text-gray-700 rounded-lg text-xs font-medium hover:bg-gray-50 transition-colors shadow-sm"
                          >
                            <X className="w-3.5 h-3.5" /> Reject
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            )}
          </div>
        )}

        {activeTab === 'all' && (
          <div className="bg-white rounded-2xl overflow-hidden">
            <div className="overflow-x-auto">
              <table className="w-full text-sm text-left">
                <thead className="text-xs text-emerald-800 bg-emerald-50 border-b border-gray-200">
                  <tr>
                    <th scope="col" className="px-6 py-4 font-semibold">Partner Name</th>
                    <th scope="col" className="px-6 py-4 font-semibold">Type</th>
                    <th scope="col" className="px-6 py-4 font-semibold">Desired Waste</th>
                    <th scope="col" className="px-6 py-4 font-semibold w-48">Match Score</th>
                    <th scope="col" className="px-6 py-4 font-semibold text-center">Action</th>
                  </tr>
                </thead>
                <tbody>
                  {PARTNERS.slice(8, 12).map((user, index) => (
                    <tr key={index} className={`border-b border-gray-200 hover:bg-emerald-50/50 transition-colors ${index === PARTNERS.length - 1 ? 'border-b-0' : ''}`}>
                      <td className="px-6 py-4 font-medium text-gray-900">{user.sName}</td>
                      <td className="px-6 py-4 text-gray-500">{user.sType}</td>
                      <td className="px-6 py-4 font-medium text-gray-900">
                        <span className="bg-emerald-50 px-2 py-1 rounded">{user.wasteNeed}</span>
                      </td>
                      <td className="px-6 py-4 font-medium text-gray-900">90%</td>
                      <td className="px-6 py-4 flex justify-center gap-2">
                        <button
                          onClick={() => setSelectedPartner(user)}
                          className="flex items-center gap-2 px-3 py-1.5 bg-white border border-emerald-200 rounded-lg text-sm font-medium text-emerald-700 hover:bg-emerald-50 transition-colors shadow-sm"
                        >
                          <Eye className="w-4 h-4" />
                          View Profile
                        </button>
                        <button className="px-4 py-1.5 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors shadow-sm">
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

      {selectedPartner && (
        <PartnerModal selectedPartner={selectedPartner} setSelectedPartner={setSelectedPartner} />
      )}
    </div>
  );
}
