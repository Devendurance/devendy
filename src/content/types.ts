export type Publication = "draft" | "listed" | "published";
export type VerificationStatus = "unverified" | "partial" | "verified";

export type EvidenceItem = {
  label: string;
  href?: string;
  note?: string;
  verification: VerificationStatus;
};

export type ProjectImageAsset = {
  src: string;
  alt: string;
  width: number;
  height: number;
  verification: VerificationStatus;
};

export type ProjectVisual = ProjectImageAsset & {
  focalPosition?: string;
  fullPage?: ProjectImageAsset;
};

export type ProjectLink = {
  label: string;
  href: string;
  kind: "live" | "repo" | "reference";
  verification: VerificationStatus;
};

export type ProjectAward = {
  kind: "hackathon-winner";
  label: string;
  proofUrl: string;
  verification: VerificationStatus;
};

export type CaseStudySection = {
  title: string;
  body: string;
  annotation?: string;
};

export type Project = {
  slug: string;
  title: string;
  featured: boolean;
  featuredOrder?: number;
  publication: Publication;
  status?: string;
  year?: string;
  oneLiner?: string;
  summary?: string;
  role?: string;
  domains: string[];
  ecosystems: string[];
  stack: string[];
  evidence: EvidenceItem[];
  featuredVisual?: ProjectVisual;
  archiveVisuals?: ProjectVisual[];
  links: ProjectLink[];
  metrics: { label: string; value: string; source?: string }[];
  awards: ProjectAward[];
  caseStudy?: {
    context?: CaseStudySection;
    problem?: CaseStudySection;
    built?: CaseStudySection;
    architecture?: CaseStudySection;
    decisions?: CaseStudySection;
    broke?: CaseStudySection;
    verification?: CaseStudySection;
    outcome?: CaseStudySection;
    learned?: CaseStudySection;
  };
  verification: {
    overall: VerificationStatus;
    note?: string;
    fields?: Partial<Record<"oneLiner" | "summary" | "domains" | "stack" | "featuredVisual" | "archiveVisuals", VerificationStatus>>;
  };
};

export type ContributionType = "tutorial" | "review" | "build-log" | "game" | "ai-generation" | "oss";
export type ContributionPreviewKind = "embed" | "post-media" | "page-capture";

export type ContributionLink = {
  label: string;
  href: string;
  kind: "article" | "game" | "reference";
  verification: VerificationStatus;
};

export type ContributionEmbed = {
  provider: "itch";
  src: string;
  title: string;
  width: number;
  height: number;
  href: string;
  verification: VerificationStatus;
};

export type Contribution = {
  slug: string;
  title: string;
  type: ContributionType;
  year: string;
  status: "draft" | "published";
  summary: string;
  stack: string[];
  links: ContributionLink[];
  visual?: ProjectVisual;
  previewKind?: ContributionPreviewKind;
  embed?: ContributionEmbed;
  verification: VerificationStatus;
};

export type Experience = {
  organization: string;
  relationship: "employee" | "contract" | "ambassador" | "community" | "contributor" | "advisor";
  title: string;
  dates: string;
  summary?: string;
  evidence: EvidenceItem[];
  verification: VerificationStatus;
  published: boolean;
};
