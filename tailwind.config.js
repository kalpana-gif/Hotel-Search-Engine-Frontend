/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                bg: {
                    primary: 'var(--bg-primary)',
                    secondary: 'var(--bg-secondary)',
                    card: 'var(--bg-card)',
                },
                text: {
                    primary: 'var(--text-primary)',
                    secondary: 'var(--text-secondary)',
                    accent: 'var(--text-accent)',
                },
                accent: {
                    DEFAULT: 'var(--accent)',
                    hover: 'var(--accent-hover)',
                    glow: 'var(--accent-glow)',
                },
                border: 'var(--border)',
                glass: {
                    border: 'var(--glass-border)',
                    bg: 'var(--glass-bg)',
                },
            },
            fontFamily: {
                sans: ['Outfit', 'system-ui', 'sans-serif'],
                orbitron: ['Orbitron', 'sans-serif'],
            },
            boxShadow: {
                sm: 'var(--shadow-sm)',
                DEFAULT: 'var(--shadow)',
                lg: 'var(--shadow-lg)',
                glow: 'var(--shadow-glow)',
            },
            backdropBlur: {
                DEFAULT: 'var(--backdrop-blur)',
            }
        },
    },
    plugins: [],
}
