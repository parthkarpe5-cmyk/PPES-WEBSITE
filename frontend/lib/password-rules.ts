/** Tips shown when changing the admin password (guidance only, not enforced). */
export const PASSWORD_RULES: { label: string; test: (p: string) => boolean }[] = [
    { label: "At least 12 characters", test: (p) => p.length >= 12 },
    { label: "An uppercase letter (A–Z)", test: (p) => /[A-Z]/.test(p) },
    { label: "A lowercase letter (a–z)", test: (p) => /[a-z]/.test(p) },
    { label: "A number (0–9)", test: (p) => /[0-9]/.test(p) },
    { label: "A symbol (e.g. ! @ # $ %)", test: (p) => /[^A-Za-z0-9]/.test(p) },
]
