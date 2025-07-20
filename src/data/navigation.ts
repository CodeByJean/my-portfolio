interface NavigationItem {
    href: string;
    text: string;
    class?: string;
}

export const navigation: NavigationItem[] = [
    {
        href: "#home",
        text: "Inicio",
        class: ""
    },
    {
        href: "#experience",
        text: "Experiencia",
        class: ""
    },
    {
        href: "#about",
        text: "Sobre mí",
        class: ""
    },
    {
        href: "#projects",
        text: "Proyectos",
        class: ""
    }
];
