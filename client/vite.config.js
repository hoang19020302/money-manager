import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import tailwindcss from '@tailwindcss/vite';

// https://vite.dev/config/
export default defineConfig({
    plugins: [
        react(),
        tailwindcss({
            darkMode: 'class', // 👈 Bật dark mode theo class
            content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
            theme: { extend: {} },
        }),
    ],
});
