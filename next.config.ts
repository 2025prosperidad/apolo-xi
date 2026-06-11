import type { NextConfig } from "next";
import path from "node:path";

const nextConfig: NextConfig = {
  turbopack: {
    // Evita que Next infiera un root equivocado por lockfiles fuera del proyecto.
    root: path.join(__dirname),
  },
};

export default nextConfig;
