import type { ReactNode } from "react";
import { Heart, Sparkles } from "lucide-react";
import { SidebarNav } from "@/components/sidebar-nav";

export function AppShell({ children }: Readonly<{ children: ReactNode }>) {
  return (
    <div className="min-h-screen bg-[#FFF8FA] text-[#33282C]">
      <aside className="fixed inset-y-0 left-0 z-20 flex w-[88px] flex-col border-r border-[#F1D8E0] bg-white px-3 py-5 shadow-[12px_0_40px_rgba(105,63,78,0.025)] lg:w-[272px] lg:px-5 lg:py-6">
        <div className="flex items-center justify-center gap-3 px-1.5 lg:justify-start">
          <div className="relative grid size-11 shrink-0 place-items-center rounded-[15px] border border-[#F1D8E0] bg-[#FFF0F4] shadow-[0_7px_20px_rgba(232,106,146,0.12)]">
            <Heart
              aria-hidden="true"
              size={20}
              strokeWidth={1.8}
              className="text-[#E86A92]"
            />
            <Sparkles
              aria-hidden="true"
              size={10}
              strokeWidth={2}
              className="absolute -right-0.5 -top-0.5 text-[#DC557F]"
            />
          </div>
          <div className="hidden lg:block">
            <p className="text-[18px] font-semibold tracking-[-0.025em] text-[#33282C]">
              Career<span className="text-[#E86A92]">Pilot</span>
            </p>
            <p className="mt-0.5 text-[10px] font-medium tracking-[0.16em] text-[#A98C96] uppercase">
              by OFZ
            </p>
          </div>
        </div>

        <SidebarNav />

        <div className="mt-auto space-y-3">
          <div className="h-px bg-[#F5E7EC]" />

          <div className="flex items-center justify-center gap-3 rounded-[16px] border border-transparent px-2 py-2.5 lg:justify-start">
            <div className="grid size-10 shrink-0 place-items-center rounded-full border border-[#F1D8E0] bg-[#FDE3EB] text-[12px] font-semibold tracking-[0.08em] text-[#C94875] shadow-[0_4px_12px_rgba(232,106,146,0.09)]">
              OFZ
            </div>
            <div className="hidden min-w-0 lg:block">
              <p className="truncate text-[13px] font-semibold text-[#4A383F]">OFZ</p>
              <p className="mt-0.5 text-[10px] font-medium tracking-[0.13em] text-[#A98C96] uppercase">
                Creator
              </p>
            </div>
          </div>
        </div>
      </aside>

      <main className="min-h-screen pl-[88px] lg:pl-[272px]">
        <div className="mx-auto w-full max-w-[1280px] px-6 py-10 md:px-8 lg:px-10 lg:py-12 xl:px-16 xl:py-14 2xl:px-20 2xl:py-16">
          {children}
        </div>
      </main>
    </div>
  );
}
