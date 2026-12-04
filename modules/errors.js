export class ProjectError extends Error {
    constructor(message) {
        super(message);
        this.name = 'ProjectError';
    }
}

export class ValidationError extends ProjectError {
    constructor(field, message) {
        super(message);
        this.name = 'ValidationError';
        this.field = field;
    }
}

export class RequiredFieldError extends ValidationError {
    constructor(field, message = `${field} is required.`) {
        super(field, message);
        this.name = 'RequiredFieldError';
    }
}

export class LengthError extends ValidationError {
    constructor(field, message) {
        super(field, message);
        this.name = 'LengthError';
    }
}

// Holds every problem found, so the user sees them all at once
export class ProjectValidationError extends ProjectError {
    constructor(errors = []) {
        super(errors.map(error => error.message).join(' '));
        this.name = 'ProjectValidationError';
        this.errors = errors;
    }
}

export class DuplicateProjectError extends ProjectError {
    constructor(title) {
        super(`A project titled "${title}" already exists.`);
        this.name = 'DuplicateProjectError';
        this.field = 'title';
    }
}