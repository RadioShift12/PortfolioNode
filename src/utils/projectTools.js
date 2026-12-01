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