/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    theme: {
        extend: {
            colors: {
                primary: {
                    DEFAULT: '#0a7e6e',
                    dark: '#054d43',
                },
                accent: '#f5a623',
                danger: '#e63946',
                background: '#faf7f2',
            },
            fontFamily: {
                heading: ['Sora', 'sans-serif'],
                body: ['Noto Serif', 'serif'],
                mono: ['JetBrains Mono', 'monospace'],
            },
        },
    },
    plugins: [],
}
