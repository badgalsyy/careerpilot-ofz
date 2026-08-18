import Link from "next/link";
import {
  BadgeCheck,
  BriefcaseBusiness,
  Building2,
  CalendarClock,
  Clock,
  Heart,
  Sparkles,
  Target,
  TrendingUp,
  UsersRound,
} from "lucide-react";
import { demoApplications, pipelineStages } from "@/data/applications";

const interviewStages = ["HR", "Round 1", "Round 2", "Final"];
const interviewCount = demoApplications.filter(({ stage }) => interviewStages.includes(stage)).length;
const offerCount = demoApplications.filter(({ stage }) => stage === "Offer").length;
const metrics = [
  { value: demoApplications.length.toString(), label: "Applications", icon: BriefcaseBusiness },
  { value: interviewCount.toString(), label: "Interviews", icon: UsersRound },
  { value: offerCount.toString(), label: offerCount === 1 ? "Offer" : "Offers", icon: BadgeCheck },
  { value: `${Math.round((interviewCount / demoApplications.length) * 100)}%`, label: "Interview rate", icon: TrendingUp },
] as const;

const pipeline = pipelineStages.filter(({ name }) => name !== "Rejected").map(({ name, indicator }) => ({
  label: name,
  value: demoApplications.filter(({ stage }) => stage === name).length.toString(),
  dot: indicator,
}));

const recentApplications = [
  {
    company: "OpenAI",
    role: "Product Manager, AI",
    status: "Round 1",
    mark: "O",
    slug: "openai-product-manager-ai",
    statusClass: "border-[#F1D8E0] bg-[#FFF0F4] text-[#C94875]",
  },
  {
    company: "ByteDance",
    role: "AI Product Manager",
    status: "Round 2",
    mark: "B",
    slug: "bytedance-ai-product-manager",
    statusClass: "border-[#EFC4D2] bg-[#FDE3EB] text-[#B83D67]",
  },
  {
    company: "Ant Group",
    role: "AI Strategy",
    status: "Applied",
    mark: "A",
    slug: "ant-group-ai-strategy",
    statusClass: "border-[#F1D8E0] bg-[#FFF8FA] text-[#806D74]",
  },
] as const;

export default function OverviewPage() {
  return (
    <section aria-labelledby="overview-title" className="pb-8">
      <header className="max-w-3xl">
        <div className="mb-3 flex items-center gap-2.5">
          <Heart
            aria-hidden="true"
            size={14}
            strokeWidth={1.8}
            className="text-[#E86A92]"
          />
          <span className="text-[10px] font-semibold tracking-[0.2em] text-[#987884] uppercase">
            Overview
          </span>
        </div>
        <h1
          id="overview-title"
          className="text-[34px] leading-[1.2] font-semibold tracking-[-0.035em] text-[#33282C]"
        >
          Good afternoon, <span className="text-[#D95783]">OFZ</span>
        </h1>
        <p className="mt-2 text-[16px] leading-7 tracking-[-0.01em] text-[#806D74]">
          Let&apos;s make your next opportunity count.
        </p>
      </header>

      <section
        aria-label="Application metrics"
        className="mt-8 overflow-hidden rounded-[18px] border border-[#F1D8E0] bg-white shadow-[0_10px_34px_rgba(100,60,74,0.035)]"
      >
        <div className="grid grid-cols-2 lg:grid-cols-4">
          {metrics.map(({ value, label, icon: Icon }, index) => (
            <div
              key={label}
              className={`flex min-h-24 items-center gap-3.5 px-5 py-4 lg:min-h-[104px] lg:px-6 ${
                index > 0 ? "lg:border-l lg:border-[#F5E5EA]" : ""
              } ${index > 1 ? "border-t border-[#F5E5EA] lg:border-t-0" : ""} ${
                index % 2 === 1 ? "border-l border-[#F5E5EA]" : ""
              }`}
            >
              <span className="grid size-9 shrink-0 place-items-center rounded-[11px] bg-[#FFF0F4] text-[#D95783]">
                <Icon aria-hidden="true" size={17} strokeWidth={1.7} />
              </span>
              <div>
                <p className="text-[25px] leading-none font-semibold tracking-[-0.035em] text-[#3E3035]">
                  {value}
                </p>
                <p className="mt-1.5 text-[11px] font-medium tracking-[0.025em] text-[#8E7981]">
                  {label}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section
        aria-labelledby="next-interview-title"
        className="relative mt-7 overflow-hidden rounded-[24px] border border-[#EDC9D5] bg-[#FFF0F4] shadow-[0_20px_55px_rgba(135,70,93,0.075)]"
      >
        <Sparkles
          aria-hidden="true"
          size={20}
          strokeWidth={1.45}
          className="absolute top-7 right-8 text-[#E8A6BC]"
        />

        <div className="px-7 py-5 sm:px-8 sm:py-5">
          <div className="flex items-center gap-2.5">
            <span className="grid size-8 place-items-center rounded-[10px] border border-[#F1D8E0] bg-white text-[#D95783]">
              <CalendarClock aria-hidden="true" size={16} strokeWidth={1.8} />
            </span>
            <p className="text-[10px] font-semibold tracking-[0.18em] text-[#956276] uppercase">
              Next interview
            </p>
          </div>

          <div className="mt-4 grid gap-5 xl:grid-cols-[minmax(0,1fr)_270px] xl:items-center xl:gap-8">
            <div>
              <div className="flex flex-wrap items-center gap-2.5">
                <p className="flex items-center gap-2 text-[13px] font-semibold text-[#72535E]">
                  <Building2
                    aria-hidden="true"
                    size={15}
                    strokeWidth={1.8}
                    className="text-[#D95783]"
                  />
                  ByteDance
                </p>
                <span className="rounded-full border border-[#EABCCB] bg-white px-2.5 py-1 text-[10px] font-semibold tracking-[0.05em] text-[#C94875]">
                  Round 2
                </span>
              </div>

              <h2
                id="next-interview-title"
                className="mt-2.5 text-[27px] leading-tight font-semibold tracking-[-0.03em] text-[#3D2D33]"
              >
                AI Product Manager
              </h2>

              <p className="mt-2.5 flex items-center gap-2 text-[13px] font-medium text-[#755F67]">
                <Clock
                  aria-hidden="true"
                  size={15}
                  strokeWidth={1.8}
                  className="text-[#D95783]"
                />
                Tomorrow · 14:00
              </p>

              <Link
                href="/applications/bytedance-ai-product-manager"
                className="mt-4 inline-flex h-10 items-center gap-2 rounded-[12px] bg-[#E86A92] px-4.5 text-[12px] font-semibold text-white shadow-[0_8px_20px_rgba(232,106,146,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#DC557F] hover:shadow-[0_11px_24px_rgba(220,85,127,0.21)]"
              >
                <CalendarClock aria-hidden="true" size={15} strokeWidth={1.9} />
                Open application
              </Link>
            </div>

            <div className="border-t border-[#E9C4D1] pt-5 xl:border-t-0 xl:border-l xl:py-1 xl:pl-8">
              <div className="flex items-end justify-between gap-4">
                <div>
                  <p className="text-[10px] font-semibold tracking-[0.1em] text-[#886A75] uppercase">
                    Interview readiness
                  </p>
                  <p className="mt-1.5 text-[27px] leading-none font-semibold tracking-[-0.035em] text-[#3E3035]">
                    78<span className="ml-0.5 text-[15px] text-[#A1848E]">%</span>
                  </p>
                </div>
                <Target
                  aria-hidden="true"
                  size={22}
                  strokeWidth={1.6}
                  className="mb-0.5 text-[#E86A92]"
                />
              </div>
              <div className="mt-3 h-1.5 overflow-hidden rounded-full bg-[#F8D7E2]">
                <div className="h-full w-[78%] rounded-full bg-[#E86A92]" />
              </div>
              <p className="mt-2.5 text-[11px] leading-5 text-[#755F68]">
                Your preparation is on track for tomorrow.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section aria-labelledby="pipeline-title" className="mt-9">
        <div className="flex items-center justify-between">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.18em] text-[#987884] uppercase">
              Job search
            </p>
            <h2
              id="pipeline-title"
              className="mt-1.5 text-[18px] font-semibold tracking-[-0.02em] text-[#43343A]"
            >
              Application Pipeline
            </h2>
          </div>
          <BriefcaseBusiness
            aria-hidden="true"
            size={18}
            strokeWidth={1.7}
            className="text-[#D991A9]"
          />
        </div>

        <div className="mt-4 grid grid-cols-2 border-y border-[#F1D8E0] bg-white/55 py-4 sm:grid-cols-4 lg:grid-cols-7">
          {pipeline.map(({ label, value, dot }, index) => (
            <div
              key={label}
              className={`flex items-center gap-3 px-4 py-2 lg:justify-center lg:px-3 ${
                index > 0 ? "lg:border-l lg:border-[#F1E3E8]" : ""
              }`}
            >
              <span className={`size-2 shrink-0 rounded-full ${dot}`} />
              <div>
                <p className="text-[10px] font-medium text-[#917B83]">{label}</p>
                <p className="mt-0.5 text-[18px] leading-none font-semibold tracking-[-0.025em] text-[#44343A]">
                  {value}
                </p>
              </div>
            </div>
          ))}
        </div>
      </section>

      <div className="mt-9 grid items-stretch gap-8 xl:grid-cols-[0.82fr_1.18fr] xl:gap-10">
        <section
          aria-labelledby="focus-title"
          className="flex h-full flex-col rounded-[20px] border border-[#EDCDD8] bg-[#FFF0F4] px-6 py-6"
        >
          <div className="flex items-center gap-2.5">
            <span className="grid size-8 place-items-center rounded-[10px] bg-white text-[#E86A92] shadow-[0_4px_12px_rgba(232,106,146,0.07)]">
              <Sparkles aria-hidden="true" size={15} strokeWidth={1.8} />
            </span>
            <h2
              id="focus-title"
              className="text-[15px] font-semibold tracking-[-0.015em] text-[#4D3840]"
            >
              This week&apos;s focus
            </h2>
          </div>

          <p className="mt-4 text-[14px] leading-6 font-medium tracking-[-0.01em] text-[#553D46]">
            Your interview conversion improved{" "}
            <span className="font-semibold text-[#C94875]">18%</span> this month.
          </p>
          <p className="mt-1.5 text-[12px] leading-5 text-[#765E68]">
            Your biggest opportunity is{" "}
            <span className="font-semibold text-[#C94875]">Metrics &amp; Growth</span>.
          </p>

          <p className="mt-auto pt-5 text-[11px] leading-5 text-[#806D74]">Use the next interview debrief to capture one concrete, metrics-led example.</p>
        </section>

        <section aria-labelledby="recent-applications-title" className="flex h-full flex-col">
          <div className="flex items-end justify-between gap-4">
            <div>
              <p className="text-[10px] font-semibold tracking-[0.18em] text-[#987884] uppercase">
                Latest activity
              </p>
              <h2
                id="recent-applications-title"
                className="mt-1.5 text-[18px] font-semibold tracking-[-0.02em] text-[#43343A]"
              >
                Recent Applications
              </h2>
            </div>
          </div>

          <div className="mt-3 flex-1 divide-y divide-[#F1E3E8] border-y border-[#F1D8E0]">
            {recentApplications.map(({ company, role, status, mark, slug, statusClass }) => (
              <Link key={`${company}-${role}`} href={`/applications/${slug}`} className="group flex items-center gap-3 py-3.5 transition-colors focus-visible:rounded-[10px]">
                <span className="grid size-9 shrink-0 place-items-center rounded-[11px] border border-[#F1D8E0] bg-white text-[12px] font-semibold text-[#C94875]">
                  {mark}
                </span>
                <div className="min-w-0 flex-1">
                  <p className="truncate text-[13px] font-semibold text-[#4A383F] transition-colors group-hover:text-[#C94875]">
                    {company}
                  </p>
                  <p className="mt-0.5 truncate text-[11px] text-[#755F68]">{role}</p>
                </div>
                <span
                  className={`shrink-0 rounded-full border px-2.5 py-1 text-[10px] font-semibold ${statusClass}`}
                >
                  {status}
                </span>
              </Link>
            ))}
          </div>
        </section>
      </div>
    </section>
  );
}
