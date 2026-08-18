"use client";

import {
  type FormEvent,
  type MouseEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
} from "react";
import {
  BookOpenText,
  CalendarDays,
  Check,
  CheckCircle2,
  ListChecks,
  Pencil,
  Plus,
  Trash2,
  UserRound,
  X,
} from "lucide-react";
import { updateStoredApplication } from "@/data/application-storage";
import type {
  Application,
  Interview,
  InterviewRound,
} from "@/data/applications";

const interviewRounds: readonly InterviewRound[] = [
  "HR",
  "Round 1",
  "Round 2",
  "Round 3",
  "Final",
];

const primaryButton =
  "inline-flex h-10 items-center justify-center gap-2 rounded-[12px] bg-[#E86A92] px-4 text-[12px] font-semibold text-white shadow-[0_8px_20px_rgba(232,106,146,0.16)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#DC557F]";
const secondaryButton =
  "inline-flex h-10 items-center justify-center gap-2 rounded-[12px] border border-[#E9C2CF] bg-white px-4 text-[12px] font-semibold text-[#745963] transition-colors hover:border-[#DEA9BA] hover:bg-[#FFF9FB] hover:text-[#C94875]";
const quietButton =
  "inline-flex h-8 items-center justify-center gap-1.5 rounded-[10px] px-2.5 text-[10px] font-semibold text-[#8A6A76] transition-colors hover:bg-[#FFF0F4] hover:text-[#C94875]";
const inputClass =
  "mt-2 h-11 w-full rounded-[12px] border border-[#E8CFD7] bg-white px-3.5 text-[12px] text-[#4D3A42] outline-none transition-all placeholder:text-[#AD969E] focus:border-[#E086A5] focus:ring-2 focus:ring-[#FDE3EB]";
const eyebrow =
  "text-[10px] font-semibold tracking-[0.18em] text-[#987884] uppercase";

type EditorKind = "schedule" | "debrief";

type InterviewForm = {
  round: InterviewRound;
  date: string;
  time: string;
  interviewer: string;
  preparationTopics: string;
  questions: string;
  wentWell: string;
  needsImprovement: string;
  reflection: string;
  nextAction: string;
};

function todayDate() {
  const today = new Date();
  const offset = today.getTimezoneOffset() * 60_000;
  return new Date(today.getTime() - offset).toISOString().slice(0, 10);
}

function emptyForm(kind: EditorKind): InterviewForm {
  return {
    round: "Round 1",
    date: todayDate(),
    time: kind === "schedule" ? "09:00" : "",
    interviewer: "",
    preparationTopics: "",
    questions: "",
    wentWell: "",
    needsImprovement: "",
    reflection: "",
    nextAction: "",
  };
}

function interviewToForm(interview: Interview): InterviewForm {
  return {
    round: interview.round,
    date: interview.date,
    time: interview.time,
    interviewer: interview.interviewer,
    preparationTopics: interview.preparationTopics.join("\n"),
    questions: interview.questions.join("\n"),
    wentWell: interview.wentWell.join("\n"),
    needsImprovement: interview.needsImprovement.join("\n"),
    reflection: interview.reflection,
    nextAction: interview.nextAction,
  };
}

function lines(value: string) {
  return value
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
}

function createId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `interview-${Date.now()}-${Math.random().toString(36).slice(2, 9)}`;
}

function formatDate(date: string) {
  return new Intl.DateTimeFormat("en", { month: "short", day: "numeric" }).format(
    new Date(`${date}T12:00:00`),
  );
}

function upcomingDateLabel(date: string) {
  const current = new Date(`${todayDate()}T12:00:00`);
  const target = new Date(`${date}T12:00:00`);
  const difference = Math.round((target.getTime() - current.getTime()) / 86_400_000);
  if (difference === 0) return "Today";
  if (difference === 1) return "Tomorrow";
  return formatDate(date);
}

function InterviewEditor({
  application,
  kind,
  interview,
  onClose,
}: {
  application: Application;
  kind: EditorKind;
  interview: Interview | null;
  onClose: () => void;
}) {
  const [form, setForm] = useState<InterviewForm>(() =>
    interview ? interviewToForm(interview) : emptyForm(kind),
  );
  const [error, setError] = useState("");
  const firstInputRef = useRef<HTMLSelectElement>(null);

  useEffect(() => {
    firstInputRef.current?.focus();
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
  }, [onClose]);

  function update<Key extends keyof InterviewForm>(key: Key, value: InterviewForm[Key]) {
    setForm((current) => ({ ...current, [key]: value }));
    setError("");
  }

  function handleBackdropClick(event: MouseEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget) onClose();
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (!form.date || (kind === "schedule" && !form.time)) {
      setError("Add the interview date and time before saving.");
      return;
    }

    const previous = interview;
    const record: Interview = {
      id: previous?.id ?? createId(),
      round: form.round,
      date: form.date,
      time: kind === "schedule" ? form.time : previous?.time ?? "",
      status: kind === "schedule" ? "upcoming" : "completed",
      interviewer:
        kind === "schedule" ? form.interviewer.trim() : previous?.interviewer ?? "",
      preparationTopics:
        kind === "schedule" ? lines(form.preparationTopics) : previous?.preparationTopics ?? [],
      preparationProgress: previous?.preparationProgress ?? 0,
      questions: kind === "debrief" ? lines(form.questions) : previous?.questions ?? [],
      wentWell: kind === "debrief" ? lines(form.wentWell) : previous?.wentWell ?? [],
      needsImprovement:
        kind === "debrief" ? lines(form.needsImprovement) : previous?.needsImprovement ?? [],
      reflection: kind === "debrief" ? form.reflection.trim() : previous?.reflection ?? "",
      nextAction: kind === "debrief" ? form.nextAction.trim() : previous?.nextAction ?? "",
    };

    const interviews = [...(application.interviews ?? [])];
    const existingIndex = interviews.findIndex(({ id }) => id === record.id);
    if (existingIndex >= 0) interviews[existingIndex] = record;
    else interviews.push(record);

    try {
      updateStoredApplication({ ...application, interviews });
      onClose();
    } catch {
      setError("CareerPilot could not save this interview. Please try again.");
    }
  }

  const editing = Boolean(interview);
  const title =
    kind === "schedule"
      ? editing
        ? "Edit interview"
        : "Schedule interview"
      : editing
        ? "Edit interview debrief"
        : "Add interview debrief";

  return (
    <div
      className="career-modal-backdrop-in fixed inset-0 z-50 flex items-center justify-center bg-[#33282C]/28 px-4 py-6 backdrop-blur-[2px]"
      role="presentation"
      onMouseDown={handleBackdropClick}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="interview-editor-title"
        className="career-modal-panel-in max-h-full w-full max-w-[660px] overflow-y-auto rounded-[24px] border border-[#EDC7D4] bg-[#FFFDFE] shadow-[0_28px_90px_rgba(85,43,59,0.2)]"
      >
        <header className="flex items-start justify-between border-b border-[#F1D8E0] px-6 py-5 sm:px-7">
          <div>
            <p className={eyebrow}>{application.company} · Interview memory</p>
            <h2 id="interview-editor-title" className="mt-1.5 text-[23px] font-semibold tracking-[-0.03em] text-[#33282C]">
              {title}
            </h2>
            <p className="mt-1.5 text-[12px] leading-5 text-[#806D74]">
              {kind === "schedule"
                ? "Keep the details and preparation topics close at hand."
                : "Capture the conversation while the details are still fresh."}
            </p>
          </div>
          <button type="button" onClick={onClose} aria-label="Close interview editor" className="grid size-9 place-items-center rounded-[11px] text-[#9A7F88] transition-colors hover:bg-[#FFF0F4] hover:text-[#C94875]">
            <X aria-hidden="true" size={17} strokeWidth={1.9} />
          </button>
        </header>

        <form onSubmit={handleSubmit} noValidate>
          <div className="grid gap-x-5 gap-y-5 px-6 py-6 sm:grid-cols-2 sm:px-7">
            <label className="text-[11px] font-semibold text-[#655059]">
              Interview round
              <select ref={firstInputRef} value={form.round} onChange={(event) => update("round", event.target.value as InterviewRound)} className={inputClass}>
                {interviewRounds.map((round) => <option key={round}>{round}</option>)}
              </select>
            </label>
            <label className="text-[11px] font-semibold text-[#655059]">
              Date
              <input type="date" required value={form.date} onChange={(event) => update("date", event.target.value)} className={inputClass} />
            </label>

            {kind === "schedule" ? (
              <>
                <label className="text-[11px] font-semibold text-[#655059]">
                  Time
                  <input type="time" required value={form.time} onChange={(event) => update("time", event.target.value)} className={inputClass} />
                </label>
                <label className="text-[11px] font-semibold text-[#655059]">
                  Interviewer <span className="font-normal text-[#A08790]">(optional)</span>
                  <input value={form.interviewer} onChange={(event) => update("interviewer", event.target.value)} placeholder="Name or role" className={inputClass} />
                </label>
                <label className="text-[11px] font-semibold text-[#655059] sm:col-span-2">
                  Preparation topics <span className="font-normal text-[#A08790]">(optional · one per line)</span>
                  <textarea value={form.preparationTopics} onChange={(event) => update("preparationTopics", event.target.value)} rows={5} placeholder={"Metrics & Growth\nProduct strategy\nExperimentation"} className={`${inputClass} h-auto min-h-28 resize-y py-3 leading-5`} />
                </label>
              </>
            ) : (
              <>
                <label className="text-[11px] font-semibold text-[#655059] sm:col-span-2">
                  Questions asked <span className="font-normal text-[#A08790]">(one per line)</span>
                  <textarea value={form.questions} onChange={(event) => update("questions", event.target.value)} rows={5} placeholder={"How do you define success for this product?\nTell me about a project you led."} className={`${inputClass} h-auto min-h-28 resize-y py-3 leading-5`} />
                </label>
                <label className="text-[11px] font-semibold text-[#655059]">
                  What went well <span className="font-normal text-[#A08790]">(one per line)</span>
                  <textarea value={form.wentWell} onChange={(event) => update("wentWell", event.target.value)} rows={4} placeholder="Product storytelling" className={`${inputClass} h-auto min-h-24 resize-y py-3 leading-5`} />
                </label>
                <label className="text-[11px] font-semibold text-[#655059]">
                  Need to improve <span className="font-normal text-[#A08790]">(one per line)</span>
                  <textarea value={form.needsImprovement} onChange={(event) => update("needsImprovement", event.target.value)} rows={4} placeholder="Metrics & Growth" className={`${inputClass} h-auto min-h-24 resize-y py-3 leading-5`} />
                </label>
                <label className="text-[11px] font-semibold text-[#655059] sm:col-span-2">
                  My reflection
                  <textarea value={form.reflection} onChange={(event) => update("reflection", event.target.value)} rows={4} placeholder="What felt clear, difficult, or worth remembering?" className={`${inputClass} h-auto min-h-24 resize-y py-3 leading-5`} />
                </label>
                <label className="text-[11px] font-semibold text-[#655059] sm:col-span-2">
                  Next action
                  <textarea value={form.nextAction} onChange={(event) => update("nextAction", event.target.value)} rows={3} placeholder="What will you prepare or do before the next round?" className={`${inputClass} h-auto min-h-20 resize-y py-3 leading-5`} />
                </label>
              </>
            )}
            {error ? <p role="alert" className="rounded-[11px] border border-[#F0C5D2] bg-[#FFF0F4] px-3.5 py-3 text-[11px] font-medium text-[#A9345C] sm:col-span-2">{error}</p> : null}
          </div>
          <footer className="flex justify-end gap-2.5 border-t border-[#F1D8E0] bg-[#FFF8FA]/70 px-6 py-5 sm:px-7">
            <button type="button" onClick={onClose} className={secondaryButton}>Cancel</button>
            <button type="submit" className={primaryButton}>
              <Check aria-hidden="true" size={14} strokeWidth={2} />
              {kind === "schedule" ? "Save interview" : "Save debrief"}
            </button>
          </footer>
        </form>
      </section>
    </div>
  );
}

function NextInterview({
  interview,
  deleting,
  onSchedule,
  onComplete,
  onRequestDelete,
  onCancelDelete,
  onDelete,
}: {
  interview: Interview | null;
  deleting: boolean;
  onSchedule: (interview: Interview | null) => void;
  onComplete: (interview: Interview) => void;
  onRequestDelete: () => void;
  onCancelDelete: () => void;
  onDelete: () => void;
}) {
  if (!interview) {
    return (
      <section aria-labelledby="next-interview-title">
        <p className={eyebrow}>Next interview</p>
        <div className="mt-4 flex items-start gap-4 border-y border-[#F1D8E0] py-8">
          <span className="grid size-11 shrink-0 place-items-center rounded-[13px] border border-[#F0CFDA] bg-[#FFF0F4] text-[#D95783]">
            <CalendarDays aria-hidden="true" size={18} strokeWidth={1.8} />
          </span>
          <div>
            <h2 id="next-interview-title" className="text-[20px] font-semibold tracking-[-0.025em] text-[#43343A]">No upcoming interview</h2>
            <p className="mt-2 max-w-[480px] text-[12px] leading-5 text-[#806D74]">When the next interview is scheduled, keep the details and preparation here.</p>
            <button type="button" onClick={() => onSchedule(null)} className={`mt-5 ${primaryButton}`}>
              <Plus aria-hidden="true" size={14} strokeWidth={2} />Schedule interview
            </button>
          </div>
        </div>
      </section>
    );
  }

  return (
    <section aria-labelledby="next-interview-title">
      <p className={eyebrow}>Next interview</p>
      <div className="mt-4 rounded-[20px] border border-[#EDC7D4] bg-[#FFF0F4] px-6 py-6 shadow-[0_14px_38px_rgba(122,70,88,0.05)] sm:px-7">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:justify-between">
          <div className="flex min-w-0 items-start gap-4">
            <span className="grid size-11 shrink-0 place-items-center rounded-[13px] border border-[#F1D8E0] bg-white text-[#D95783] shadow-[0_4px_12px_rgba(232,106,146,0.07)]">
              <CalendarDays aria-hidden="true" size={18} strokeWidth={1.8} />
            </span>
            <div>
              <h2 id="next-interview-title" className="text-[22px] font-semibold tracking-[-0.03em] text-[#433139]">{interview.round}</h2>
              <p className="mt-1.5 flex flex-wrap items-center gap-x-2 gap-y-1 text-[12px] font-semibold text-[#C94875]">
                <span>{upcomingDateLabel(interview.date)} · {interview.time}</span>
                {interview.interviewer ? <span className="inline-flex items-center gap-1 font-medium text-[#806D74]"><UserRound aria-hidden="true" size={12} />{interview.interviewer}</span> : null}
              </p>
            </div>
          </div>
          <div className="w-full max-w-[210px]">
            <div className="flex items-center justify-between text-[10px] font-semibold text-[#745963]"><span>Preparation status</span><span className="text-[#C94875]">{interview.preparationProgress}%</span></div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-white" aria-hidden="true"><span className="block h-full rounded-full bg-[#E86A92] transition-[width] duration-300" style={{ width: `${interview.preparationProgress}%` }} /></div>
          </div>
        </div>

        <div className="mt-6 border-t border-[#EBCFD8] pt-5">
          <p className="text-[11px] font-semibold text-[#655059]">Topics to review</p>
          {interview.preparationTopics.length ? (
            <div className="mt-3 flex flex-wrap gap-2">
              {interview.preparationTopics.map((topic, index) => <span key={`${topic}-${index}`} className="break-anywhere max-w-full rounded-[9px] border border-[#EDCAD6] bg-white px-2.5 py-1.5 text-[10px] font-medium text-[#725D65]">{topic}</span>)}
            </div>
          ) : <p className="mt-2 text-[11px] text-[#917B83]">No preparation topics added yet.</p>}
        </div>
        <div className="mt-5 flex flex-wrap gap-2.5">
          <button type="button" onClick={() => onSchedule(interview)} className={primaryButton}><BookOpenText aria-hidden="true" size={14} strokeWidth={1.8} />Prepare notes</button>
          <button type="button" onClick={() => onComplete(interview)} className={secondaryButton}><CheckCircle2 aria-hidden="true" size={14} strokeWidth={1.8} />Mark completed</button>
          <button type="button" onClick={onRequestDelete} className={quietButton}><Trash2 aria-hidden="true" size={12} strokeWidth={1.8} />Delete</button>
        </div>
        {deleting ? (
          <div role="alertdialog" aria-label={`Delete ${interview.round} interview`} className="mt-4 flex flex-col gap-3 rounded-[13px] border border-[#EABECB] bg-white/75 px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
            <p className="text-[11px] font-medium text-[#72515D]">Remove this scheduled interview? This cannot be undone.</p>
            <div className="flex gap-2"><button type="button" onClick={onCancelDelete} className="inline-flex h-8 items-center rounded-[9px] border border-[#E7C1CE] bg-white px-3 text-[10px] font-semibold text-[#745963]">Keep interview</button><button type="button" onClick={onDelete} className="inline-flex h-8 items-center rounded-[9px] bg-[#C94875] px-3 text-[10px] font-semibold text-white transition-colors hover:bg-[#A9345C]">Delete</button></div>
          </div>
        ) : null}
      </div>
    </section>
  );
}

function InterviewHistory({
  interviews,
  deletingId,
  onAdd,
  onEdit,
  onRequestDelete,
  onCancelDelete,
  onDelete,
}: {
  interviews: readonly Interview[];
  deletingId: string | null;
  onAdd: () => void;
  onEdit: (interview: Interview) => void;
  onRequestDelete: (id: string) => void;
  onCancelDelete: () => void;
  onDelete: (id: string) => void;
}) {
  return (
    <section aria-labelledby="interview-history-title" className="border-t border-[#F1D8E0] pt-9">
      <div className="flex flex-wrap items-end justify-between gap-4">
        <div><p className={eyebrow}>Interview history</p><h2 id="interview-history-title" className="mt-1.5 text-[20px] font-semibold tracking-[-0.025em] text-[#43343A]">Notes from every conversation</h2></div>
        <button type="button" onClick={onAdd} className={secondaryButton}><Plus aria-hidden="true" size={14} strokeWidth={2} />Add interview debrief</button>
      </div>

      {interviews.length ? (
        <div className="mt-6 divide-y divide-[#F1D8E0] border-y border-[#F1D8E0]">
          {interviews.map((interview) => (
            <article key={interview.id} className="py-7 first:pt-6 last:pb-6">
              <header className="flex items-start justify-between gap-4">
                <div className="flex items-center gap-3">
                  <span className="grid size-9 place-items-center rounded-[11px] bg-[#FFF0F4] text-[#D95783]"><CheckCircle2 aria-hidden="true" size={16} strokeWidth={1.8} /></span>
                  <div><h3 className="text-[16px] font-semibold tracking-[-0.02em] text-[#4B3940]">{interview.round}</h3><p className="mt-1 flex items-center gap-2 text-[10px] font-medium text-[#917B83]"><time>{formatDate(interview.date)}</time><span className="size-1 rounded-full bg-[#DDBFC9]" /><span className="font-semibold text-[#C94875]">Completed</span></p></div>
                </div>
                <div className="flex items-center gap-0.5">
                  <button type="button" onClick={() => onEdit(interview)} className={quietButton}><Pencil aria-hidden="true" size={12} strokeWidth={1.8} />Edit</button>
                  <button type="button" onClick={() => onRequestDelete(interview.id)} className={quietButton} aria-label={`Delete ${interview.round} interview`}><Trash2 aria-hidden="true" size={12} strokeWidth={1.8} />Delete</button>
                </div>
              </header>

              <div className="mt-6 grid gap-x-10 gap-y-6 lg:grid-cols-2">
                <div className="lg:col-span-2">
                  <p className="flex items-center gap-1.5 text-[11px] font-semibold text-[#655059]"><ListChecks aria-hidden="true" size={13} strokeWidth={1.9} className="text-[#D95783]" />Questions discussed</p>
                  {interview.questions.length ? <ul className="mt-3 space-y-2 text-[11px] leading-5 text-[#705A63]">{interview.questions.map((question, index) => <li key={`${question}-${index}`} className="break-anywhere flex min-w-0 gap-2.5"><span className="mt-2 size-1 shrink-0 rounded-full bg-[#E59AB3]" /><span className="min-w-0">{question}</span></li>)}</ul> : <p className="mt-2 text-[11px] text-[#9A838B]">No questions recorded.</p>}
                </div>
                <div><p className="text-[11px] font-semibold text-[#655059]">What went well</p><div className="mt-3 flex flex-wrap gap-2">{interview.wentWell.length ? interview.wentWell.map((item) => <span key={item} className="break-anywhere max-w-full rounded-[8px] border border-[#F0D5DE] bg-[#FFF8FA] px-2.5 py-1.5 text-[10px] font-medium text-[#725D65]">{item}</span>) : <span className="text-[11px] text-[#9A838B]">Nothing recorded yet.</span>}</div></div>
                <div><p className="text-[11px] font-semibold text-[#655059]">Need to improve</p><div className="mt-3 flex flex-wrap gap-2">{interview.needsImprovement.length ? interview.needsImprovement.map((item) => <span key={item} className="break-anywhere max-w-full rounded-[8px] border border-[#E8CCD5] bg-white px-2.5 py-1.5 text-[10px] font-medium text-[#8A6975]">{item}</span>) : <span className="text-[11px] text-[#9A838B]">Nothing recorded yet.</span>}</div></div>
                <div className="lg:col-span-2"><p className="text-[11px] font-semibold text-[#655059]">My reflection</p><p className="break-anywhere mt-2 border-l-2 border-[#E9A6BC] pl-3 text-[12px] leading-6 text-[#705761]">{interview.reflection ? `“${interview.reflection}”` : "No reflection recorded yet."}</p></div>
                <div className="lg:col-span-2 rounded-[13px] border border-[#F0D5DE] bg-[#FFF8FA] px-4 py-3.5"><p className="text-[9px] font-semibold tracking-[0.14em] text-[#A06F80] uppercase">Next action</p><p className="break-anywhere mt-1.5 text-[11px] leading-5 font-medium text-[#654C56]">{interview.nextAction || "No next action recorded yet."}</p></div>
              </div>

              {deletingId === interview.id ? (
                <div role="alertdialog" aria-label={`Delete ${interview.round} interview`} className="mt-5 flex flex-col gap-3 rounded-[13px] border border-[#EABECB] bg-[#FFF0F4] px-4 py-3.5 sm:flex-row sm:items-center sm:justify-between">
                  <p className="text-[11px] font-medium text-[#72515D]">Delete this interview record? This cannot be undone.</p>
                  <div className="flex gap-2"><button type="button" onClick={onCancelDelete} className="inline-flex h-8 items-center rounded-[9px] border border-[#E7C1CE] bg-white px-3 text-[10px] font-semibold text-[#745963]">Keep record</button><button type="button" onClick={() => onDelete(interview.id)} className="inline-flex h-8 items-center rounded-[9px] bg-[#C94875] px-3 text-[10px] font-semibold text-white transition-colors hover:bg-[#A9345C]">Delete</button></div>
                </div>
              ) : null}
            </article>
          ))}
        </div>
      ) : (
        <div className="mt-6 flex items-start gap-4 border-y border-[#F1D8E0] py-8"><span className="grid size-10 shrink-0 place-items-center rounded-[12px] bg-[#FFF0F4] text-[#D95783]"><BookOpenText aria-hidden="true" size={17} strokeWidth={1.8} /></span><div><p className="text-[14px] font-semibold text-[#4B3940]">No interview notes yet</p><p className="mt-1.5 text-[11px] leading-5 text-[#806D74]">After a conversation, capture the questions, reflections and preparation you want to carry forward.</p></div></div>
      )}
    </section>
  );
}

export function InterviewTab({ application }: { application: Application }) {
  const [editor, setEditor] = useState<{ kind: EditorKind; interview: Interview | null } | null>(null);
  const [deletingId, setDeletingId] = useState<string | null>(null);
  const interviews = useMemo(
    () => application.interviews ?? [],
    [application.interviews],
  );
  const upcoming = useMemo(
    () => [...interviews].filter(({ status }) => status === "upcoming").sort((a, b) => `${a.date}T${a.time}`.localeCompare(`${b.date}T${b.time}`))[0] ?? null,
    [interviews],
  );
  const history = useMemo(
    () => [...interviews].filter(({ status }) => status === "completed").sort((a, b) => `${b.date}T${b.time}`.localeCompare(`${a.date}T${a.time}`)),
    [interviews],
  );

  function markCompleted(interview: Interview) {
    const updated = interviews.map((item) => item.id === interview.id ? { ...item, status: "completed" as const, preparationProgress: 100 } : item);
    updateStoredApplication({ ...application, interviews: updated });
  }

  function deleteInterview(id: string) {
    updateStoredApplication({ ...application, interviews: interviews.filter((interview) => interview.id !== id) });
    setDeletingId(null);
  }

  return (
    <div className="mt-8 max-w-[880px] space-y-10 pb-4">
      <NextInterview
        interview={upcoming}
        deleting={Boolean(upcoming && deletingId === upcoming.id)}
        onSchedule={(interview) => setEditor({ kind: "schedule", interview })}
        onComplete={markCompleted}
        onRequestDelete={() => upcoming && setDeletingId(upcoming.id)}
        onCancelDelete={() => setDeletingId(null)}
        onDelete={() => upcoming && deleteInterview(upcoming.id)}
      />
      <InterviewHistory interviews={history} deletingId={deletingId} onAdd={() => setEditor({ kind: "debrief", interview: null })} onEdit={(interview) => setEditor({ kind: "debrief", interview })} onRequestDelete={setDeletingId} onCancelDelete={() => setDeletingId(null)} onDelete={deleteInterview} />
      {editor ? <InterviewEditor key={`${editor.kind}-${editor.interview?.id ?? "new"}`} application={application} kind={editor.kind} interview={editor.interview} onClose={() => setEditor(null)} /> : null}
    </div>
  );
}
