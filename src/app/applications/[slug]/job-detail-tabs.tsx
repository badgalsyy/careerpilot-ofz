"use client";

import { type KeyboardEvent, useState } from "react";
import {
  ArrowRight,
  CalendarClock,
  Check,
  Sparkles,
} from "lucide-react";
import { ResumeTab } from "./resume-tab";
import { InterviewTab } from "./interview-tab";
import type {
  ApplicationStage,
  ApplicationWorkspace,
  Application,
} from "@/data/applications";

const tabs = ["Overview", "Resume", "Interview"] as const;
const stages: readonly ApplicationStage[] = [
  "Saved",
  "Applied",
  "HR",
  "Round 1",
  "Round 2",
  "Final",
  "Offer",
  "Rejected",
];

type Tab = (typeof tabs)[number];

const primaryButton =
  "inline-flex h-10 items-center justify-center gap-2 rounded-[12px] bg-[#E86A92] px-4 text-[12px] font-semibold text-white shadow-[0_8px_20px_rgba(232,106,146,0.16)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#DC557F] hover:shadow-[0_11px_24px_rgba(220,85,127,0.2)]";
const eyebrow =
  "text-[10px] font-semibold tracking-[0.18em] text-[#987884] uppercase";
const sectionTitle =
  "mt-1.5 text-[19px] font-semibold tracking-[-0.025em] text-[#43343A]";

function NextAction({ application, workspace, onOpenTab }: Props & { onOpenTab: (tab: Tab) => void }) {
  const interviewStage = ["HR", "Round 1", "Round 2", "Final"].includes(
    application.stage,
  );

  return (
    <section
      aria-labelledby="next-action-title"
      className="rounded-[20px] border border-[#EDC7D4] bg-[#FFF0F4] px-6 py-6 shadow-[0_14px_38px_rgba(122,70,88,0.055)] sm:px-7"
    >
      <div className="flex items-start gap-4">
        <span className="grid size-10 shrink-0 place-items-center rounded-[12px] border border-[#F1D8E0] bg-white text-[#D95783] shadow-[0_4px_12px_rgba(232,106,146,0.07)]">
          <CalendarClock aria-hidden="true" size={18} strokeWidth={1.8} />
        </span>
        <div className="min-w-0 flex-1">
          <p className="text-[10px] font-semibold tracking-[0.18em] text-[#956276] uppercase">
            Next action
          </p>
          <div className="mt-2 flex flex-wrap items-baseline gap-x-3 gap-y-1">
            <h2 id="next-action-title" className="text-[20px] font-semibold tracking-[-0.025em] text-[#433139]">
              {application.nextAction}
            </h2>
            {workspace.actionTime ? (
              <span className="text-[12px] font-semibold text-[#C94875]">
                {workspace.actionTime}
              </span>
            ) : null}
          </div>
          <p className="mt-2 max-w-[620px] text-[12px] leading-5 text-[#745D66]">
            {workspace.actionDescription}
          </p>
          <button type="button" className={`mt-5 ${primaryButton}`} onClick={() => onOpenTab(interviewStage ? "Interview" : "Resume")}>
            <ArrowRight aria-hidden="true" size={14} strokeWidth={1.9} />
            {interviewStage ? "Open interview workspace" : "Review resume record"}
          </button>
        </div>
      </div>
    </section>
  );
}

function ApplicationJourney({ application, workspace }: Props) {
  const currentIndex = stages.indexOf(application.stage);

  return (
    <section aria-labelledby="journey-title">
      <p className={eyebrow}>Application journey</p>
      <h2 id="journey-title" className={sectionTitle}>Progress through this opportunity</h2>
      <div className="mt-5 overflow-x-auto pb-1">
        <ol className="grid min-w-[820px] grid-cols-8">
          {stages.map((stage, index) => {
            const current = stage === application.stage;
            const complete = index < currentIndex;
            return (
              <li key={stage} className="relative pr-3">
                {index < stages.length - 1 ? (
                  <span
                    className={`absolute top-[6px] left-3 h-px w-[calc(100%-12px)] ${index < currentIndex ? "bg-[#E5A4B9]" : "bg-[#EBCFD8]"}`}
                    aria-hidden="true"
                  />
                ) : null}
                <span
                  className={`relative z-10 block size-3 rounded-full border-2 ${
                    current
                      ? "border-[#E86A92] bg-[#E86A92] shadow-[0_0_0_4px_#FDE3EB]"
                      : complete
                        ? "border-[#E7AFC1] bg-white"
                        : "border-[#DDBFC9] bg-[#FFF8FA]"
                  }`}
                />
                <p className={`mt-3 text-[11px] font-semibold ${current ? "text-[#C94875]" : "text-[#645058]"}`}>
                  {stage}
                </p>
                <p className={`mt-1 min-h-4 text-[10px] ${current ? "font-semibold text-[#C94875]" : "text-[#9A838B]"}`}>
                  {workspace.journeyDates[stage] ?? (complete ? "Completed" : "")}
                </p>
              </li>
            );
          })}
        </ol>
      </div>
    </section>
  );
}

function RoleFit({ workspace }: { workspace: ApplicationWorkspace }) {
  return (
    <section aria-labelledby="role-fit-title">
      <div className="flex items-end justify-between gap-5">
        <div>
          <p className={eyebrow}>Role fit</p>
          <h2 id="role-fit-title" className={sectionTitle}>Where OFZ stands out</h2>
        </div>
        <p className="text-[28px] leading-none font-semibold tracking-[-0.04em] text-[#C94875]">
          {workspace.fitScore}<span className="text-[14px] text-[#A77F8D]">%</span>
        </p>
      </div>
      <div className="mt-4 grid gap-6 border-y border-[#F1D8E0] bg-white/40 py-5 lg:grid-cols-2 lg:gap-9">
        <div>
          <p className="flex items-center gap-1.5 text-[11px] font-semibold text-[#655059]">
            <Check aria-hidden="true" size={13} strokeWidth={2} className="text-[#D95783]" />
            Strong areas
          </p>
          <div className="mt-3 flex flex-wrap gap-2">
            {workspace.strongAreas.map((item) => (
              <span key={item} className="rounded-[8px] border border-[#F0D5DE] bg-[#FFF8FA] px-2.5 py-1.5 text-[10px] font-medium text-[#725D65]">{item}</span>
            ))}
          </div>
        </div>
        <div>
          <p className="text-[11px] font-semibold text-[#655059]">Areas to strengthen</p>
          <div className="mt-3 flex flex-wrap gap-2">
            {workspace.areasToStrengthen.map((item) => (
              <span key={item} className="rounded-[8px] border border-[#E8CCD5] bg-white px-2.5 py-1.5 text-[10px] font-medium text-[#8A6975]">{item}</span>
            ))}
          </div>
        </div>
      </div>
      <p className="mt-2.5 text-[10px] text-[#9B838C]">Based on your profile and this job description.</p>
    </section>
  );
}

function RoleAndNotes({ application, workspace }: Props) {
  return (
    <div className="grid gap-9 border-t border-[#F1D8E0] pt-9 lg:grid-cols-[1.08fr_0.92fr]">
      <section aria-labelledby="description-title">
        <p className={eyebrow}>About the role</p>
        <h2 id="description-title" className={sectionTitle}>What {application.company} is looking for</h2>
        <p className="mt-3 text-[12px] leading-5 text-[#745F67]">{workspace.roleDescription}</p>
        <h3 className="mt-5 text-[11px] font-semibold text-[#5E4851]">Key requirements</h3>
        <ul className="mt-2.5 space-y-2 text-[11px] text-[#765F68]">
          {workspace.requirements.map((item) => (
            <li key={item} className="flex items-center gap-2">
              <span className="size-1 rounded-full bg-[#E59AB3]" />{item}
            </li>
          ))}
        </ul>
      </section>

      <section aria-labelledby="notes-title" className="rounded-[17px] border border-[#F1D8E0] bg-white px-5 py-5 shadow-[0_8px_24px_rgba(105,63,78,0.03)]">
        <p className={eyebrow}>Personal notes</p>
        <h2 id="notes-title" className={sectionTitle}>OFZ&apos;s notes</h2>
        {workspace.notes.length ? (
          <div className="mt-3 divide-y divide-[#F3E2E8] text-[11px] leading-5 text-[#705A63]">
            {workspace.notes.map((note) => <p key={note} className="py-3 first:pt-0">“{note}”</p>)}
          </div>
        ) : (
          <p className="mt-3 text-[11px] leading-5 text-[#917B83]">No notes yet. Capture context you will want before the next conversation.</p>
        )}
      </section>
    </div>
  );
}

function Insight({ workspace }: { workspace: ApplicationWorkspace }) {
  return (
    <section aria-label="Application focus" className="rounded-[17px] border border-[#EDCDD8] bg-[#FFF0F4] px-5 py-5">
      <div className="flex items-center gap-2 text-[#C94875]">
        <Sparkles aria-hidden="true" size={15} strokeWidth={1.8} />
        <p className="text-[9px] font-semibold tracking-[0.16em] uppercase">Application focus</p>
      </div>
      <p className="mt-3 text-[12px] leading-5 font-medium text-[#654C56]">“{workspace.insight}”</p>
    </section>
  );
}

type Props = {
  application: Application;
  workspace: ApplicationWorkspace;
};

function OverviewContent(props: Props & { onOpenTab: (tab: Tab) => void }) {
  return (
    <div className="mt-8 grid items-start gap-8 xl:grid-cols-[minmax(0,1fr)_245px] xl:gap-10">
      <div className="min-w-0 space-y-10">
        <NextAction {...props} />
        <ApplicationJourney {...props} />
        <RoleFit workspace={props.workspace} />
        <RoleAndNotes {...props} />
      </div>
      <aside className="xl:sticky xl:top-8"><Insight workspace={props.workspace} /></aside>
    </div>
  );
}

export function JobDetailTabs(props: Props) {
  const [activeTab, setActiveTab] = useState<Tab>("Overview");

  function handleKeyDown(event: KeyboardEvent<HTMLButtonElement>, index: number) {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    const direction = event.key === "ArrowRight" ? 1 : -1;
    const nextIndex = (index + direction + tabs.length) % tabs.length;
    const nextTab = tabs[nextIndex];
    setActiveTab(nextTab);
    document.getElementById(`application-tab-${nextTab.toLowerCase()}`)?.focus();
  }

  return (
    <div>
      <div className="border-b border-[#F1D8E0]">
        <nav aria-label="Application workspace" className="flex gap-7" role="tablist">
          {tabs.map((tab, index) => {
            const selected = activeTab === tab;
            const tabId = `application-tab-${tab.toLowerCase()}`;
            return (
              <button
                key={tab}
                id={tabId}
                type="button"
                role="tab"
                tabIndex={selected ? 0 : -1}
                aria-selected={selected}
                aria-controls={`application-panel-${tab.toLowerCase()}`}
                onClick={() => setActiveTab(tab)}
                onKeyDown={(event) => handleKeyDown(event, index)}
                className={`relative -mb-px h-14 text-[12px] font-semibold transition-colors ${selected ? "text-[#C94875]" : "text-[#806D74] hover:text-[#55434A]"}`}
              >
                {tab}
                <span className={`absolute inset-x-0 bottom-0 h-0.5 rounded-full transition-opacity ${selected ? "bg-[#E86A92] opacity-100" : "opacity-0"}`} />
              </button>
            );
          })}
        </nav>
      </div>
      <div id={`application-panel-${activeTab.toLowerCase()}`} role="tabpanel" aria-labelledby={`application-tab-${activeTab.toLowerCase()}`}>
        {activeTab === "Overview" ? <OverviewContent {...props} onOpenTab={setActiveTab} /> : null}
        {activeTab === "Resume" ? <ResumeTab application={props.application} /> : null}
        {activeTab === "Interview" ? <InterviewTab application={props.application} /> : null}
      </div>
    </div>
  );
}
