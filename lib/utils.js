// Checks if value is a string type
export const isString = (value) => {
    return typeof value === 'string' || value instanceof String;
};

// Checks if value is empty (null, undefined, empty string, empty array, or empty object)
export const isEmpty = (value) => {
    if (value === null || value === undefined) return true;
    if (typeof value === 'string') return value.trim().length === 0;
    if (Array.isArray(value)) return value.length === 0;
    if (typeof value === 'object') return Object.keys(value).length === 0;
    return false;
};
