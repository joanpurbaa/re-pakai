export default function Button({
    label,
    type,
    icon,
    disabled,
    onClick,
    mode = "primary",
}: {
    label: string;
    type: React.ButtonHTMLAttributes<HTMLButtonElement>["type"];
    icon?: React.ReactNode;
    disabled?: boolean;
    onClick?: () => void;
    mode?: "primary" | "ghost";
}) {
    const primaryStyle = "text-white bg-emerald-600 focus:ring-emerald-500 hover:bg-emerald-700 disabled:hover:bg-emerald-600";
    const ghostStyle = "text-emerald-600 border border-emerald-600 bg-white focus:bg-gray-300 hover:bg-gray-100 disabled:hover:bg-white";

    return (
        <button
            type={type}
            disabled={disabled}
            onClick={onClick}
            className={`cursor-pointer disabled:cursor-auto flex justify-center disabled:opacity-80 gap-2 w-full py-3 px-4 font-medium rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-offset-2 mt-4 ${mode == "ghost" ? ghostStyle : primaryStyle}`}
        >
            {icon}
            {label}
        </button>
    );
}
