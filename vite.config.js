import { defineConfig } from 'vite';
import { opticalSensor } from './src/data/opticalSensor.mjs';
import react from '@vitejs/plugin-react';

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [react()],
    server: {
        port: 3000,
        open: true,
    },
    build: {
        outDir: 'dist',
        sourcemap: false,
        rollupOptions: {
            input: ['index.html', opticalSensor.path.slice(1) + 'index.html'],
            output: {
                manualChunks(id) {
                    if (id.includes('/node_modules/motion/')) return 'framer';
                    if (
                        id.includes('/node_modules/react/') ||
                        id.includes('/node_modules/react-dom/') ||
                        id.includes('/node_modules/scheduler/') ||
                        id.includes('/node_modules/react-router') ||
                        id.includes('/node_modules/@remix-run/router/') ||
                        id.includes('/node_modules/@reduxjs/toolkit/') ||
                        id.includes('/node_modules/react-redux/') ||
                        id.includes('/node_modules/redux/') ||
                        id.includes('/node_modules/immer/') ||
                        id.includes('/node_modules/react-helmet-async/')
                    ) {
                        return 'react-vendor';
                    }
                    if (id.includes('/src/data/journalPapers.json')) return 'journal-data';
                    if (id.includes('/src/data/cvData.json') || id.includes('/src/data/academicCV.js')) return 'cv-data';
                    return undefined;
                },
            },
        },
    },
    resolve: {
        alias: {
            '@': '/src',
        },
    },
});
