// Part 3: Object-Oriented Implementation
import { RequiredFieldError, LengthError, ProjectValidationError } from './errors.js';


export class Project {
    #id;

    constructor({ title, description, technologiesUsed = [], image, currentId }) {
        this.#id = currentId ?? Date.now();
        this.title = String(title ?? '').trim();
        this.description = String(description ?? '').trim();
        this.technologiesUsed = Project.dedupeTags(technologiesUsed);
        this.image = image || 'placeholder.png';
        this.#validate(); // throws if the submission is bad
    }

    // Accepts an array or a comma-separated string.
    // Lowercase keys go in a Set; the first spelling seen is kept for display.
    static dedupeTags(tags) {
        const list = Array.isArray(tags) ? tags : String(tags ?? '').split(',');
        const seen = new Set();
        const result = [];
        for (const tag of list) {
            const clean = String(tag).trim();
            const key = clean.toLowerCase();
            if (!key || seen.has(key)) continue;
            seen.add(key);
            result.push(clean);
        }
        return result;
    }

        #validate() {
        const errors = [];

        if (!this.title) {
            errors.push(new RequiredFieldError('title', 'Title is required.'));
        } else if (this.title.length > 80) {
            errors.push(new LengthError('title', 'Title must be 80 characters or fewer.'));
        }

        if (!this.description) {
            errors.push(new RequiredFieldError('description', 'Description is required.'));
        } else if (this.description.length < 10) {
            errors.push(new LengthError('description', 'Description must be at least 10 characters.'));
        }

        if (this.technologiesUsed.length === 0) {
            errors.push(new RequiredFieldError('technologiesUsed', 'Add at least one technology tag.'));
        } else if (this.technologiesUsed.some(t => t.length > 30)) {
            errors.push(new LengthError('technologiesUsed', 'Each technology tag must be 30 characters or fewer.'));
        }

        if (errors.length > 0) {
            throw new ProjectValidationError(errors);
        }
    }

    get ID() { return this.#id; }

    getDetails() {
        return {
            title: this.title,
            description: this.description,
            tech: this.technologiesUsed,
            image: this.image
        };
    }

    // JSON.stringify calls this automatically, so saving to localStorage just works.
    toJSON() {
        return {
            currentId: this.#id,
            title: this.title,
            description: this.description,
            technologiesUsed: this.technologiesUsed,
            image: this.image
        };
    }
}