export interface SocialLink {
  id: string;
  href: string;
  target?: string;
  rel?: string;
}

export const socialLinks: SocialLink[] = [
  {
    id: "linkedin",
    href: "https://www.linkedin.com/in/codebyjean/",
    target: "_blank",
    rel: "noopener noreferrer",
  },
  {
    id: "github",
    href: "https://github.com/codebyjean",
    target: "_blank",
    rel: "noopener noreferrer",
  },
  {
    id: "getonboard",
    href: "https://www.getonbrd.com/p/jean-rodriguez-4634",
    target: "_blank",
    rel: "noopener noreferrer",
  },
  {
    id: "email",
    href: "mailto:codebyjean@gmail.com",
  },
];
