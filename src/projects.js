import './components/project-card.js';
import { Project } from '../modules/project.js';
import { buildTechIndex, groupTechByCategory, makeAcronym } from './utils/projectTools.js';

const STORAGE_KEY = 'submittedProjects';
const CATEGORY_ORDER = ['Hardware', 'Web', 'Language', 'Other'];

let projectInstances = [];
let savedProjects = loadSaved(); // only user-submitted projects are persisted
const base = "";

function loadSaved() {
    try {
        const raw = JSON.parse(localStorage.getItem(STORAGE_KEY) || '[]');
        const projects = [];
        raw.forEach(item => {
            try {
                projects.push(new Project(item));
            } catch (err) {
                console.warn('Skipped invalid saved project:', err.message);
            }
        });
        return projects;
    } catch (err) {
        console.warn('Could not read saved projects:', err);
        return [];
    }
}

function saveProjects() {
    try {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(savedProjects));
    } catch (err) {
        console.error('Could not save projects:', err);
    }
}

document.addEventListener('DOMContentLoaded', async () => {
    const displayArea = document.getElementById('project-display-area');
    const submissionForm = document.getElementById('project-submission-form');
    const statusDiv = document.getElementById('submission-status');
    const searchInput = document.getElementById('project-search');
    const techUsageList = document.getElementById('tech-usage');

    async function getCsrfToken() {
        try {
            const res = await fetch(base + '/api/csrf-token');
            const data = await res.json();
            return data.csrfToken;
        } catch (err) {
            console.error('Failed to obtain CSRF Token:', err);
            return null;
        }
    }

    function normalizeProject(project) {
        return {
            title: project.title || 'Untitled',
            description: project.description || project.desc || '',
            image: project.image || 'profile.jpg',
            technologiesUsed: project.technologiesUsed || project.tech || []
        };
    }

    async function loadProjectsFromAPI() {
        try {
            const response = await fetch(base + '/api/projects');

            const contentType = response.headers.get('content-type');
            if (!response.ok || !contentType || !contentType.includes('application/json')) {
                throw new TypeError('Server returned non-JSON response');
            }

            const data = await response.json();
            // Server projects first, then the ones saved in this browser
            projectInstances = [...data.map(normalizeProject), ...savedProjects];
            renderProjects(projectInstances);
            renderTechCounts();
        } catch (error) {
            console.error('Fetch Error:', error);
            displayArea.textContent = 'Error loading projects from server.';
        }
    }

    function renderProjects(list) {
        displayArea.replaceChildren();

        if (list.length === 0) {
            const emptyMsg = document.createElement('p');
            emptyMsg.textContent = 'No projects found.';
            displayArea.appendChild(emptyMsg);
            return;
        }

        list.forEach(project => {
            const card = document.createElement('project-card');
            card.setAttribute('title', project.title);
            card.setAttribute('description', project.description);
            card.setAttribute('tech', project.technologiesUsed.join(','));
            card.setAttribute('image', project.image);
            card.setAttribute('acronym', makeAcronym(project.title));
            displayArea.appendChild(card);
        });
    }

    // Tech Usage sidebar, grouped by category
    function renderTechCounts() {
        if (!techUsageList) return;
        techUsageList.replaceChildren();

        const groups = groupTechByCategory(projectInstances);
        CATEGORY_ORDER.filter(category => groups[category]).forEach(category => {
            const items = Object.values(groups[category])
                .sort((a, b) => b.count - a.count || a.name.localeCompare(b.name))
                .map(t => `${t.name} (${t.count})`)
                .join(', ');

            const li = document.createElement('li');
            li.className = 'asideText';
            const heading = document.createElement('strong');
            heading.textContent = category;
            li.append(heading, `: ${items}`);
            techUsageList.appendChild(li);
        });
    }

    searchInput.addEventListener('input', () => {
        const query = searchInput.value.trim().toLowerCase();

        if (!query) {
            renderProjects(projectInstances);
            return;
        }

        const index = buildTechIndex(projectInstances);
        const matchedTitles = new Set();
        Object.keys(index).forEach(tech => {
            if (tech.includes(query)) {
                index[tech].forEach(title => matchedTitles.add(title));
            }
        });

        renderProjects(projectInstances.filter(p => matchedTitles.has(p.title)));
    });

    function showStatus(message, color) {
        statusDiv.textContent = message;
        statusDiv.style.color = color;
    }

    submissionForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        // 1) Build + validate locally. Project's private #validate throws clear messages.
        let project;
        try {
            project = new Project({
                title: document.getElementById('new-title').value,
                description: document.getElementById('new-desc').value,
                technologiesUsed: document.getElementById('new-tech').value
            });
        } catch (err) {
            showStatus('Failed: ' + err.message, 'red');
            return;
        }

        // 2) Reject duplicate titles (case-insensitive)
        const titleTaken = projectInstances.some(
            p => p.title.toLowerCase() === project.title.toLowerCase()
        );
        if (titleTaken) {
            showStatus('Failed: A project with that title already exists.', 'red');
            return;
        }

        // 3) Server-side validation + CSRF
        const csrfToken = await getCsrfToken();
        if (!csrfToken) {
            showStatus('Security token missing.', 'red');
            return;
        }

        try {
            const response = await fetch(base + '/api/projects', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json',
                    'csrf-token': csrfToken
                },
                body: JSON.stringify({
                    title: project.title,
                    desc: project.description,
                    tech: project.technologiesUsed
                })
            });

            if (response.ok) {
                // 4) Persist and render
                savedProjects.push(project);
                saveProjects();
                projectInstances.push(project);

                searchInput.value = '';
                renderProjects(projectInstances);
                renderTechCounts();
                submissionForm.reset();
                showStatus('Project added successfully!', 'green');
            } else {
                const errData = await response.json();
                showStatus('Failed: ' + (errData.errors?.map(e => e.msg).join(', ') || 'Error'), 'red');
            }
        } catch (err) {
            showStatus('Server communication error.', 'red');
        }
    });

    loadProjectsFromAPI();
});