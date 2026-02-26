import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'

import { resolve } from 'path'

// https://vitejs.dev/config/
export default defineConfig({
    plugins: [react()],
    build: {
        rollupOptions: {
            input: {
                main: resolve(__dirname, 'index.html'),
                'gen-alpha': resolve(__dirname, 'gen-alpha.html'),
                'gen-beta': resolve(__dirname, 'gen-beta.html'),
            },
        },
    },
})
