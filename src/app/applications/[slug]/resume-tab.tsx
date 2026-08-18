"use client";

import { type FormEvent, useState } from "react";
import {
  Check,
  Eye,
  FileText,
  History,
  MessageSquarePlus,
  Paperclip,
  Plus,
  RefreshCw,
} from "lucide-react";
import { updateStoredApplication } from "@/data/application-storage";
import type { Application, ApplicationResume } from "@/data/applications";

const secondaryButton =
  "inline-flex h-10 items-center justify-center gap-2 rounded-[12px] border border-[#E9C2CF] bg-white px-4 text-[12px] font-semibold text-[#745963] transition-colors hover:border-[#DEA9BA] hover:bg-[#FFF9FB] hover:text-[#C94875]";
const primaryButton =
  "inline-flex h-10 items-center justify-center gap-2 rounded-[12px] bg-[#E86A92] px-4 text-[12px] font-semibold text-white shadow-[0_8px_20px_rgba(232,106,146,0.16)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#DC557F]";
const eyebrow = "text-[10px] font-semibold tracking-[0.18em] text-[#987884] uppercase";
const sectionTitle = "mt-1.5 text-[19px] font-semibold tracking-[-0.025em] text-[#43343A]";

function EmptyResume({ application }: { application: Application }) {
  return (
    <section className="mt-9 max-w-[720px] border-y border-[#F1D8E0] py-12" aria-labelledby="empty-resume-title">
      <div className="flex items-start gap-4 sm:gap-5">
        <span className="grid size-12 shrink-0 place-items-center rounded-[15px] border border-[#F0CFDA] bg-[#FFF0F4] text-[#D95783]">
          <Paperclip aria-hidden="true" size={19} strokeWidth={1.8} />
        </span>
        <div>
          <p className={eyebrow}>Resume record</p>
          <h2 id="empty-resume-title" className="mt-2 text-[22px] font-semibold tracking-[-0.03em] text-[#43343A]">
            No resume attached yet.
          </h2>
          <p className="mt-2 max-w-[560px] text-[13px] leading-6 text-[#806D74]">
            Keep the resume used for this application here so you can always trace what was submitted to {application.company}.
          </p>
          <button type="button" disabled aria-describedby="resume-demo-note" className={`mt-5 pointer-events-none opacity-55 ${secondaryButton}`}>
            <Paperclip aria-hidden="true" size={14} strokeWidth={1.9} />Attach resume
          </button>
          <p id="resume-demo-note" className="mt-3 text-[10px] leading-4 text-[#917B83]">File attachments are not included in this public demo.</p>
        </div>
      </div>
    </section>
  );
}

function CurrentResume({ application, resume }: { application: Application; resume: ApplicationResume }) {
  const metadata = [
    ["Version", resume.version],
    ["Focus", resume.focus],
    ["Used for", `${application.company} · ${application.role}`],
    ["Added", resume.added],
  ] as const;

  return (
    <section aria-labelledby="current-resume-title">
      <p className={eyebrow}>Current resume</p>
      <h2 id="current-resume-title" className={sectionTitle}>Resume used for this application</h2>
      <div className="mt-5 rounded-[20px] border border-[#EDC7D4] bg-[#FFF0F4] px-5 py-5 shadow-[0_14px_38px_rgba(122,70,88,0.045)] sm:px-6 sm:py-6">
        <div className="flex flex-col gap-6 2xl:flex-row 2xl:items-start 2xl:justify-between">
          <div className="flex min-w-0 items-start gap-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-[13px] border border-[#F0D1DB] bg-white text-[#D95783] shadow-[0_4px_12px_rgba(232,106,146,0.07)]">
              <FileText aria-hidden="true" size={19} strokeWidth={1.8} />
            </span>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-2.5">
                <h3 className="break-words text-[16px] font-semibold tracking-[-0.02em] text-[#433139]">{resume.fileName}</h3>
                <span className="inline-flex items-center gap-1 rounded-full border border-[#E9B7C7] bg-white px-2.5 py-1 text-[9px] font-semibold text-[#C94875]">
                  <Check aria-hidden="true" size={10} strokeWidth={2.2} />Current
                </span>
              </div>
              <dl className="mt-5 grid gap-x-8 gap-y-4 sm:grid-cols-2 2xl:grid-cols-4">
                {metadata.map(([label, value]) => (
                  <div key={label}>
                    <dt className="text-[9px] font-semibold tracking-[0.13em] text-[#A07F8B] uppercase">{label}</dt>
                    <dd className="mt-1 text-[11px] leading-5 font-semibold text-[#604B53]">{value}</dd>
                  </div>
                ))}
              </dl>
            </div>
          </div>
          <div className="flex shrink-0 flex-wrap gap-2.5 2xl:justify-end">
            <button type="button" disabled aria-describedby="current-resume-demo-note" className={`${secondaryButton} pointer-events-none opacity-55`}>
              <Eye aria-hidden="true" size={14} strokeWidth={1.8} />View resume
            </button>
            <button type="button" disabled aria-describedby="current-resume-demo-note" className={`${secondaryButton} pointer-events-none opacity-55`}>
              <RefreshCw aria-hidden="true" size={14} strokeWidth={1.9} />Replace version
            </button>
          </div>
        </div>
        <p id="current-resume-demo-note" className="mt-4 text-[10px] leading-4 text-[#917B83]">Resume files are represented as portfolio demo records; file viewing and replacement are unavailable.</p>
      </div>
    </section>
  );
}

function VersionReason({ resume }: { resume: ApplicationResume }) {
  return (
    <section aria-labelledby="version-reason-title">
      <p className={eyebrow}>Version context</p>
      <h2 id="version-reason-title" className={sectionTitle}>Why this version?</h2>
      <div className="mt-5 grid gap-6 border-y border-[#F1D8E0] py-5 sm:grid-cols-2 sm:gap-10">
        <div>
          <h3 className="text-[11px] font-semibold text-[#5F4A52]">Strong emphasis on</h3>
          <ul className="mt-3 space-y-2.5">
            {resume.strongEmphasis.map((item) => (
              <li key={item} className="flex items-center gap-2 text-[11px] text-[#725B64]">
                <Check aria-hidden="true" size={13} strokeWidth={2} className="text-[#D95783]" />{item}
              </li>
            ))}
          </ul>
        </div>
        <div>
          <h3 className="text-[11px] font-semibold text-[#5F4A52]">Reduced emphasis on</h3>
          <ul className="mt-3 space-y-2.5">
            {resume.reducedEmphasis.map((item) => (
              <li key={item} className="flex items-center gap-2 text-[11px] text-[#806D74]">
                <span className="h-px w-3 bg-[#D6A5B5]" aria-hidden="true" />{item}
              </li>
            ))}
          </ul>
        </div>
      </div>
      <p className="mt-4 border-l-2 border-[#E9A6BC] pl-3 text-[11px] leading-5 font-medium text-[#725761]">“{resume.personalNote}”</p>
    </section>
  );
}

function ResumeNotes({ application, resume }: { application: Application; resume: ApplicationResume }) {
  const [adding, setAdding] = useState(false);
  const [draft, setDraft] = useState("");
  const [error, setError] = useState("");
  const notes = resume.notes;

  function addNote(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const note = draft.trim();
    if (!note) {
      setError("Add a note before saving.");
      return;
    }
    try {
      updateStoredApplication({
        ...application,
        resume: { ...resume, notes: [...notes, note] },
      });
      setDraft("");
      setAdding(false);
      setError("");
    } catch {
      setError("CareerPilot could not save this note. Please try again.");
    }
  }

  return (
    <section aria-labelledby="resume-notes-title">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className={eyebrow}>Personal record</p>
          <h2 id="resume-notes-title" className={sectionTitle}>Resume notes</h2>
        </div>
        <button type="button" className="inline-flex items-center gap-1.5 text-[11px] font-semibold text-[#C94875] transition-colors hover:text-[#A9345C]" onClick={() => setAdding(true)}>
          <Plus aria-hidden="true" size={13} strokeWidth={2} />Add note
        </button>
      </div>
      <div className="mt-5 divide-y divide-[#F3E2E8] border-y border-[#F1D8E0]">
        {notes.length ? notes.map((note, index) => (
          <p key={`${note}-${index}`} className="flex gap-3 py-3.5 text-[11px] leading-5 text-[#705A63]">
            <MessageSquarePlus aria-hidden="true" size={13} strokeWidth={1.8} className="mt-0.5 shrink-0 text-[#D7839F]" />{note}
          </p>
        )) : <p className="py-5 text-[11px] text-[#917B83]">No personal notes.</p>}
      </div>
      {adding ? (
        <form onSubmit={addNote} className="mt-4 flex flex-col gap-2.5 sm:flex-row sm:flex-wrap">
          <label htmlFor={`resume-note-${application.slug}`} className="sr-only">New resume note</label>
          <input
            id={`resume-note-${application.slug}`}
            autoFocus
            value={draft}
            onChange={(event) => { setDraft(event.target.value); setError(""); }}
            placeholder="Add a note about this resume version"
            className="h-10 min-w-0 flex-1 rounded-[12px] border border-[#E9C2CF] bg-white px-3.5 text-[12px] text-[#5F4A52] outline-none placeholder:text-[#AA929A] focus:border-[#E086A5] focus:ring-2 focus:ring-[#FDE3EB]"
          />
          <div className="flex gap-2">
            <button type="submit" className={primaryButton}>Save note</button>
            <button type="button" className={secondaryButton} onClick={() => { setAdding(false); setDraft(""); setError(""); }}>Cancel</button>
          </div>
          {error ? <p role="alert" className="text-[10px] font-medium text-[#B83D67] sm:basis-full">{error}</p> : null}
        </form>
      ) : null}
    </section>
  );
}

function VersionHistory({ resume }: { resume: ApplicationResume }) {
  return (
    <section aria-labelledby="version-history-title">
      <div className="flex items-start gap-3">
        <span className="grid size-9 shrink-0 place-items-center rounded-[11px] bg-[#FFF0F4] text-[#D95783]">
          <History aria-hidden="true" size={16} strokeWidth={1.8} />
        </span>
        <div>
          <p className={eyebrow}>Archive</p>
          <h2 id="version-history-title" className={sectionTitle}>Version history</h2>
        </div>
      </div>
      <ol className="mt-5 ml-4 border-l border-[#EBCFD8]">
        {resume.history.map((item) => (
          <li key={item.version} className="relative ml-5 border-b border-[#F3E2E8] py-4 first:pt-1 last:border-0 last:pb-0">
            <span className={`absolute top-5 -left-[25px] size-2 rounded-full ${item.status === "Current" ? "bg-[#E86A92] shadow-[0_0_0_4px_#FDE3EB]" : "border border-[#D9AABA] bg-[#FFF8FA]"}`} aria-hidden="true" />
            <div className="flex flex-wrap items-baseline justify-between gap-x-4 gap-y-1">
              <div className="flex items-baseline gap-2.5">
                <span className="text-[12px] font-semibold text-[#4E3C43]">{item.version}</span>
                <span className="text-[11px] font-medium text-[#725D65]">{item.focus}</span>
              </div>
              <time className="text-[10px] text-[#9A838B]">{item.date}</time>
            </div>
            <p className={`mt-1 text-[9px] font-semibold ${item.status === "Current" ? "text-[#C94875]" : "text-[#A1838E]"}`}>{item.status}</p>
          </li>
        ))}
      </ol>
    </section>
  );
}

export function ResumeTab({ application }: { application: Application }) {
  if (!application.resume) return <EmptyResume application={application} />;

  return (
    <div className="mt-8 grid items-start gap-10 xl:grid-cols-[minmax(0,1fr)_270px] xl:gap-12">
      <div className="min-w-0 space-y-10">
        <CurrentResume application={application} resume={application.resume} />
        <VersionReason resume={application.resume} />
        <ResumeNotes application={application} resume={application.resume} />
      </div>
      <aside className="xl:sticky xl:top-8">
        <VersionHistory resume={application.resume} />
      </aside>
    </div>
  );
}
