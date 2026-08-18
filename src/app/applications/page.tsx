"use client";

import Link from "next/link";
import {
  type FormEvent,
  type MouseEvent,
  useEffect,
  useMemo,
  useRef,
  useState,
  useSyncExternalStore,
} from "react";
import {
  BellRing,
  BriefcaseBusiness,
  ChevronRight,
  Clock3,
  MapPin,
  Plus,
  Search,
  X,
} from "lucide-react";
import {
  type Application,
  type ApplicationStage,
  applicationStages,
  demoApplications,
  getApplicationsByStage,
  pipelineStages,
} from "@/data/applications";
import {
  createApplication,
  getServerApplicationsSnapshot,
  getStoredApplicationsSnapshot,
  mergeStoredApplicationOverrides,
  readStoredApplications,
  subscribeToStoredApplications,
  writeStoredApplications,
} from "@/data/application-storage";

const employmentTypes = ["Full-time", "Part-time", "Contract", "Internship"] as const;
const inputClass = "mt-2 h-11 w-full rounded-[12px] border border-[#E8CFD7] bg-white px-3.5 text-[12px] text-[#4D3A42] outline-none transition-all placeholder:text-[#AD969E] focus:border-[#E086A5] focus:ring-2 focus:ring-[#FDE3EB]";

type FormState = {
  company: string;
  role: string;
  location: string;
  employmentType: string;
  stage: ApplicationStage;
  nextAction: string;
  notes: string;
};

const initialForm: FormState = {
  company: "",
  role: "",
  location: "",
  employmentType: "Full-time",
  stage: "Saved",
  nextAction: "",
  notes: "",
};

function AddApplicationModal({ onClose }: { onClose: () => void }) {
  const [form, setForm] = useState<FormState>(initialForm);
  const [errors, setErrors] = useState<Partial<Record<"company" | "role" | "storage", string>>>({});
  const [closing, setClosing] = useState(false);
  const companyRef = useRef<HTMLInputElement>(null);

  function requestClose() {
    if (closing) return;
    setClosing(true);
    window.setTimeout(onClose, 180);
  }

  useEffect(() => {
    companyRef.current?.focus();
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";

    function handleKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setClosing((current) => {
          if (current) return current;
          window.setTimeout(onClose, 180);
          return true;
        });
      }
    }

    document.addEventListener("keydown", handleKeyDown);
    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousOverflow;
    };
  }, [onClose]);

  function updateField<Key extends keyof FormState>(key: Key, value: FormState[Key]) {
    setForm((current) => ({ ...current, [key]: value }));
    if (key === "company" || key === "role") {
      setErrors((current) => ({ ...current, [key]: undefined, storage: undefined }));
    }
  }

  function handleBackdropClick(event: MouseEvent<HTMLDivElement>) {
    if (event.target === event.currentTarget) requestClose();
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const nextErrors: typeof errors = {};
    if (!form.company.trim()) nextErrors.company = "Company is required.";
    if (!form.role.trim()) nextErrors.role = "Role is required.";

    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors);
      (nextErrors.company ? companyRef.current : document.getElementById("application-role"))?.focus();
      return;
    }

    const application = createApplication(form);
    try {
      writeStoredApplications([...readStoredApplications(), application]);
      requestClose();
    } catch {
      setErrors({ storage: "CareerPilot could not save this application. Please try again." });
    }
  }

  return (
    <div className={`fixed inset-0 z-50 flex items-center justify-center bg-[#33282C]/28 px-5 py-8 backdrop-blur-[2px] ${closing ? "career-modal-backdrop-out" : "career-modal-backdrop-in"}`} role="presentation" onMouseDown={handleBackdropClick}>
      <section role="dialog" aria-modal="true" aria-labelledby="add-application-title" className={`max-h-full w-full max-w-[620px] overflow-y-auto rounded-[24px] border border-[#EDC7D4] bg-[#FFFDFE] shadow-[0_28px_90px_rgba(85,43,59,0.2)] ${closing ? "career-modal-panel-out" : "career-modal-panel-in"}`}>
        <header className="flex items-start justify-between border-b border-[#F1D8E0] px-7 py-6">
          <div>
            <p className="text-[10px] font-semibold tracking-[0.18em] text-[#987884] uppercase">New opportunity</p>
            <h2 id="add-application-title" className="mt-1.5 text-[23px] font-semibold tracking-[-0.03em] text-[#33282C]">Add application</h2>
            <p className="mt-1.5 text-[12px] leading-5 text-[#806D74]">Add the essentials now. You can keep the rest lightweight.</p>
          </div>
          <button type="button" onClick={requestClose} aria-label="Close add application" className="grid size-9 place-items-center rounded-[11px] text-[#9A7F88] transition-colors hover:bg-[#FFF0F4] hover:text-[#C94875]"><X aria-hidden="true" size={17} strokeWidth={1.9} /></button>
        </header>

        <form onSubmit={handleSubmit} noValidate>
          <div className="grid gap-x-5 gap-y-5 px-7 py-6 sm:grid-cols-2">
            <label className="text-[11px] font-semibold text-[#655059]">
              Company <span className="text-[#D95783]">*</span>
              <input ref={companyRef} value={form.company} onChange={(event) => updateField("company", event.target.value)} aria-invalid={Boolean(errors.company)} aria-describedby={errors.company ? "application-company-error" : undefined} placeholder="e.g. OpenAI" className={`${inputClass} ${errors.company ? "border-[#D95783] focus:border-[#D95783]" : ""}`} />
              {errors.company ? <span id="application-company-error" className="mt-1.5 block text-[10px] font-medium text-[#B83D67]">{errors.company}</span> : null}
            </label>
            <label className="text-[11px] font-semibold text-[#655059]">
              Role <span className="text-[#D95783]">*</span>
              <input id="application-role" value={form.role} onChange={(event) => updateField("role", event.target.value)} aria-invalid={Boolean(errors.role)} aria-describedby={errors.role ? "application-role-error" : undefined} placeholder="e.g. Product Manager" className={`${inputClass} ${errors.role ? "border-[#D95783] focus:border-[#D95783]" : ""}`} />
              {errors.role ? <span id="application-role-error" className="mt-1.5 block text-[10px] font-medium text-[#B83D67]">{errors.role}</span> : null}
            </label>
            <label className="text-[11px] font-semibold text-[#655059]">Location<input value={form.location} onChange={(event) => updateField("location", event.target.value)} placeholder="e.g. Shanghai or Remote" className={inputClass} /></label>
            <label className="text-[11px] font-semibold text-[#655059]">Employment type<select value={form.employmentType} onChange={(event) => updateField("employmentType", event.target.value)} className={inputClass}>{employmentTypes.map((type) => <option key={type}>{type}</option>)}</select></label>
            <label className="text-[11px] font-semibold text-[#655059]">Stage<select value={form.stage} onChange={(event) => updateField("stage", event.target.value as ApplicationStage)} className={inputClass}>{applicationStages.map((stage) => <option key={stage}>{stage}</option>)}</select></label>
            <label className="text-[11px] font-semibold text-[#655059]">Next action <span className="font-normal text-[#A08790]">(optional)</span><input value={form.nextAction} onChange={(event) => updateField("nextAction", event.target.value)} placeholder="e.g. Follow up Friday" className={inputClass} /></label>
            <label className="text-[11px] font-semibold text-[#655059] sm:col-span-2">Notes <span className="font-normal text-[#A08790]">(optional)</span><textarea value={form.notes} onChange={(event) => updateField("notes", event.target.value)} placeholder="Context worth remembering about this opportunity" rows={3} className={`${inputClass} h-auto min-h-24 resize-y py-3`} /></label>
            {errors.storage ? <p role="alert" className="rounded-[11px] border border-[#F0C5D2] bg-[#FFF0F4] px-3.5 py-3 text-[11px] font-medium text-[#A9345C] sm:col-span-2">{errors.storage}</p> : null}
          </div>
          <footer className="flex justify-end gap-2.5 border-t border-[#F1D8E0] bg-[#FFF8FA]/70 px-7 py-5">
            <button type="button" onClick={requestClose} className="inline-flex h-10 items-center justify-center rounded-[12px] border border-[#E9C2CF] bg-white px-4 text-[12px] font-semibold text-[#745963] transition-colors hover:border-[#DEA9BA] hover:bg-[#FFF9FB]">Cancel</button>
            <button type="submit" className="inline-flex h-10 items-center justify-center gap-2 rounded-[12px] bg-[#E86A92] px-4 text-[12px] font-semibold text-white shadow-[0_8px_20px_rgba(232,106,146,0.16)] transition-all hover:-translate-y-0.5 hover:bg-[#DC557F]"><Plus aria-hidden="true" size={14} strokeWidth={2} />Add application</button>
          </footer>
        </form>
      </section>
    </div>
  );
}

function ApplicationCard({ application }: { application: Application }) {
  return (
    <Link href={`/applications/${application.slug}`} className="group flex min-h-[182px] cursor-pointer flex-col rounded-[16px] border border-[#F1D8E0] bg-white px-4 py-4 shadow-[0_5px_18px_rgba(105,63,78,0.025)] transition-all duration-200 hover:-translate-y-0.5 hover:border-[#EABECB] hover:shadow-[0_10px_24px_rgba(105,63,78,0.07)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#E86A92] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFF8FA]" aria-label={`Open ${application.company} ${application.role}`}>
      <div className="flex items-start gap-3">
        <span className="grid size-9 shrink-0 place-items-center rounded-[11px] border border-[#F1D8E0] bg-[#FFF0F4] text-[12px] font-semibold tracking-[0.04em] text-[#C94875]">{application.company.charAt(0)}</span>
        <div className="min-w-0 flex-1"><div className="flex items-start justify-between gap-2"><p className="truncate text-[12px] font-semibold text-[#67515A]">{application.company}</p><ChevronRight aria-hidden="true" size={15} strokeWidth={1.8} className="mt-0.5 shrink-0 text-[#D991A9] transition-transform duration-200 group-hover:translate-x-0.5 group-hover:text-[#D95783]" /></div><h3 className="mt-1 min-h-10 text-[14px] leading-5 font-semibold tracking-[-0.015em] text-[#3D3035]">{application.role}</h3></div>
      </div>
      <p className="mt-3.5 flex items-start gap-1.5 text-[10px] leading-4 font-medium text-[#917B83]"><MapPin aria-hidden="true" size={12} strokeWidth={1.8} className="mt-0.5 shrink-0 text-[#C995A7]" /><span>{application.location} <span className="text-[#D7BCC5]">·</span> {application.employmentType}</span></p>
      <div className="mt-auto border-t border-[#F5E5EA] pt-3"><p className={`flex items-start gap-1.5 text-[11px] leading-4 font-semibold ${application.attention ? "text-[#C94875]" : "text-[#725E66]"}`}>{application.attention ? <BellRing aria-hidden="true" size={12} strokeWidth={1.9} className="mt-0.5 shrink-0" /> : <Clock3 aria-hidden="true" size={12} strokeWidth={1.8} className="mt-0.5 shrink-0 text-[#C995A7]" />}<span>{application.statusText}</span></p>{application.cardMeta ? <p className="mt-1.5 text-[10px] font-medium text-[#A08790]">{application.cardMeta}</p> : null}</div>
    </Link>
  );
}

export default function ApplicationsPage() {
  const [modalOpen, setModalOpen] = useState(false);
  const [query, setQuery] = useState("");
  const storedApplications = useSyncExternalStore(
    subscribeToStoredApplications,
    getStoredApplicationsSnapshot,
    getServerApplicationsSnapshot,
  );
  const applications = useMemo(
    () => mergeStoredApplicationOverrides(demoApplications, storedApplications),
    [storedApplications],
  );

  const visibleApplications = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    if (!normalizedQuery) return applications;
    return applications.filter((application) => [application.company, application.role, application.location].some((value) => value.toLowerCase().includes(normalizedQuery)));
  }, [applications, query]);

  const interviews = applications.filter((application) => ["HR", "Round 1", "Round 2", "Final"].includes(application.stage)).length;
  const offers = applications.filter((application) => application.stage === "Offer").length;
  const interviewRate = applications.length ? Math.round((interviews / applications.length) * 100) : 0;
  const summary = [
    { value: applications.length.toString(), label: "Applications" },
    { value: interviews.toString(), label: "Interviews" },
    { value: offers.toString(), label: "Offers" },
    { value: `${interviewRate}%`, label: "Interview rate" },
  ];

  return (
    <section aria-labelledby="applications-title" className="min-w-0 pb-8">
      <header className="flex flex-col gap-6 xl:flex-row xl:items-end xl:justify-between">
        <div><div className="mb-3 flex items-center gap-2.5"><BriefcaseBusiness aria-hidden="true" size={14} strokeWidth={1.8} className="text-[#E86A92]" /><span className="text-[10px] font-semibold tracking-[0.2em] text-[#987884] uppercase">Job search</span></div><h1 id="applications-title" className="text-[34px] leading-[1.2] font-semibold tracking-[-0.035em] text-[#33282C]">Applications</h1><p className="mt-2 text-[15px] leading-7 tracking-[-0.01em] text-[#806D74]">Keep every opportunity, interview and next step in one place.</p></div>
        <div className="flex flex-wrap items-center gap-2.5 sm:flex-nowrap">
          <label className="flex h-10 min-w-0 flex-[1_1_220px] items-center gap-2.5 rounded-[12px] border border-[#F1D8E0] bg-white px-3.5 text-[#A58B94] shadow-[0_4px_14px_rgba(105,63,78,0.025)] transition-colors focus-within:border-[#E8A9BD] sm:min-w-[210px] xl:w-[220px] xl:flex-none"><Search aria-hidden="true" size={15} strokeWidth={1.8} /><span className="sr-only">Search applications</span><input type="search" value={query} onChange={(event) => setQuery(event.target.value)} placeholder="Search applications" className="min-w-0 flex-1 bg-transparent text-[12px] text-[#4D3A42] outline-none placeholder:text-[#A58B94]" /></label>
          <button type="button" onClick={() => setModalOpen(true)} className="inline-flex h-10 shrink-0 items-center gap-2 whitespace-nowrap rounded-[12px] bg-[#E86A92] px-4 text-[12px] font-semibold text-white shadow-[0_8px_20px_rgba(232,106,146,0.18)] transition-all duration-200 hover:-translate-y-0.5 hover:bg-[#DC557F] hover:shadow-[0_11px_24px_rgba(220,85,127,0.2)]"><Plus aria-hidden="true" size={15} strokeWidth={2} />Add application</button>
        </div>
      </header>
      <section aria-label="Application summary" className="mt-8 border-y border-[#F1D8E0] bg-white/45"><div className="flex flex-wrap items-center py-3.5">{summary.map(({ value, label }, index) => <div key={label} className={`flex items-baseline gap-2 px-5 py-1 first:pl-0 ${index > 0 ? "border-l border-[#F1E3E8]" : ""}`}><span className="text-[17px] font-semibold tracking-[-0.025em] text-[#49383E]">{value}</span><span className="text-[10px] font-medium tracking-[0.025em] text-[#917B83]">{label}</span></div>)}</div></section>
      <section aria-labelledby="pipeline-title" className="mt-8">
        <div className="flex items-end justify-between gap-4"><div><p className="text-[10px] font-semibold tracking-[0.18em] text-[#987884] uppercase">Pipeline</p><h2 id="pipeline-title" className="mt-1.5 text-[18px] font-semibold tracking-[-0.02em] text-[#43343A]">Your opportunities</h2></div><p className="hidden items-center gap-1.5 text-[10px] font-medium text-[#A08790] sm:flex">Scroll to explore every stage<ChevronRight aria-hidden="true" size={13} strokeWidth={1.8} /></p></div>
        {query && visibleApplications.length === 0 ? <p className="mt-5 border-y border-[#F1D8E0] py-8 text-[12px] text-[#806D74]">No applications match “{query.trim()}”.</p> : <div className="career-pipeline mt-5 overflow-x-auto pb-5"><div className="grid min-w-max grid-cols-8 gap-4">{pipelineStages.map((stage) => { const stageApplications = getApplicationsByStage(stage.name, visibleApplications); return <section key={stage.name} aria-labelledby={`stage-${stage.name.replace(" ", "-").toLowerCase()}`} className="w-[246px]"><div className="flex items-center gap-2.5 border-b border-[#F1D8E0] px-1 pb-3"><span className={`h-5 w-1 rounded-full ${stage.indicator}`} /><h3 id={`stage-${stage.name.replace(" ", "-").toLowerCase()}`} className="text-[12px] font-semibold tracking-[-0.01em] text-[#5C474F]">{stage.name}</h3><span className="ml-auto grid min-w-6 place-items-center rounded-full bg-[#FFF0F4] px-1.5 py-1 text-[10px] font-semibold text-[#C94875]">{stageApplications.length}</span></div><div className="mt-3 space-y-3">{stageApplications.map((application) => <ApplicationCard key={application.id} application={application} />)}</div></section>; })}</div></div>}
      </section>
      {modalOpen ? <AddApplicationModal onClose={() => setModalOpen(false)} /> : null}
    </section>
  );
}
