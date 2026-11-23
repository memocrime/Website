// Text Elements

export const TERMINAL_LINES = [
	'> start portfolio v0.1.0',
	'> loading projects ...',
	'> drafting about ...',
	'> mounting gallery ...', 
	'> welcome to my obsession.',
];

const LOREM = 'Lorem ipsum dolor sit amet, consectetur adipiscing elit. Sed do eiusmod tempor incididunt ut labore et dolore magna aliqua.';

// Creating Per Project Image Imports

const images = (slug, count) =>
    Array.from({ length: count }, (_, i) => `/assets/images/${slug}/${i + 1}.webp`);

// Creating per project texts

const TEXTS = {

    'project-1': [
        { heading: 'Test', text: 'First paragraph goes here.' },
        { heading: 'Test', text: 'Second paragraph goes here.' },
        { heading: 'Test', text: 'Third paragraph goes here.' },
    ],

    'project-2': [
        { heading: 'Test', text: 'First paragraph goes here.' },
        { heading: 'Test', text: 'Second paragraph goes here.' },
        { heading: 'Test', text: 'Third paragraph goes here.' },
    ],

    'project-3': [
        { heading: 'Test', text: 'First paragraph goes here.' },
        { heading: 'Test', text: 'Second paragraph goes here.' },
        { heading: 'Test', text: 'Third paragraph goes here.' },
    ],


    'project-4': [
        { heading: 'Test', text: 'First paragraph goes here.' },
        { heading: 'Test', text: 'Second paragraph goes here.' },
        { heading: 'Test', text: 'Third paragraph goes here.' },
    ],


    'project-5': [
        { heading: 'Test', text: 'First paragraph goes here.' },
        { heading: 'Test', text: 'Second paragraph goes here.' },
        { heading: 'Test', text: 'Third paragraph goes here.' },
    ],


    'project-6': [
        { heading: 'Test', text: 'First paragraph goes here.' },
        { heading: 'Test', text: 'Second paragraph goes here.' },
        { heading: 'Test', text: 'Third paragraph goes here.' },
    ],


    'project-7': [
        { heading: 'Test', text: 'First paragraph goes here.' },
        { heading: 'Test', text: 'Second paragraph goes here.' },
        { heading: 'Test', text: 'Third paragraph goes here.' },
    ],

    'project-8': [
        { heading: 'Test', text: 'First paragraph goes here.' },
        { heading: 'Test', text: 'Second paragraph goes here.' },
        { heading: 'Test', text: 'Third paragraph goes here.' },
    ],

    'project-9': [
        { heading: 'Test', text: 'First paragraph goes here.' },
        { heading: 'Test', text: 'Second paragraph goes here.' },
        { heading: 'Test', text: 'Third paragraph goes here.' },
    ],

    'project-10': [
        { heading: 'Test', text: 'First paragraph goes here.' },
        { heading: 'Test', text: 'Second paragraph goes here.' },
        { heading: 'Test', text: 'Third paragraph goes here.' },
    ],

    'project-11': [
        { heading: 'Test', text: 'First paragraph goes here.' },
        { heading: 'Test', text: 'Second paragraph goes here.' },
        { heading: 'Test', text: 'Third paragraph goes here.' },
    ],

    'project-12': [
        { heading: 'Test', text: 'First paragraph goes here.' },
        { heading: 'Test', text: 'Second paragraph goes here.' },
        { heading: 'Test', text: 'Third paragraph goes here.' },
    ],

    'project-13': [
        { heading: 'Test', text: 'First paragraph goes here.' },
        { heading: 'Test', text: 'Second paragraph goes here.' },
        { heading: 'Test', text: 'Third paragraph goes here.' },
    ],

    'project-14': [
        { heading: 'Test', text: 'First paragraph goes here.' },
        { heading: 'Test', text: 'Second paragraph goes here.' },
        { heading: 'Test', text: 'Third paragraph goes here.' },
    ],

    'project-15': [
        { heading: 'Test', text: 'First paragraph goes here.' },
        { heading: 'Test', text: 'Second paragraph goes here.' },
        { heading: 'Test', text: 'Third paragraph goes here.' },
    ],

    'project-16': [
        { heading: 'Test', text: 'First paragraph goes here.' },
        { heading: 'Test', text: 'Second paragraph goes here.' },
        { heading: 'Test', text: 'Third paragraph goes here.' },
    ],
};

// Making it an array

const texts = (slug, count) => (TEXTS[slug] ?? []).slice(0, count);

export const PROJECTS = [
    // Older Projects Projects
    {slug: 'project-1', title: "MediaPipe Projects", year: '2025', tags: ['TouchDesigner', 'Older Projects'], images: images('project-1', 3), text: texts('project-1', 3), },
    {slug: 'project-2', title: "Kinect Projects", year: '2025', tags: ['TouchDesigner', 'Older Projects'], images: images('project-2', 3), text: texts('project-2', 3), },
    {slug: 'project-3', title: "Nexus Based Particles", year: '2025', tags: ['TouchDesigner', 'Older Projects'], images: images('project-3', 4), text: texts('project-3', 3), },
    {slug: 'project-4', title: "TouchDesigner Summer Event", year: '2025', tags: ['TouchDesigner', 'Older Projects'], images: images('project-4', 1), text: texts('project-4', 3), },
    {slug: 'project-5', title: "Snowdrop Event", year: '2025', tags: ['TouchDesigner', 'Older Projects'], images: images('project-5', 1), text: texts('project-5', 3), },
    {slug: 'project-6', title: "Landsdown Arms Takeover", year: '2025', tags: ['TouchDesigner', 'Older Projects'], images: images('project-6', 2), text: texts('project-6', 3), },
    {slug: 'project-7', title: "The Lodge", year: '2025', tags: ['TouchDesigner', 'Older Projects'], images: images('project-7', 1), text: texts('project-7', 3), },
    {slug: 'project-8', title: "Beacon 2025", year: '2025', tags: ['TouchDesigner', 'Older Projects'], images: images('project-8', 3), text: texts('project-8', 3), },

    // Newer Projects
    {slug: 'project-9', title: "Dereal Studio Meetup", year: '2026', tags: ['TouchDesigner'], images: images('project-9', 1), text: texts('project-9', 3), },
    {slug: 'project-10', title: "Mammoth Installation", year: '2026', tags: ['TouchDesigner'], images: images('project-10', 2), text: texts('project-10', 3), },
    {slug: 'project-11', title: "Illuseum: Living Systems", year: '2026', tags: ['TouchDesigner'], images: images('project-11', 1), text: texts('project-11', 3), },
    {slug: 'project-12', title: "Tokio Station Event", year: '2026', tags: ['TouchDesigner'], images: images('project-12', 2), text: texts('project-12', 3), },
    {slug: 'project-13', title: "New Media London Founding/Events", year: '2026', tags: ['TouchDesigner'], images: images('project-13', 2), text: texts('project-13', 3), },
    {slug: 'project-14', title: "Reflected Radio", year: '2026', tags: ['TouchDesigner'], images: images('project-14', 3), text: texts('project-14', 3), },
    {slug: 'project-15', title: "Indigaura Installation", year: '2026', tags: ['TouchDesigner'], images: images('project-15', 1), text: texts('project-15', 3), },
    {slug: 'project-16', title: "KLSR & SakrMusic Installation", year: '2026', tags: ['TouchDesigner'], images: images('project-16', 1), text: texts('project-16', 3), },
    {slug: 'project-17', title: "Beacon 2026", year: '2026', tags: ['TouchDesigner'], images: images('project-17', 2), text: texts('project-17', 3), },
];

