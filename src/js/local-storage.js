export function localGet(key) {
    if (typeof key !== "string") throw new TypeError('Key is not a string');

    return JSON.parse(localStorage.getItem(key));
}

export function localSet(key, value) {
    if (typeof key !== "string") throw new TypeError('Key is not a string');
    if (typeof value !== 'string') throw new TypeError('Wrong value');

    localStorage.setItem(key, value);
}