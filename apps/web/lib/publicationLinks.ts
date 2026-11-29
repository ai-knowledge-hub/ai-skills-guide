import { familySites } from "@/lib/brand";
import type { ModuleKey } from "@/lib/registry";

export type CompanionResource = {
  module: ModuleKey;
  id: string;
  context: string;
  version?: string;
};

export type CompanionGuide = {
  site: "publication" | "harness";
  showOnHome?: boolean;
  path: string;
  title: string;
  topic: string;
  summary: string;
  review: { reviewedAt: string; source: string };
  resources: readonly CompanionResource[];
};

// Maintainer-curated reading relationships; each records its own review date.
// Detail-only additions keep the homepage’s four featured examples concise.
// These are editorial connections, independent of runtime readiness/version notes.
// The Harness companion was reviewed against its current page on 12 November.
// Keep release-specific examples pinned; a reading link is not execution evidence.
export const companionGuides: readonly CompanionGuide[] = [
  {
    site: "publication",
    path: "/library/agent-architect-playbook-building-ai-skills-marketing-adtech/",
    title: "The Agent Architect’s Playbook: Designing Marketing Work and Reusable Skills",
    topic: "Design the workflow",
    summary: "Define the outcome, evidence and procedure. Explore a weekly-review skill and a scorecard for assessing its outputs.",
    review: { reviewedAt: "2026-11-01", source: "https://ai-knowledge-hub.org/library/agent-architect-playbook-building-ai-skills-marketing-adtech/" },
    resources: [
      { module: "skills", id: "marketing/meta-google-weekly-performance-review", context: "A paid-media review procedure to adapt alongside the guide’s weekly-reporting example." },
      { module: "skills", id: "marketing/ai-output-eval-scorecard", context: "A framework for reviewing the accuracy, clarity and usefulness of generated work." }
    ]
  },
  {
    site: "publication",
    path: "/library/muscles-of-the-machine-tools-mcp-cli-first-principles-marketing/",
    title: "The Muscles of the Machine: Designing the Marketing Agent’s Tool Layer",
    topic: "Connect the tools",
    summary: "Make data access explicit and bounded. Inspect two read-only MCP implementations with their own setup requirements.",
    review: { reviewedAt: "2026-11-01", source: "https://ai-knowledge-hub.org/library/muscles-of-the-machine-tools-mcp-cli-first-principles-marketing/" },
    resources: [
      { module: "tools", id: "analytics/ga4-mcp-connector", context: "A related implementation of scoped, bounded analytics reporting; it is not the guide’s illustrative marketing-report command." },
      { module: "tools", id: "warehouse/bigquery-mcp-query-runner", context: "A related query implementation with explicit scope, parameters and cost limits; deployment needs separate configuration." }
    ]
  },
  {
    site: "publication",
    path: "/library/building-secure-marketing-agents-ad-platform-authentication-architecture/",
    title: "Secure Marketing Agents: A Reference Architecture for DV360 and Google Ads Automation",
    topic: "Bound the authority",
    summary: "Separate proposals, permission and execution. These skills and the executor are named companions in the article.",
    review: { reviewedAt: "2026-11-01", source: "https://ai-knowledge-hub.org/library/building-secure-marketing-agents-ad-platform-authentication-architecture/" },
    resources: [
      { module: "skills", id: "security/ad-platform-agent-auth-review", context: "Review credential handling, account scope and the separation of read and write access." },
      { module: "skills", id: "agentops/ad-platform-policy-gate-designer", context: "Specify approval responsibilities, action limits, deny rules and audit evidence." },
      { module: "tools", id: "adtech/ad-platform-executor-template", context: "Inspect the executor’s grant checks, state preconditions and receipts. Reading the architecture does not authorize live changes." }
    ]
  },
  {
    site: "harness",
    path: "/learn/ai-engineering/verify-small-code-change",
    title: "Verify a small code change with an agent",
    topic: "Verify a code change",
    summary: "Plan a small repair, check broken and working inputs, and record the evidence before accepting the change.",
    review: { reviewedAt: "2026-11-12", source: "https://harness.ai-knowledge-hub.org/learn/ai-engineering/verify-small-code-change" },
    resources: [
      { module: "plugins", id: "engineering/code-maintenance-plugin", version: "0.2.0", context: "Use the guide’s before-and-after checks to review a repair. Its Code Maintenance 0.2.0 example prints a plan; it does not run the checks or authorize a merge." }
    ]
  },
  {
    site: "publication",
    showOnHome: false,
    path: "/library/anti-slop-marketing-stack-brand-distinctiveness-ai/",
    title: "The Anti-Slop Marketing Stack: How Brands Stay Distinct When Everyone Has AI",
    topic: "Review creative work",
    summary: "Use the essay’s account of brand distinctiveness to inform an audit of creative decisions, review standards and reusable context.",
    review: {
      reviewedAt: "2026-11-29",
      source: "https://ai-knowledge-hub.org/library/anti-slop-marketing-stack-brand-distinctiveness-ai/"
    },
    resources: [
      {
        module: "skills",
        id: "marketing/creative-operating-system-audit",
        context: "Use the essay’s account of brand distinctiveness to inform an audit of creative decisions, review standards and reusable context."
      }
    ]
  },
  {
    site: "publication",
    showOnHome: false,
    path: "/library/geometry-of-intention-llms-human-goals-marketing/",
    title: "The Geometry of Intention: What Behavior Can Tell Us About Human Goals",
    topic: "Map the task",
    summary: "Explore the difference between observed behavior and inferred goals before defining tasks, evidence and human decisions.",
    review: {
      reviewedAt: "2026-11-29",
      source: "https://ai-knowledge-hub.org/library/geometry-of-intention-llms-human-goals-marketing/"
    },
    resources: [
      {
        module: "skills",
        id: "marketing/task-map-designer",
        context: "Explore the difference between observed behavior and inferred goals before defining tasks, evidence and human decisions."
      }
    ]
  },
  {
    site: "publication",
    showOnHome: false,
    path: "/library/distribution-not-moat-growth-playbook-gpt-ads-era/",
    title: "Distribution Alone Is Not a Moat: The Growth Playbook for the GPT Ads Era",
    topic: "Plan lifecycle experiments",
    summary: "Consider how distribution, customer value and retention shape the questions a lifecycle experiment should test.",
    review: {
      reviewedAt: "2026-11-29",
      source: "https://ai-knowledge-hub.org/library/distribution-not-moat-growth-playbook-gpt-ads-era/"
    },
    resources: [
      {
        module: "skills",
        id: "marketing/lifecycle-experiment-planner",
        context: "Consider how distribution, customer value and retention shape the questions a lifecycle experiment should test."
      }
    ]
  },
  {
    site: "publication",
    showOnHome: false,
    path: "/library/agentic-commerce-readiness-stack-discoverability-control-plane/",
    title: "The Agentic Commerce Readiness Stack: From Product Discovery to Authorized Action",
    topic: "Review the control plane",
    summary: "Trace the move from product discovery to authorized action, then review the permissions, state and evidence around your agent.",
    review: {
      reviewedAt: "2026-11-29",
      source: "https://ai-knowledge-hub.org/library/agentic-commerce-readiness-stack-discoverability-control-plane/"
    },
    resources: [
      {
        module: "skills",
        id: "agentops/agent-control-plane-review",
        context: "Trace the move from product discovery to authorized action, then review the permissions, state and evidence around your agent."
      }
    ]
  },
  {
    site: "publication",
    showOnHome: false,
    path: "/library/who-owns-pixel-chatgpt-repricing-advertising/",
    title: "Who Owns the Pixel? ChatGPT and the Repricing of Advertising",
    topic: "Review advertising signals",
    summary: "Explore how control of conversion signals shapes reporting and incentives before mapping signal ownership and independent evidence.",
    review: {
      reviewedAt: "2026-11-29",
      source: "https://ai-knowledge-hub.org/library/who-owns-pixel-chatgpt-repricing-advertising/"
    },
    resources: [
      {
        module: "skills",
        id: "adtech/advertising-signal-ownership-auditor",
        context: "Explore how control of conversion signals shapes reporting and incentives before mapping signal ownership and independent evidence."
      }
    ]
  },
  {
    site: "publication",
    showOnHome: false,
    path: "/library/agent-maintenance-security-harness/",
    title: "The Code Agent's Playbook: Maintenance, Security, and Controlled Improvement",
    topic: "Review a code-maintenance plan",
    summary: "Read about bounded maintenance, security review and independent validation alongside the 0.2.0 planning example. The plugin prints a plan; it does not execute repairs or verification.",
    review: {
      reviewedAt: "2026-11-29",
      source: "https://ai-knowledge-hub.org/library/agent-maintenance-security-harness/"
    },
    resources: [
      {
        module: "plugins",
        id: "engineering/code-maintenance-plugin",
        context: "Read about bounded maintenance, security review and independent validation alongside the 0.2.0 planning example. The plugin prints a plan; it does not execute repairs or verification.",
        version: "0.2.0"
      }
    ]
  }
];

export function companionGuideUrl(guide: Pick<CompanionGuide, "site" | "path">) {
  return new URL(guide.path, familySites[guide.site].url).href;
}

export function companionResourceHref(resource: Pick<CompanionResource, "module" | "id">) {
  return `/${resource.module === "tools" ? "tools-mcp" : resource.module}/${resource.id}`;
}

export function matchesCompanionResource(resource: CompanionResource, module: ModuleKey, id: string, version: string) {
  return resource.module === module && resource.id === id && (resource.version === undefined || resource.version === version);
}

export function relatedGuidesForResource(module: ModuleKey, id: string, version: string) {
  return companionGuides.flatMap(guide => {
    const resource = guide.resources.find(resource => matchesCompanionResource(resource, module, id, version));
    return resource ? [{ ...guide, context: resource.context }] : [];
  });
}
