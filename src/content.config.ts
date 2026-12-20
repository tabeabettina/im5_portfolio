// Projekte: eine Markdown-Datei pro Projekt in src/content/projekte/
// Neue Datei anlegen = neues Projekt auf Startseite, in der Projektliste und als Detailseite.
import { defineCollection } from 'astro:content';
import { glob } from 'astro/loaders';
import { z } from 'astro/zod';

const projekte = defineCollection({
  loader: glob({ pattern: '*.md', base: './src/content/projekte' }),
  schema: z.object({
    titel: z.string(),
    kategorie: z.string(),
    jahr: z.string(),
    reihenfolge: z.number(),          // Position auf der Startseite (1 = zuoberst)
    kurztext: z.string(),             // ein Satz für die Startseite
    partner: z.string(),
    rolle: z.string(),
    umfang: z.string(),
    team: z.string().optional(),      // z. B. «3 Personen»
    tools: z.array(z.string()).optional(), // Programme, erscheinen in den Eckdaten
    link: z.object({ text: z.string(), url: z.string().url() }).optional(), // z. B. zu den Folgen beim Sender
    farbton: z.number().min(0).max(360), // Grundton des Farbfelds (HSL-Farbton)
    titelHelligkeit: z.string(),      // Helligkeit des Titels, damit der Kontrast stimmt
    klein: z.boolean().default(false), // kleineres Bild (z. B. Rewind)
    vorschau: z.string().optional(),  // Entwurfsbild; wird später durch Video-Loop ersetzt
  }),
});

export const collections = { projekte };
