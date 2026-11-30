export class AutomationError extends Error {

    constructor(message: string) {
        super(message);
        // Restores the prototype chain (required if targeting ES5 or older)
        Object.setPrototypeOf(this, AutomationError.prototype);
    }

}