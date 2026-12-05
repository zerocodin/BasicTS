// ONE implementation
function add(a, b) {
    if (typeof a === 'number' && typeof b === 'number') {
        return a + b;
    }
    if (typeof a === 'string' && typeof b === 'string') {
        return a + b;
    }
    return String(a) + String(b);
}
add(12, 14); // number  → 26
add('hello', 'wafi'); // string  → "hello wafi"
add('hello', 23); // string  → "hello23"
add(12, 'wafi'); // string  → "12wafi"
