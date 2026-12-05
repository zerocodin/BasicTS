// overload signatures — no body
function add(a: number, b: number): number;
function add(a: string, b: string): string;
function add(a: string, b: number): string;
function add(a: number, b: string): string;

// ONE implementation
function add(a: string | number, b: string | number): string | number {
  if (typeof a === 'number' && typeof b === 'number') {
    return a + b;
  }
  if (typeof a === 'string' && typeof b === 'string') {
    return a + b;
  }
  return String(a) + String(b);
}

add(12, 14);          // number  → 26
add('hello', 'wafi'); // string  → "hello wafi"
add('hello', 23);     // string  → "hello23"
add(12, 'wafi');      // string  → "12wafi"