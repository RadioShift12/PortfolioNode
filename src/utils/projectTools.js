// Constant lookup table: lowercase technology name -> category
export const TECH_CATEGORIES = Object.freeze({
    // Hardware
    'arduino': 'Hardware',
    'esp32': 'Hardware',
    'cnc': 'Hardware',
    '3d printing': 'Hardware',
    'raspberry pi': 'Hardware',
    // Web
    'html': 'Web',
    'html5': 'Web',
    'css': 'Web',
    'css3': 'Web',
    'node.js': 'Web',
    'express': 'Web',
    // Language
    'javascript': 'Language',
    'typescript': 'Language',
    'python': 'Language',
    'c++': 'Language',
    'c': 'Language',
    'java': 'Language'
});

export const DEFAULT_CATEGORY = 'Other';

export function categoryFor(tech) {
    const key = String(tech).trim().toLowerCase();
    return Object.hasOwn(TECH_CATEGORIES, key) ? TECH_CATEGORIES[key] : DEFAULT_CATEGORY;
}

export function buildTechIndex(projects) {
    const index = {};
    projects.forEach(project => {
        (project.technologiesUsed || []).forEach(tech => {
            const key = tech.trim().toLowerCase();
            if (!index[key]) index[key] = [];
            index[key].push(project.title);
        });
    });
    return index;
}

// how many projects use each technology (case-insensitive)
export function countTechnologies(projects) {
    const counts = {};
    projects.forEach(project => {
        (project.technologiesUsed || []).forEach(tech => {
            const name = tech.trim();
            counts[name] = (counts[name] || 0) + 1;
        });
    });
    return counts;
}

// { Hardware: { arduino: {name:'Arduino', count:1}, ... }, Web: {...}, ... }
export function groupTechByCategory(projects) {
    const groups = {};
    projects.forEach(project => {
        const seen = new Set(); // count each tech once per project
        (project.technologiesUsed || []).forEach(tech => {
            const name = tech.trim();
            const key = name.toLowerCase();
            if (!key || seen.has(key)) return;
            seen.add(key);

            const category = categoryFor(key);
            groups[category] ??= {};
            groups[category][key] ??= { name, count: 0 };
            groups[category][key].count++;
        });
    });
    return groups;
}

export function makeAcronym(title) {
    const words = (title || '').match(/[A-Za-z]+/g) || [];
    return words.map(word => word[0].toUpperCase()).join('') || '?';
}



export const isPlanned = project => project.status === 'planned';

const SORTERS = {
    'title-asc': (a, b) => a.title.localeCompare(b.title),
    'title-desc': (a, b) => b.title.localeCompare(a.title),
    'tech-count': (a, b) => b.technologiesUsed.length - a.technologiesUsed.length
};

export function sortProjects(projects = [], sortBy = 'default') {
    return Object.hasOwn(SORTERS, sortBy) ? [...projects].sort(SORTERS[sortBy]) : [...projects];
}

const plural = (count, word, pluralWord = `${word}s`) =>
    `${count} ${count === 1 ? word : pluralWord}`;

export function buildProjectSummary(projects = [], { topCount = 3, emptyText = 'No projects yet.' } = {}) {
    if (projects.length === 0) return [emptyText];

    const built = projects.filter(project => !isPlanned(project));
    const groups = groupTechByCategory(built);

    const topTech = Object.values(groups)
        .flatMap(group => Object.values(group))
        .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
        .slice(0, topCount)
        .map(({ name, count }) => `${name} (${count})`)
        .join(', ');

    const breakdown = Object.entries(groups)
        .map(([category, techs]) =>
            `${category}: ${plural(Object.keys(techs).length, 'technology', 'technologies')}`)
        .join(', ');

    return [
        `${plural(built.length, 'project')} built, ${projects.length - built.length} planned`,
        `Most used: ${topTech || 'none yet'}`,
        `Breakdown: ${breakdown || 'none yet'}`
    ];
}