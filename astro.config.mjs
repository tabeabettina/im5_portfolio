// Astro-Konfiguration für das Portfolio von Tabea Ramisberger
import { defineConfig } from 'astro/config';

export default defineConfig({
  // Wird beim Einrichten des Deployments auf die echte Adresse gesetzt
  site: 'https://example.ch',
  // Saubere Adressen ohne .html, z. B. /projekte/rewind/
  trailingSlash: 'ignore',
});
