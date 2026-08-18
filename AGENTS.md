# CareerPilot

CareerPilot is a premium personal AI job-search copilot created by OFZ.

## Product principle

The core entity is a Job Application.

Resume tailoring, company research, interview preparation, interview reflection and career intelligence should all exist in the context of the user's job search.

Do not turn the product into a collection of disconnected AI tools.

## MVP structure

Only three primary product areas:

1. Overview
2. Applications
3. Job Detail

Do not add new primary navigation items unless explicitly requested.

## Resume MVP rule

CareerPilot MVP does NOT automatically rewrite resumes with AI.

The Resume feature is focused on:

- resume version management
- recording which resume was used for each application
- uploading/replacing a resume version
- personal notes about resume improvements
- lightweight job-fit information when available

Do not introduce AI resume rewriting, resume generation, or automatic resume editing unless explicitly requested later.

Company Research and Interview Memory remain future intelligent features.

## Creator

CareerPilot is created and owned by OFZ.

Use OFZ consistently instead of generic names such as Alex, John Doe, or User.

Branding may subtly use:
CareerPilot
by OFZ

The creator identity should feel tasteful and understated.

## Visual identity

CareerPilot uses a distinctive Cute Pink Productivity aesthetic.

The product should feel:

- soft
- warm
- cute
- charming
- polished
- calm
- premium
- professional enough for a major tech-company interview portfolio

The visual identity should feel recognizable as CareerPilot rather than a generic SaaS dashboard.

### Core palette

App background:
#FFF8FA

Surface:
#FFFFFF

Soft pink surface:
#FFF0F4

Primary pink:
#E86A92

Primary hover:
#DC557F

Soft accent:
#F8C8D8

Light accent:
#FDE3EB

Border:
#F1D8E0

Primary text:
#33282C

Secondary text:
#806D74

Pink should remain the dominant brand color.

Avoid:
- neon pink
- hot pink
- heavy gradients
- generic purple AI aesthetics
- rainbow interfaces
- cold blue enterprise styling
- glassmorphism

## UI style

Use:
- generous whitespace
- excellent typography
- soft rounded corners
- subtle pink borders
- extremely soft shadows
- compact information density
- polished hover states
- restrained animations

Do not put everything inside cards.

Use hierarchy, typography and whitespace before adding containers.

## Icons

Use Lucide icons when icons are needed.

Icons should:
- primarily use rose/pink tones
- feel soft and consistent
- occasionally sit inside small pale-pink rounded containers

Do not use emoji as functional icons.

Small decorative motifs such as hearts, sparkles or stars may be used very selectively.

The UI must remain professional rather than childish.

## Engineering

- TypeScript strictness
- avoid any unless necessary
- prefer Server Components where appropriate
- minimize client components
- avoid premature abstractions
- do not install dependencies without clear value
- do not rewrite unrelated files
- keep components reasonably small

## Workflow

For every development task:

1. Inspect only relevant files.
2. Make the smallest coherent implementation.
3. Run lint.
4. Run TypeScript checks or build.
5. Fix errors before stopping.

Do not provide long explanations unless requested.
Do not repeatedly summarize the whole project.

<!-- BEGIN:nextjs-agent-rules -->

# This is NOT the Next.js you know

This version has breaking changes — APIs, conventions, and file structure may all differ from your training data. Read the relevant guide in `node_modules/next/dist/docs/` (resolved from this file's directory; in monorepos the `next` package may not be visible from the repo root) before writing any code. Heed deprecation notices.

This block is written and re-added by `next dev` — verify at `node_modules/next/dist/server/lib/generate-agent-files.js`. Removing it from a diff only re-creates the uncommitted change; committing it with your work keeps the tree clean.

<!-- END:nextjs-agent-rules -->
