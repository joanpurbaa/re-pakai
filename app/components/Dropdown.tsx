import { useState } from "react";

export default function Dropdown({
    label,
    data,
    placeholder,
}: {
    label: string;
    data: string[];
    placeholder: string;
}) {
    const [selected, setSelected] = useState<string>("");
    
    return (
        <div>
            <label className="block text-sm font-medium text-slate-700 mb-1">
                {label}
            </label>
            <select
                required
                value={selected}
                onChange={(e) => setSelected(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-colors bg-white"
            >
                <option value="" disabled>
                    {placeholder}
                </option>
                {data.map((value, index) => (
                    <option key={index} value={index}>{value}</option>
                ))}
            </select>
        </div>
    );
}
