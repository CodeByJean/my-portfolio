export interface Project {
    name: string;
    description: string;
    tags: string[];
    live: string;
    source: string;
    image: string;
}

export const projects: Project[] = [
    {
        name: "Project 1",
        description: "Description of project 1",
        tags: ["Tag 1", "Tag 2"],
        live: "https://project1.com",
        source: "https://github.com/project1",
        image: "https://picsum.photos/id/1015/384/216",
    },
    {
        name: "Project 2",
        description: "Description of project 2",
        tags: ["Tag 3", "Tag 4"],
        live: "https://project2.com",
        source: "https://github.com/project2",
        image: "https://picsum.photos/id/1015/384/216",
    },
    {
        name: "Project 3",
        description: "Description of project 3",
        tags: ["Tag 5", "Tag 6"],
        live: "https://project3.com",
        source: "https://github.com/project3",
        image: "https://picsum.photos/id/1015/384/216",
    },
    {
        name: "Project 4",
        description: "Description of project 4",
        tags: ["Tag 5", "Tag 6"],
        live: "https://project4.com",
        source: "https://github.com/project4",
        image: "https://picsum.photos/id/1015/380/216",
    },
];
