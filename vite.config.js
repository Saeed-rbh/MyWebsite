import { defineConfig } from 'vite';
import react from '@vitejs/plugin-react';
import academicCv from './scripts/academic-cv.jsx';

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [react(), academicCv()],
    server: {
        port: 3000,
        open: true,
    },
    build: {
        outDir: 'dist',
        sourcemap: false,
        rollupOptions: {
            output: {
                manualChunks(id) {
                    // Keep the on-demand 3D libraries cacheable across changes to the explorer.
                    if (id.endsWith('/three/build/three.core.js')) return 'three-core';
                    if (id.endsWith('/three/build/three.module.js')) return 'three-renderer';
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
