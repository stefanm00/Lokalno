import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
    plugins: [react()],
    server: {
        port: 5173,
        strictPort: true // server dozvoljava zahteve samo sa ove adrese (CLIENT_URL)
    }
});
