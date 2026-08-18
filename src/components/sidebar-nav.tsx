"use client";

import Link from "next/link";
import { BriefcaseBusiness, LayoutDashboard } from "lucide-react";
import { usePathname } from "next/navigation";

const navigation = [
  { href: "/", label: "Overview", icon: LayoutDashboard },
  { href: "/applications", label: "Applications", icon: BriefcaseBusiness },
] as const;

export function SidebarNav() {
  const pathname = usePathname();

  return (
    <nav aria-label="Primary navigation" className="mt-10 space-y-1.5 lg:mt-12">
      <p className="mb-3 hidden px-3 text-[10px] font-semibold tracking-[0.2em] text-[#B49CA4] uppercase lg:block">
        Workspace
      </p>
      {navigation.map(({ href, label, icon: Icon }) => {
        const isActive = href === "/" ? pathname === href : pathname.startsWith(href);

        return (
          <Link
            key={href}
            href={href}
            aria-current={isActive ? "page" : undefined}
            title={label}
            className={`group flex h-12 items-center justify-center gap-3 rounded-[14px] border px-2 text-[14px] font-medium transition-all duration-200 lg:justify-start lg:px-3.5 ${
              isActive
                ? "border-[#F1D8E0] bg-[#FFF0F4] text-[#C94875] shadow-[0_8px_22px_rgba(232,106,146,0.07)]"
                : "border-transparent text-[#806D74] hover:border-[#F6E5EA] hover:bg-[#FFF8FA] hover:text-[#5D4750]"
            }`}
          >
            <span
              className={`grid size-8 place-items-center rounded-[10px] transition-colors duration-200 ${
                isActive
                  ? "bg-white text-[#E86A92] shadow-[0_3px_10px_rgba(232,106,146,0.1)]"
                  : "bg-[#FFF5F7] text-[#C995A7] group-hover:bg-white group-hover:text-[#E86A92]"
              }`}
            >
              <Icon aria-hidden="true" size={16} strokeWidth={1.9} />
            </span>
            <span className="hidden lg:inline">{label}</span>
            {isActive ? (
              <span className="hidden size-1.5 rounded-full bg-[#E86A92] lg:ml-auto lg:block" />
            ) : null}
          </Link>
        );
      })}
    </nav>
  );
}
