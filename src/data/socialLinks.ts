export interface SocialLink {
    id: string;
    href: string;
    icon: string;
    label: string;
    title: string;
    ariaLabel: string;
    target?: string;
    rel?: string;
}

export const socialLinks: SocialLink[] = [
    {
        id: "linkedin",
        href: "https://www.linkedin.com/in/codebyjean/",
        icon: "linkedin",
        label: "LinkedIn",
        title: "Visitar mi perfil de LinkedIn",
        ariaLabel: "Perfil de LinkedIn (se abre en una nueva pestaña)",
        target: "_blank",
        rel: "noopener noreferrer"
    },
    {
        id: "github",
        href: "https://github.com/codebyjean",
        icon: "github",
        label: "GitHub",
        title: "Ver mis proyectos en GitHub",
        ariaLabel: "Perfil de GitHub (se abre en una nueva pestaña)",
        target: "_blank",
        rel: "noopener noreferrer"
    },
    {
        id: "discord",
        href: "https://discord.com/users/codebyjean",
        icon: "discord",
        label: "Discord",
        title: "Conéctate conmigo en Discord",
        ariaLabel: "Perfil de Discord (se abre en una nueva pestaña)",
        target: "_blank",
        rel: "noopener noreferrer"
    },
    {
        id: "email",
        href: "mailto:jean@codebyjean.com",
        icon: "email",
        label: "Email",
        title: "Enviar correo electrónico",
        ariaLabel: "Enviar correo electrónico a jean@codebyjean.com"
    }
];
