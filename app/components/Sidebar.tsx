"use client";

import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import { LayoutDashboard, BookOpen, Users, User, LogOut, Newspaper } from "lucide-react";
import { clsx, type ClassValue } from "clsx";
import { twMerge } from "tailwind-merge";

function cn(...inputs: ClassValue[]) {
  return twMerge(clsx(inputs));
}

const navItems = [
  { name: "Dashboard", href: "/", icon: LayoutDashboard },
  { name: "Daily Inputs", href: "/daily-inputs", icon: Newspaper },
  { name: "Logbook", href: "/logbook", icon: BookOpen },
  { name: "Partners", href: "/partners", icon: Users },
];

export function Sidebar() {
  const pathname = usePathname();
  const router = useRouter();

  const handleLogout = () => {
    document.cookie = "re-pakai-auth=; path=/; expires=Thu, 01 Jan 1970 00:00:00 GMT";
    router.push("/login");
    router.refresh();
  };

  return (
    <div className="flex h-full w-64 flex-col bg-white text-green-50">
      <div className="flex h-16 items-center px-6">
        <h1 className="text-2xl font-bold tracking-tight text-black">Re-Pakai</h1>
      </div>
      <nav className="flex-1 space-y-1 px-4 py-4">
        {navItems.map((item) => {
          const isActive = pathname === item.href;
          const Icon = item.icon;
          return (
            <Link
              key={item.name}
              href={item.href}
              className={cn(
                "group flex items-center rounded-md px-2 py-2 text-sm font-medium transition-colors text-black",
                isActive
                  ? "bg-green-200"
                  : "hover:bg-green-100/50"
              )}
            >
              <Icon
                className={cn(
                  "mr-3 h-5 w-5 flex-shrink-0",
                  isActive ? "text-green-900" : "text-green-900"
                )}
                aria-hidden="true"
              />
              {item.name}
            </Link>
          );
        })}
      </nav>
      <div className="p-4 space-y-2">
        <button className="flex w-full items-center rounded-md px-2 py-2 text-sm font-medium text-black hover:bg-green-200 transition-colors cursor-pointer">
          <User className="mr-3 h-5 w-5 flex-shrink-0 text-green-900 group-hover:text-white" aria-hidden="true" />
          View Profile
        </button>
        <button 
          onClick={handleLogout}
          className="flex w-full items-center rounded-md px-2 py-2 text-sm font-medium text-black hover:bg-green-200 transition-colors cursor-pointer"
        >
          <LogOut className="mr-3 h-5 w-5 flex-shrink-0 text-green-900 group-hover:text-white" aria-hidden="true" />
          Log Out
        </button>
      </div>
    </div>
  );
}
