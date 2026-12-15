export type ProjectStatus = 'demo-ready' | 'in-development' | 'coming-soon' | 'storefront-developed';

export interface ProjectMedia {
  readonly logo?: string;
  readonly cover?: string;
  readonly screenshots?: readonly { readonly src: string; readonly alt: string }[];
  readonly demoVideo?: string;
}

export interface Project {
  readonly id: string;
  readonly name: string;
  readonly category: string;
  readonly status: ProjectStatus;
  readonly statusLabel: string;
  readonly description: string;
  readonly technologies: {
    readonly demonstrated: readonly string[];
    readonly planned: readonly string[];
  };
  readonly media: ProjectMedia;
  readonly links: { readonly github?: string; readonly live?: string };
  readonly source: string;
}

export interface SkillGroup {
  readonly label: string;
  readonly level: 'demonstrated' | 'academic' | 'exposure' | 'learning';
  readonly items: readonly string[];
}

export interface Education {
  readonly institution: string;
  readonly qualification: string;
  readonly specialization?: string;
  readonly period: string;
  readonly expected?: boolean;
  readonly result?: string;
}

export interface Certification {
  readonly title: string;
  readonly provider: string;
  readonly awarded: string;
  readonly credentialId: string;
  readonly credentialUrl: string;
}

export interface PortfolioContent {
  readonly identity: {
    readonly brand: string;
    readonly name: string;
    readonly location: string;
    readonly email: string;
    readonly github: string;
    readonly linkedin: string;
    readonly summary: string;
    readonly seeking: readonly string[];
  };
  readonly resume: { readonly url: string; readonly filename: string };
  readonly navigation: readonly { readonly label: string; readonly href: `#${string}` }[];
  readonly projects: readonly Project[];
  readonly skills: readonly SkillGroup[];
  readonly experience: readonly {
    readonly organization: string;
    readonly role: string;
    readonly start: string;
    readonly end: string;
    readonly highlights: readonly string[];
  }[];
  readonly education: readonly Education[];
  readonly certifications: readonly Certification[];
  readonly languages: readonly string[];
}
