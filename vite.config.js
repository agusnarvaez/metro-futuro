import { defineConfig } from "vitest/config"
import react from "@vitejs/plugin-react"

export default defineConfig({
    plugins: [react()],
    // Los nombres vienen del secret BUILD_ENV y de .env.local, de cuando el sitio era Create React App
    envPrefix: "REACT_APP_",
    // La carpeta que publica deploy-vps (build-dir en .github/workflows)
    build: { outDir: "build" }
})
