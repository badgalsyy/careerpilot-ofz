import {
  applicationStages,
  type Application,
  type ApplicationStage,
  type ApplicationResume,
  type ApplicationWorkspace,
  type Interview,
} from "@/data/applications";

const STORAGE_KEY = "careerpilot.applications.v1";
const STORAGE_EVENT = "careerpilot-applications-change";
const emptyApplications: readonly Application[] = [];
let storedApplicationsCache: readonly Application[] | null = null;

export type NewApplicationInput = {
  company: string;
  role: string;
  location: string;
  employmentType: string;
  stage: ApplicationStage;
  nextAction?: string;
  notes?: string;
};

function normalizeStoredApplication(value: unknown): Application | null {
  if (!value || typeof value !== "object") return null;
  const application = value as Record<string, unknown>;
  if (
    typeof application.id !== "string" ||
    typeof application.slug !== "string" ||
    typeof application.company !== "string" ||
    typeof application.role !== "string" ||
    !applicationStages.includes(application.stage as ApplicationStage)
  ) {
    return null;
  }

  const createdAt =
    typeof application.createdAt === "string"
      ? application.createdAt
      : "1970-01-01T00:00:00.000Z";
  const interviews = Array.isArray(application.interviews)
    ? application.interviews.map((interview, index) => normalizeInterview(interview, index, createdAt))
        .filter((interview): interview is Interview => interview !== null)
    : undefined;

  return {
    id: application.id,
    slug: application.slug,
    createdAt,
    company: application.company,
    role: application.role,
    stage: application.stage as ApplicationStage,
    location: typeof application.location === "string" ? application.location : "Location not set",
    employmentType:
      typeof application.employmentType === "string" ? application.employmentType : "Full-time",
    statusText: typeof application.statusText === "string" ? application.statusText : "Saved locally",
    nextAction:
      typeof application.nextAction === "string" ? application.nextAction : "Review next step",
    resumeMatch:
      typeof application.resumeMatch === "number" && Number.isFinite(application.resumeMatch)
        ? application.resumeMatch
        : null,
    ...(typeof application.cardMeta === "string" ? { cardMeta: application.cardMeta } : {}),
    ...(typeof application.attention === "boolean" ? { attention: application.attention } : {}),
    ...(typeof application.notes === "string" ? { notes: application.notes } : {}),
    ...(application.workspace && typeof application.workspace === "object"
      ? { workspace: normalizeWorkspace(application.workspace) }
      : {}),
    ...(application.resume && typeof application.resume === "object"
      ? { resume: normalizeResume(application.resume) }
      : {}),
    ...(interviews ? { interviews } : {}),
  };
}

function isStringList(value: unknown): value is readonly string[] {
  return Array.isArray(value) && value.every((item) => typeof item === "string");
}

function normalizeInterview(
  value: unknown,
  index: number,
  applicationCreatedAt: string,
): Interview | null {
  if (!value || typeof value !== "object") return null;
  const interview = value as Record<string, unknown>;
  const rounds = ["HR", "Round 1", "Round 2", "Round 3", "Final"];
  const fallbackDate = /^\d{4}-\d{2}-\d{2}/.test(applicationCreatedAt)
    ? applicationCreatedAt.slice(0, 10)
    : "1970-01-01";
  const date =
    typeof interview.date === "string" &&
    /^\d{4}-\d{2}-\d{2}$/.test(interview.date) &&
    !Number.isNaN(new Date(`${interview.date}T12:00:00`).getTime())
      ? interview.date
      : fallbackDate;
  const round = rounds.includes(interview.round as string)
    ? (interview.round as Interview["round"])
    : "Round 1";
  const status = interview.status === "upcoming" ? "upcoming" : "completed";
  const progress =
    typeof interview.preparationProgress === "number" &&
    Number.isFinite(interview.preparationProgress)
      ? Math.min(100, Math.max(0, interview.preparationProgress))
      : status === "completed" ? 100 : 0;

  return {
    id:
      typeof interview.id === "string"
        ? interview.id
        : `legacy-interview-${index}-${date}-${round.toLowerCase().replace(" ", "-")}`,
    round,
    date,
    time:
      typeof interview.time === "string"
        ? interview.time
        : status === "upcoming" ? "09:00" : "",
    status,
    interviewer: typeof interview.interviewer === "string" ? interview.interviewer : "",
    questions: isStringList(interview.questions) ? interview.questions : [],
    wentWell: isStringList(interview.wentWell) ? interview.wentWell : [],
    needsImprovement: isStringList(interview.needsImprovement)
      ? interview.needsImprovement
      : [],
    reflection: typeof interview.reflection === "string" ? interview.reflection : "",
    nextAction: typeof interview.nextAction === "string" ? interview.nextAction : "",
    preparationTopics: isStringList(interview.preparationTopics)
      ? interview.preparationTopics
      : [],
    preparationProgress: progress,
  };
}

function normalizeResume(value: object): ApplicationResume {
  const resume = value as Record<string, unknown>;
  const history = Array.isArray(resume.history)
    ? resume.history.flatMap((item) => {
      if (!item || typeof item !== "object") return [];
      const historyItem = item as Record<string, unknown>;
      if (typeof historyItem.version !== "string") return [];
      const validStatuses: ApplicationResume["history"][number]["status"][] = [
        "Current",
        "Used for product roles",
        "Original",
      ];
      return [{
        version: historyItem.version,
        focus: typeof historyItem.focus === "string" ? historyItem.focus : "General",
        date: typeof historyItem.date === "string" ? historyItem.date : "Date not recorded",
        status: validStatuses.includes(historyItem.status as typeof validStatuses[number])
          ? (historyItem.status as typeof validStatuses[number])
          : "Original",
      }];
    })
    : [];

  return {
    fileName: typeof resume.fileName === "string" ? resume.fileName : "Resume record",
    version: typeof resume.version === "string" ? resume.version : "Unversioned",
    focus: typeof resume.focus === "string" ? resume.focus : "General",
    added: typeof resume.added === "string" ? resume.added : "Date not recorded",
    strongEmphasis: isStringList(resume.strongEmphasis) ? resume.strongEmphasis : [],
    reducedEmphasis: isStringList(resume.reducedEmphasis) ? resume.reducedEmphasis : [],
    personalNote: typeof resume.personalNote === "string" ? resume.personalNote : "",
    notes: isStringList(resume.notes) ? resume.notes : [],
    history,
  };
}

function normalizeWorkspace(value: object): Partial<ApplicationWorkspace> {
  const workspace = value as Record<string, unknown>;
  const stringFields = ["actionTitle", "actionTime", "actionDescription", "roleDescription", "insight"];
  const listFields = ["strongAreas", "areasToStrengthen", "requirements", "notes"];
  const normalized: Record<string, unknown> = {};
  stringFields.forEach((field) => {
    if (typeof workspace[field] === "string") normalized[field] = workspace[field];
  });
  listFields.forEach((field) => {
    if (isStringList(workspace[field])) normalized[field] = workspace[field];
  });
  if (typeof workspace.fitScore === "number" && Number.isFinite(workspace.fitScore)) {
    normalized.fitScore = workspace.fitScore;
  }
  if (workspace.journeyDates && typeof workspace.journeyDates === "object") {
    normalized.journeyDates = Object.fromEntries(
      Object.entries(workspace.journeyDates as Record<string, unknown>).filter(
        ([stage, date]) => applicationStages.includes(stage as ApplicationStage) && typeof date === "string",
      ),
    );
  }
  return normalized;
}

function readApplicationsFromStorage(): Application[] {
  if (typeof window === "undefined") return [];

  try {
    const stored = JSON.parse(window.localStorage.getItem(STORAGE_KEY) ?? "[]") as unknown;
    return Array.isArray(stored)
      ? stored.map(normalizeStoredApplication)
          .filter((application): application is Application => application !== null)
      : [];
  } catch {
    return [];
  }
}

export function getStoredApplicationsSnapshot(): readonly Application[] {
  if (storedApplicationsCache === null) {
    storedApplicationsCache = readApplicationsFromStorage();
  }
  return storedApplicationsCache;
}

export function getServerApplicationsSnapshot(): readonly Application[] {
  return emptyApplications;
}

export function subscribeToStoredApplications(onStoreChange: () => void) {
  function handleStorage(event: StorageEvent) {
    if (event.key !== STORAGE_KEY) return;
    storedApplicationsCache = readApplicationsFromStorage();
    onStoreChange();
  }

  window.addEventListener("storage", handleStorage);
  window.addEventListener(STORAGE_EVENT, onStoreChange);
  return () => {
    window.removeEventListener("storage", handleStorage);
    window.removeEventListener(STORAGE_EVENT, onStoreChange);
  };
}

export function readStoredApplications(): Application[] {
  return [...getStoredApplicationsSnapshot()];
}

export function writeStoredApplications(applications: readonly Application[]) {
  storedApplicationsCache = [...applications];
  try {
    window.localStorage.setItem(STORAGE_KEY, JSON.stringify(applications));
  } catch {
    // Keep the current session usable when browser storage is unavailable.
  }
  window.dispatchEvent(new Event(STORAGE_EVENT));
}

export function mergeStoredApplicationOverrides(
  baseApplications: readonly Application[],
  storedApplications: readonly Application[],
): Application[] {
  const baseIds = new Set(baseApplications.map(({ id }) => id));
  const overrides = new Map(storedApplications.map((application) => [application.id, application]));

  return [
    ...baseApplications.map((application) => {
      const override = overrides.get(application.id);
      return override ? { ...application, ...override } : application;
    }),
    ...storedApplications.filter((application) => !baseIds.has(application.id)),
  ];
}

export function updateStoredApplication(application: Application) {
  const storedApplications = readStoredApplications();
  const existingIndex = storedApplications.findIndex(({ id }) => id === application.id);

  if (existingIndex === -1) {
    writeStoredApplications([...storedApplications, application]);
    return;
  }

  const updatedApplications = [...storedApplications];
  updatedApplications[existingIndex] = application;
  writeStoredApplications(updatedApplications);
}

function createId() {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }

  return `${Date.now()}-${Math.random().toString(36).slice(2, 10)}`;
}

function slugify(value: string) {
  return value
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "")
    .slice(0, 56);
}

export function createApplication(input: NewApplicationInput): Application {
  const id = createId();
  const slugBase = slugify(`${input.company}-${input.role}`) || "application";
  const nextAction = input.nextAction?.trim() || "Review the next step";

  return {
    id,
    slug: `${slugBase}-${id.slice(0, 8)}`,
    createdAt: new Date().toISOString(),
    company: input.company.trim(),
    role: input.role.trim(),
    location: input.location.trim() || "Location not set",
    employmentType: input.employmentType,
    stage: input.stage,
    statusText: "Added today",
    nextAction,
    notes: input.notes?.trim() || undefined,
    resumeMatch: null,
  };
}
