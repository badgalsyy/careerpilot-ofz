export type ApplicationStage =
  | "Saved"
  | "Applied"
  | "HR"
  | "Round 1"
  | "Round 2"
  | "Final"
  | "Offer"
  | "Rejected";

export type Application = {
  id: string;
  slug: string;
  createdAt: string;
  company: string;
  role: string;
  stage: ApplicationStage;
  location: string;
  employmentType: string;
  statusText: string;
  nextAction: string;
  resumeMatch: number | null;
  cardMeta?: string;
  attention?: boolean;
  notes?: string;
  workspace?: Partial<ApplicationWorkspace>;
  resume?: ApplicationResume;
  interviews?: readonly Interview[];
};

export type InterviewRound = "HR" | "Round 1" | "Round 2" | "Round 3" | "Final";

export type Interview = {
  id: string;
  round: InterviewRound;
  date: string;
  time: string;
  status: "upcoming" | "completed";
  interviewer: string;
  questions: readonly string[];
  wentWell: readonly string[];
  needsImprovement: readonly string[];
  reflection: string;
  nextAction: string;
  preparationTopics: readonly string[];
  preparationProgress: number;
};

export type ResumeVersion = {
  version: string;
  focus: string;
  date: string;
  status: "Current" | "Used for product roles" | "Original";
};

export type ApplicationResume = {
  fileName: string;
  version: string;
  focus: string;
  added: string;
  strongEmphasis: readonly string[];
  reducedEmphasis: readonly string[];
  personalNote: string;
  notes: readonly string[];
  history: readonly ResumeVersion[];
};

export type ApplicationWorkspace = {
  actionTitle: string;
  actionTime?: string;
  actionDescription: string;
  journeyDates: Partial<Record<ApplicationStage, string>>;
  fitScore: number;
  strongAreas: readonly string[];
  areasToStrengthen: readonly string[];
  roleDescription: string;
  requirements: readonly string[];
  notes: readonly string[];
  insight: string;
};

const seedApplications = [
  {
    id: "anthropic-pm-claude",
    slug: "anthropic-product-manager-claude",
    company: "Anthropic",
    role: "Product Manager, Claude",
    stage: "Saved",
    location: "San Francisco",
    employmentType: "Full-time",
    statusText: "Saved yesterday",
    nextAction: "Review role and decide whether to apply",
    resumeMatch: 91,
    cardMeta: "Resume match 91%",
    workspace: {
      fitScore: 91,
      strongAreas: ["AI Research", "Product Thinking", "Technical Fluency", "Responsible AI"],
      areasToStrengthen: ["Enterprise Adoption", "Developer Platforms"],
      roleDescription: "Anthropic is looking for a product leader to shape thoughtful, useful experiences around Claude.",
      requirements: ["AI product strategy", "Customer insight", "Technical collaboration", "Responsible product judgment", "Clear communication"],
      notes: ["Review how Claude serves both individual and enterprise workflows."],
      insight: "Responsible AI product judgment is the strongest theme to bring into this application.",
    },
  },
  {
    id: "perplexity-ai-pm",
    slug: "perplexity-ai-product-manager",
    company: "Perplexity",
    role: "AI Product Manager",
    stage: "Saved",
    location: "Palo Alto",
    employmentType: "Full-time",
    statusText: "Saved 2d ago",
    nextAction: "Review role and decide whether to apply",
    resumeMatch: 84,
    cardMeta: "Resume match 84%",
  },
  {
    id: "ant-group-ai-strategy",
    slug: "ant-group-ai-strategy",
    company: "Ant Group",
    role: "AI Strategy",
    stage: "Applied",
    location: "Hangzhou",
    employmentType: "Full-time",
    statusText: "Applied 3d ago",
    nextAction: "Wait for recruiter response",
    resumeMatch: 86,
    cardMeta: "Resume match 86%",
  },
  {
    id: "alibaba-ai-pm",
    slug: "alibaba-ai-product-manager",
    company: "Alibaba",
    role: "AI Product Manager",
    stage: "Applied",
    location: "Hangzhou",
    employmentType: "Full-time",
    statusText: "Follow-up due",
    nextAction: "Follow up by Friday",
    resumeMatch: null,
    cardMeta: "Due Friday",
    attention: true,
  },
  {
    id: "meituan-product-strategy",
    slug: "meituan-product-strategy",
    company: "Meituan",
    role: "Product Strategy",
    stage: "Applied",
    location: "Singapore",
    employmentType: "Full-time",
    statusText: "Applied 1w ago",
    nextAction: "Wait for recruiter response",
    resumeMatch: null,
  },
  {
    id: "tencent-ai-pm",
    slug: "tencent-ai-product-manager",
    company: "Tencent",
    role: "AI Product Manager",
    stage: "HR",
    location: "Shenzhen",
    employmentType: "Full-time",
    statusText: "HR screen Thursday",
    nextAction: "HR screen Thursday",
    resumeMatch: null,
    cardMeta: "Next step confirmed",
  },
  {
    id: "xiaohongshu-pm-ai",
    slug: "xiaohongshu-product-manager-ai",
    company: "Xiaohongshu",
    role: "Product Manager, AI",
    stage: "HR",
    location: "Shanghai",
    employmentType: "Full-time",
    statusText: "Recruiter replied today",
    nextAction: "Reply to recruiter",
    resumeMatch: null,
  },
  {
    id: "openai-pm-ai",
    slug: "openai-product-manager-ai",
    company: "OpenAI",
    role: "Product Manager, AI",
    stage: "Round 1",
    location: "San Francisco",
    employmentType: "Full-time",
    statusText: "Interview Friday",
    nextAction: "Prepare for interview Friday",
    resumeMatch: null,
    cardMeta: "Prep 78% complete",
    resume: {
      fileName: "OFZ_AI_Product_v3.pdf",
      version: "v3",
      focus: "AI Product",
      added: "Jul 28",
      strongEmphasis: ["AI product strategy", "Technical collaboration", "Responsible AI"],
      reducedEmphasis: ["academic detail", "unrelated research"],
      personalNote: "Selected for technically demanding AI product roles.",
      notes: ["Keep the product judgment examples prominent."],
      history: [
        { version: "v3", focus: "AI Product", date: "Jul 28", status: "Current" },
        { version: "v2", focus: "General Product", date: "Jul 12", status: "Used for product roles" },
        { version: "v1", focus: "Academic / Research", date: "May 20", status: "Original" },
      ],
    },
    workspace: {
      fitScore: 88,
      strongAreas: ["AI Research", "Product Strategy", "Technical Fluency", "User Empathy"],
      areasToStrengthen: ["Platform Scale", "Developer Ecosystems"],
      roleDescription: "OpenAI is looking for a Product Manager to turn advanced AI capabilities into useful, reliable products.",
      requirements: ["AI product understanding", "Product strategy", "Technical collaboration", "User-centered execution", "Strong communication"],
      notes: ["Prepare one clear example of turning ambiguous AI capabilities into a focused product experience."],
      insight: "A crisp story about product judgment under technical uncertainty will be especially valuable for Round 1.",
    },
  },
  {
    id: "bytedance-ai-platform-pm",
    slug: "bytedance-ai-platform-pm",
    company: "ByteDance",
    role: "AI Platform PM",
    stage: "Round 1",
    location: "Singapore",
    employmentType: "Full-time",
    statusText: "Interviewed yesterday",
    nextAction: "Add Round 1 interview notes",
    resumeMatch: null,
  },
  {
    id: "bytedance-ai-pm",
    slug: "bytedance-ai-product-manager",
    company: "ByteDance",
    role: "AI Product Manager",
    stage: "Round 2",
    location: "Beijing",
    employmentType: "Full-time",
    statusText: "Interview tomorrow",
    nextAction: "Interview tomorrow · 14:00",
    resumeMatch: 82,
    cardMeta: "Tomorrow · 14:00",
    attention: true,
    interviews: [
      {
        id: "bytedance-round-2-upcoming",
        round: "Round 2",
        date: "2026-08-18",
        time: "14:00",
        status: "upcoming",
        interviewer: "",
        questions: [],
        wentWell: [],
        needsImprovement: [],
        reflection: "",
        nextAction: "",
        preparationTopics: [
          "Metrics & Growth",
          "AI Agent product design",
          "Product strategy",
          "Experimentation",
        ],
        preparationProgress: 78,
      },
      {
        id: "bytedance-round-1-completed",
        round: "Round 1",
        date: "2026-08-14",
        time: "",
        status: "completed",
        interviewer: "",
        questions: [
          "How do you define a North Star Metric?",
          "How would you design an AI Agent product?",
          "Tell me about a product or research project you led.",
        ],
        wentWell: ["AI product thinking", "Project storytelling"],
        needsImprovement: ["Metrics & Growth"],
        reflection: "I explained the AI product case clearly, but my metrics answer lacked concrete examples.",
        nextAction: "Prepare two metric-driven product cases before Round 2.",
        preparationTopics: [],
        preparationProgress: 100,
      },
    ],
    resume: {
      fileName: "OFZ_AI_Product_v3.pdf",
      version: "v3",
      focus: "AI Product",
      added: "Aug 3",
      strongEmphasis: ["AI product experience", "Machine learning research", "Product thinking"],
      reducedEmphasis: ["academic detail", "unrelated research"],
      personalNote: "Created specifically for AI product roles.",
      notes: [
        "Emphasize AI product experience.",
        "Add stronger metric-driven outcomes.",
        "Keep academic background concise.",
      ],
      history: [
        { version: "v3", focus: "AI Product", date: "Aug 3", status: "Current" },
        { version: "v2", focus: "General Product", date: "Jul 12", status: "Used for product roles" },
        { version: "v1", focus: "Academic / Research", date: "May 20", status: "Original" },
      ],
    },
    workspace: {
      actionTitle: "Round 2 interview",
      actionTime: "Tomorrow · 14:00",
      actionDescription: "Prepare your company context, role-specific stories and likely interview questions.",
      journeyDates: {
        Saved: "Aug 2",
        Applied: "Aug 4",
        HR: "Aug 10",
        "Round 1": "Aug 14",
        "Round 2": "Tomorrow",
      },
      fitScore: 82,
      strongAreas: ["AI Research", "Machine Learning", "Product Thinking", "Research Experience"],
      areasToStrengthen: ["Growth Metrics", "Consumer Products"],
      roleDescription: "ByteDance is looking for an AI Product Manager to help build intelligent product experiences.",
      requirements: ["AI / LLM product understanding", "Product strategy", "Data-driven decision making", "Cross-functional collaboration", "Strong communication"],
      notes: ["Round 1 focused heavily on product metrics and AI agent design.", "Need stronger examples for growth and experimentation."],
      insight: "Metrics & Growth is the topic most worth reviewing before tomorrow.",
    },
  },
  {
    id: "alibaba-cloud-ai-pm",
    slug: "alibaba-cloud-ai-product-manager",
    company: "Alibaba Cloud",
    role: "AI Product Manager",
    stage: "Final",
    location: "Hangzhou",
    employmentType: "Full-time",
    statusText: "Final panel Monday",
    nextAction: "Prepare for final panel Monday",
    resumeMatch: null,
    cardMeta: "3 interviewers",
  },
  {
    id: "xiaomi-product-strategy",
    slug: "xiaomi-product-strategy",
    company: "Xiaomi",
    role: "Product Strategy",
    stage: "Offer",
    location: "Shanghai",
    employmentType: "Full-time",
    statusText: "Offer received today",
    nextAction: "Review offer by Friday",
    resumeMatch: null,
    cardMeta: "Review by Friday",
  },
] satisfies readonly Omit<Application, "createdAt">[];

export const demoApplications: readonly Application[] = seedApplications.map(
  (application, index) => ({
    ...application,
    createdAt: new Date(Date.UTC(2026, 6, 20 + index)).toISOString(),
  }),
);

export const pipelineStages: readonly {
  name: ApplicationStage;
  indicator: string;
}[] = [
  { name: "Saved", indicator: "bg-[#F8C8D8]" },
  { name: "Applied", indicator: "bg-[#F3AEC4]" },
  { name: "HR", indicator: "bg-[#EC93AF]" },
  { name: "Round 1", indicator: "bg-[#E77B9E]" },
  { name: "Round 2", indicator: "bg-[#E86A92]" },
  { name: "Final", indicator: "bg-[#D95783]" },
  { name: "Offer", indicator: "bg-[#C94875]" },
  { name: "Rejected", indicator: "bg-[#B99EA7]" },
];

export const applicationStages = pipelineStages.map(({ name }) => name);

export function getApplicationBySlug(slug: string) {
  return demoApplications.find((application) => application.slug === slug);
}

export function getApplicationsByStage(
  stage: ApplicationStage,
  applications: readonly Application[] = demoApplications,
) {
  return applications.filter((application) => application.stage === stage);
}

const defaultRequirements = [
  "Product strategy",
  "Data-driven decision making",
  "Cross-functional collaboration",
  "Customer understanding",
  "Strong communication",
] as const;

const actionByStage: Record<ApplicationStage, Pick<ApplicationWorkspace, "actionTitle" | "actionDescription">> = {
  Saved: {
    actionTitle: "Review role before applying",
    actionDescription: "Review the role, confirm the fit and decide whether this opportunity belongs in your active pipeline.",
  },
  Applied: {
    actionTitle: "Wait for recruiter response",
    actionDescription: "Keep the role context close and be ready with a concise introduction if the recruiter reaches out.",
  },
  HR: {
    actionTitle: "Prepare for HR screen",
    actionDescription: "Review your motivation, career story, availability and the questions you want to ask the recruiter.",
  },
  "Round 1": {
    actionTitle: "Prepare for Round 1",
    actionDescription: "Review the role, select your strongest stories and prepare for likely first-round questions.",
  },
  "Round 2": {
    actionTitle: "Prepare for Round 2",
    actionDescription: "Build on earlier feedback and sharpen the examples most relevant to this round.",
  },
  Final: {
    actionTitle: "Prepare for the final interview",
    actionDescription: "Connect your experience to the team’s highest priorities and prepare thoughtful closing questions.",
  },
  Offer: {
    actionTitle: "Review the offer",
    actionDescription: "Review the full package, clarify open questions and decide on your response timeline.",
  },
  Rejected: {
    actionTitle: "Reflect and close the loop",
    actionDescription: "Capture anything useful from the process, then keep your attention on the next opportunity.",
  },
};

export function getApplicationWorkspace(application: Application): ApplicationWorkspace {
  const stageAction = actionByStage[application.stage];
  const defaults: ApplicationWorkspace = {
    ...stageAction,
    actionTime: application.statusText,
    journeyDates: { [application.stage]: application.statusText },
    fitScore: application.resumeMatch ?? 78,
    strongAreas: application.role.toLowerCase().includes("ai")
      ? ["AI Product Thinking", "Research Experience", "Product Strategy"]
      : ["Product Thinking", "Strategic Analysis", "Cross-functional Work"],
    areasToStrengthen: ["Role-specific Metrics", "Industry Context"],
    roleDescription: `${application.company} is looking for a ${application.role} to help shape focused products and deliver meaningful customer outcomes.`,
    requirements: defaultRequirements,
    notes: application.notes ? [application.notes] : [],
    insight: `The clearest next step is to connect OFZ’s strongest experience to the priorities of this ${application.role} role.`,
  };

  return { ...defaults, ...application.workspace };
}
