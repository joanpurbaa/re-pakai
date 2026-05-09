"use client";

import { useState } from "react";

// TODO: lift the state up

export default function TextField({
    label,
    id,
    type,
    placeholder,
}: {
    label: string;
    id: string;
    type: React.HTMLInputTypeAttribute;
    placeholder: string;
}) {
    const [value, setValue] = useState<string>("");

    return (
        <div>
            <label
                className="text-sm font-medium text-slate-700 mb-1"
                htmlFor={id}
            >
                {label}
            </label>
            <input
                id={id}
                type={type}
                required
                value={value}
                onChange={(e) => setValue(e.target.value)}
                className="w-full px-4 py-3 rounded-lg border border-slate-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 transition-colors bg-slate-50 focus:bg-white"
                placeholder={placeholder}
            />
        </div>
    );
}
