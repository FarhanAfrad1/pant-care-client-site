/** @type {import('tailwindcss').Config} */
export default {
    content: [
        "./index.html",
        "./src/**/*.{js,ts,jsx,tsx}",
    ],
    // Configure dark mode to be based on a class applied to the HTML element
    darkMode: ['class', '[data-theme="dark"]'],
    theme: {
        extend: {

            colors: {

                // Backgrounds & Surfaces
                'page-bg': 'var(--color-page-bg)',                   // Overall page background
                'component-bg': 'var(--color-component-bg)',         // For header, profile cards, general lighter components


                // Text Colors
                'text-default': 'var(--color-text-default)',         // General body text, headings
                'text-highlight': 'var(--color-text-highlight)',     // Secondary text, specific inputs (vibrant green)
                'text-navbar-link': 'var(--color-text-navbar-link)', // Specific for navbar links
                'text-white-fixed': 'var(--color-text-white-fixed)', // For elements that are always white



            },
        },
    },
    plugins: [],
}