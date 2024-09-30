import { defineConfig } from "vite";
import react from "npm:@vitejs/plugin-react-swc@^3.7.0";

import "react";
import "npm:react-dom@^18.3.1/client";

// https://vitejs.dev/config/
export default defineConfig({
  plugins: [react()],
});
