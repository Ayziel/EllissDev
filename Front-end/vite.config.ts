import { defineConfig } from 'vite'
import react from '@vitejs/plugin-react'
import path from 'path'

// https://vite.dev/config/
export default defineConfig({
    plugins: [react()],
    resolve: {
        alias: {
            '@': path.resolve(__dirname, './src'),
            '@components': path.resolve(__dirname, './src/components'),
            '@pages': path.resolve(__dirname, './src/Pages'),
            '@hooks': path.resolve(__dirname, './src/hooks'),
            '@styles': path.resolve(__dirname, './src/styles'),
            '@assets': path.resolve(__dirname, './src/assets'),
            '@configs': path.resolve(__dirname, './src/configs'),
            '@logic': path.resolve(__dirname, './src/logic'),
            '@utils': path.resolve(__dirname, './src/utils'),
        },
    },
    css: {
        preprocessorOptions: {
            scss: {
                additionalData: (source: string, filename: string) => {
                    // Prevent circular imports by not injecting into the source files
                    const normalizedPath = filename.replace(/\\/g, '/')
                    if (
                        normalizedPath.includes('/styles/settings/') ||
                        normalizedPath.includes('/styles/tools/') ||
                        normalizedPath.includes('/styles/_index.scss') ||
                        normalizedPath.includes('/styles/main.scss')
                    ) {
                        return source
                    }
                    // Inject the index which forwards all variables and mixins
                    return `@use "@/styles/index" as *;\n` + source
                },
            },
        },
    },
})
