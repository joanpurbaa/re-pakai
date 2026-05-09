import { Mail, MapPin } from "lucide-react";

export default function PartnerModal({ selectedPartner, setSelectedPartner }: { selectedPartner: any, setSelectedPartner: (partner: any) => void }) {
    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
            <div className="bg-white rounded-2xl shadow-xl w-full max-w-lg overflow-hidden animate-in fade-in zoom-in duration-200">
                <div className="flex items-center justify-between px-6 py-4 border-b border-gray-100">
                    <h3 className="text-xl font-bold text-gray-900">Partner Profile</h3>
                </div>
                <div className="p-6 space-y-6">
                    <div>
                        <h4 className="text-2xl font-bold text-gray-900">{selectedPartner.sName}</h4>
                        <div className="flex gap-2">
                            <span className="inline-block mt-2 px-3 py-1 bg-emerald-100 text-emerald-800 text-xs font-semibold rounded-full uppercase tracking-wider">
                                {selectedPartner.sType}
                            </span>
                            <span className="inline-block mt-2 px-3 py-1 bg-slate-100 text-slate-800 text-xs font-semibold rounded-full uppercase tracking-wider">
                                {selectedPartner.wasteNeed}
                            </span>
                        </div>
                    </div>

                    <div className="bg-slate-50 p-4 rounded-xl border border-slate-100">
                        <span className="text-xs text-slate-500 font-medium block mb-1">Description</span>
                        <span className="text-gray-900">City Bio Gas Plant is an SME that works to produce biogas from organic waste. We are located in Bandung, West Java, and have been operating for 5 years. We are committed to providing high-quality biogas to our customers.</span>
                    </div>

                    <div className="space-y-3 pt-2">
                        <div className="flex items-center gap-3 text-slate-600">
                            <MapPin className="w-5 h-5 text-emerald-600" />
                            <span className="text-sm font-medium">{selectedPartner.city || "Not specified"}</span>
                        </div>
                        <div className="flex items-center gap-3 text-slate-600">
                            <Mail className="w-5 h-5 text-emerald-600" />
                            <span className="text-sm font-medium">{selectedPartner.email || "Not specified"}</span>
                        </div>
                    </div>
                </div>
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-end gap-2">
                    <button
                        onClick={() => setSelectedPartner(null)}
                        className="px-5 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg text-sm font-medium hover:bg-gray-50 transition-colors focus:outline-none"
                    >
                        Close
                    </button>
                    <button
                        onClick={() => setSelectedPartner(null)}
                        className="px-5 py-2 bg-emerald-600 text-white rounded-lg text-sm font-medium hover:bg-emerald-700 transition-colors focus:outline-none"
                    >
                        Connect
                    </button>
                </div>
            </div>
        </div>
    )
}