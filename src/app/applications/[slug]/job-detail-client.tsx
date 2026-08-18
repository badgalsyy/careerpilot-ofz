"use client";

import Link from "next/link";
import { type FormEvent, type MouseEvent, useEffect, useRef, useState, useSyncExternalStore } from "react";
import { Check, ChevronRight, MapPin, Pencil, X } from "lucide-react";
import { JobDetailTabs } from "./job-detail-tabs";
import {
  getServerApplicationsSnapshot,
  getStoredApplicationsSnapshot,
  mergeStoredApplicationOverrides,
  subscribeToStoredApplications,
  updateStoredApplication,
} from "@/data/application-storage";
import {
  type Application,
  type ApplicationStage,
  applicationStages,
  getApplicationWorkspace,
} from "@/data/applications";

type Editor = "stage" | "next-action";

function EditorDialog({
  application,
  editor,
  onClose,
  onSave,
}: {
  application: Application;
  editor: Editor;
  onClose: () => void;
  onSave: (application: Application) => void;
}) {
  const [stage, setStage] = useState(application.stage);
  const [nextAction, setNextAction] = useState(application.nextAction);
  const [error, setError] = useState("");
  const inputRef = useRef<HTMLInputElement>(null);
  const isStageEditor = editor === "stage";

  useEffect(() => {
    if (!isStageEditor) inputRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") onClose();
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [isStageEditor, onClose]);

  function handleBackdropClick(event: MouseEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget) onClose();
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const trimmedAction = nextAction.trim();
    if (!isStageEditor && !trimmedAction) {
      setError("Add a next action before saving.");
      inputRef.current?.focus();
      return;
    }

    try {
      onSave({
        ...application,
        stage: isStageEditor ? stage : application.stage,
        nextAction: isStageEditor ? application.nextAction : trimmedAction,
      });
      onClose();
    } catch {
      setError("CareerPilot could not save this change. Please try again.");
    }
  }

  return (
    <div
      className="career-modal-backdrop-in fixed inset-0 z-50 flex items-center justify-center bg-[#33282C]/24 px-5 py-8 backdrop-blur-[2px]"
      role="presentation"
      onMouseDown={handleBackdropClick}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="application-editor-title"
        className="career-modal-panel-in max-h-full w-full max-w-[440px] overflow-y-auto rounded-[22px] border border-[#EDC7D4] bg-[#FFFDFE] shadow-[0_24px_75px_rgba(85,43,59,0.18)]"
      >
        <header className="flex items-start justify-between border-b border-[#F1D8E0] px-6 py-5">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.18em] text-[#987884] uppercase">{application.company}</p>
            <h2 id="application-editor-title" className="mt-1.5 text-[20px] font-semibold tracking-[-0.025em] text-[#33282C]">
              {isStageEditor ? "Change stage" : "Edit next action"}
            </h2>
          </div>
          <button type="button" onClick={onClose} aria-label="Close editor" className="grid size-8 place-items-center rounded-[10px] text-[#9A7F88] transition-colors hover:bg-[#FFF0F4] hover:text-[#C94875]">
            <X aria-hidden="true" size={16} strokeWidth={1.9} />
          </button>
        </header>

        <form onSubmit={handleSubmit}>
          <div className="px-6 py-5">
            {isStageEditor ? (
              <fieldset>
                <legend className="sr-only">Application stage</legend>
                <div className="grid grid-cols-2 gap-2">
                  {applicationStages.map((option) => {
                    const selected = option === stage;
                    return (
                      <label key={option} className={`flex cursor-pointer items-center gap-2.5 rounded-[11px] border px-3.5 py-3 text-[12px] font-semibold transition-all focus-within:ring-2 focus-within:ring-[#E86A92] focus-within:ring-offset-2 ${selected ? "border-[#E58EAB] bg-[#FFF0F4] text-[#C94875] shadow-[0_4px_12px_rgba(232,106,146,0.07)]" : "border-[#F1D8E0] bg-white text-[#6F5961] hover:border-[#EABECB] hover:bg-[#FFF9FB]"}`}>
                        <input type="radio" name="application-stage" value={option} checked={selected} onChange={() => setStage(option as ApplicationStage)} className="sr-only" />
                        <span className={`grid size-4 place-items-center rounded-full border ${selected ? "border-[#E86A92] bg-[#E86A92] text-white" : "border-[#D9B8C3]"}`}>
                          {selected ? <Check aria-hidden="true" size={10} strokeWidth={2.5} /> : null}
                        </span>
                        {option}
                      </label>
                    );
                  })}
                </div>
              </fieldset>
            ) : (
              <label className="block text-[11px] font-semibold text-[#655059]">
                Next Action
                <input
                  ref={inputRef}
                  value={nextAction}
                  onChange={(event) => { setNextAction(event.target.value); setError(""); }}
                  placeholder="e.g. Follow up Friday"
                  aria-invalid={Boolean(error)}
                  className="mt-2 h-11 w-full rounded-[12px] border border-[#E8CFD7] bg-white px-3.5 text-[12px] text-[#4D3A42] outline-none transition-all placeholder:text-[#AD969E] focus:border-[#E086A5] focus:ring-2 focus:ring-[#FDE3EB]"
                />
              </label>
            )}
            {error ? <p role="alert" className="mt-3 text-[10px] font-medium text-[#B83D67]">{error}</p> : null}
          </div>
          <footer className="flex justify-end gap-2.5 border-t border-[#F1D8E0] bg-[#FFF8FA]/70 px-6 py-4">
            <button type="button" onClick={onClose} className="inline-flex h-9 items-center justify-center rounded-[11px] border border-[#E9C2CF] bg-white px-4 text-[11px] font-semibold text-[#745963] transition-colors hover:border-[#DEA9BA] hover:bg-[#FFF9FB]">Cancel</button>
            <button type="submit" className="inline-flex h-9 items-center justify-center rounded-[11px] bg-[#E86A92] px-4 text-[11px] font-semibold text-white shadow-[0_7px_18px_rgba(232,106,146,0.16)] transition-all hover:bg-[#DC557F]">
              {isStageEditor ? "Update stage" : "Save action"}
            </button>
          </footer>
        </form>
      </section>
    </div>
  );
}

export function JobDetailClient({ slug, initialApplication }: { slug: string; initialApplication: Application | null }) {
  const [editor, setEditor] = useState<Editor | null>(null);
  const storedApplications = useSyncExternalStore(
    subscribeToStoredApplications,
    getStoredApplicationsSnapshot,
    getServerApplicationsSnapshot,
  );
  const hydrated = useSyncExternalStore(
    () => () => undefined,
    () => true,
    () => false,
  );
  const application = initialApplication
    ? mergeStoredApplicationOverrides([initialApplication], storedApplications)[0]
    : storedApplications.find((item) => item.slug === slug) ?? null;

  if (!application) {
    if (!hydrated) {
      return <div className="h-40 animate-pulse rounded-[20px] border border-[#F1D8E0] bg-white/55" aria-label="Loading application" />;
    }

    return (
      <section className="max-w-xl border-y border-[#F1D8E0] py-12" aria-labelledby="missing-application-title">
        <p className="text-[10px] font-semibold tracking-[0.18em] text-[#987884] uppercase">Application not found</p>
        <h1 id="missing-application-title" className="mt-2 text-[25px] font-semibold tracking-[-0.03em] text-[#33282C]">This application is no longer available.</h1>
        <p className="mt-3 text-[13px] leading-6 text-[#806D74]">It may have been removed from this browser&apos;s local CareerPilot data.</p>
        <Link href="/applications" className="mt-5 inline-flex h-10 items-center rounded-[12px] bg-[#E86A92] px-4 text-[12px] font-semibold text-white transition-colors hover:bg-[#DC557F]">Back to Applications</Link>
      </section>
    );
  }

  const workspace = getApplicationWorkspace(application);
  return (
    <section aria-labelledby="job-title" className="min-w-0 pb-8">
      <nav aria-label="Breadcrumb" className="flex items-center gap-1.5 text-[11px] font-semibold text-[#806D74]">
        <Link href="/applications" className="transition-colors hover:text-[#C94875]">Applications</Link>
        <ChevronRight aria-hidden="true" size={12} strokeWidth={1.8} className="text-[#C9A9B4]" />
        <span className="text-[#9A7F88]">{application.company}</span>
      </nav>

      <header className="mt-6 border-b border-[#F1D8E0] pb-7">
        <div className="flex min-w-0 items-start gap-4">
          <span className="grid size-12 shrink-0 place-items-center rounded-[15px] border border-[#EDC8D4] bg-[#FFF0F4] text-[16px] font-semibold text-[#C94875] shadow-[0_7px_20px_rgba(232,106,146,0.09)]">{application.company.charAt(0)}</span>
          <div className="min-w-0">
            <div className="flex flex-wrap items-center gap-2.5">
              <h1 id="job-title" className="text-[25px] leading-tight font-semibold tracking-[-0.035em] text-[#33282C]">{application.company}</h1>
              <span className="rounded-full border border-[#EEC6D3] bg-[#FFF0F4] px-2.5 py-1 text-[10px] font-semibold text-[#C94875]">{application.stage}</span>
              <button type="button" onClick={() => setEditor("stage")} className="text-[10px] font-semibold text-[#A06479] underline decoration-[#E9B6C6] underline-offset-4 transition-colors hover:text-[#C94875]">Change stage</button>
            </div>
            <p className="mt-1.5 text-[16px] leading-tight font-semibold tracking-[-0.02em] text-[#5E4851]">{application.role}</p>
            <div className="mt-3 flex flex-wrap items-center gap-x-3 gap-y-2 text-[12px] font-medium text-[#806D74]">
              <span className="inline-flex items-center gap-1.5"><MapPin aria-hidden="true" size={13} strokeWidth={1.8} className="text-[#C995A7]" />{application.location} · {application.employmentType}</span>
              <span className="size-1 rounded-full bg-[#E5C6D0]" aria-hidden="true" />
              <span className="text-[10px] font-semibold tracking-[0.08em] text-[#987884] uppercase">Next action</span>
              <span className="font-semibold text-[#C94875]">{application.nextAction}</span>
              <button type="button" onClick={() => setEditor("next-action")} className="inline-flex items-center gap-1 text-[10px] font-semibold text-[#A06479] transition-colors hover:text-[#C94875]"><Pencil aria-hidden="true" size={10} strokeWidth={1.9} />Edit</button>
            </div>
          </div>
        </div>

      </header>

      <JobDetailTabs application={application} workspace={workspace} />
      {editor ? <EditorDialog application={application} editor={editor} onClose={() => setEditor(null)} onSave={updateStoredApplication} /> : null}
    </section>
  );
}
