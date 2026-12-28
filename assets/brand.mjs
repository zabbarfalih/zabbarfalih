// Draws the link buttons and the project cards. Run: node assets/brand.mjs
// The logos in assets/logos are copies from the Falihin Labs brand kit.
import { readFileSync, writeFileSync } from "node:fs";
const at = (name) => new URL(name, import.meta.url);
const open = (w, h, label) => `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" role="img" aria-label="${label}" font-family="-apple-system, 'Segoe UI', Helvetica, Arial, sans-serif" fill="#f4eefc">`;
const edge = `<defs><linearGradient id="edge" x2="1" y2="1"><stop stop-color="#ff4d5e"/><stop offset=".5" stop-color="#ffd257"/><stop offset="1" stop-color="#4fdcf5"/></linearGradient></defs>`;

const line = (color, d) => `<g fill="none" stroke="${color}" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">${d}</g>`;
const links = {
  website: ["Website", 112, line("#4fdcf5", `<circle cx="12" cy="12" r="9"/><path d="M3 12h18M12 3c3 2.6 4 5.600 4 9s-1 6.400-4 9c-3-2.600-4-5.600-4-9s1-6.400 4-9z"/>`)],
  blog: ["Blog", 86, line("#ffd257", `<path d="M4 20l1-4.500L16 4.500a2.100 2.100 0 0 1 3 0l.5.5a2.100 2.100 0 0 1 0 3L8.500 19zM14 6.500l3.500 3.500"/>`)],
  linkedin: ["LinkedIn", 112, `<rect x="2" y="2" width="20" height="20" rx="4" fill="#0a66c2"/><g fill="#fff"><circle cx="7.200" cy="7.300" r="1.600"/><path d="M5.900 10h2.600v8H5.900zM10.300 10h2.500v1.100c.5-.8 1.400-1.300 2.500-1.300 2.100 0 3 1.300 3 3.500V18h-2.600v-4.200c0-1.100-.4-1.700-1.300-1.700s-1.500.6-1.500 1.700V18h-2.600z"/></g>`],
};
for (const [file, [text, w, icon]] of Object.entries(links))
  writeFileSync(at(`${file}.svg`), `${open(w, 36, text)}<rect x=".5" y=".5" width="${w - 1}" height="35" rx="10" fill="#0e0a1a" stroke="#2f2650"/><g transform="translate(12 9) scale(.75)">${icon}</g><text x="38" y="23" font-size="14" font-weight="600">${text}</text></svg>\n`);

const projects = {
  "project-falihinlabs": ["falihinlabs", "Falihin Labs", ["Independent software lab: open source, security", "write-ups and articles"], "falihinlabs.com"],
  "project-ui": ["ui", "@falihinlabs/ui", ["Accessible React components for Tailwind CSS v4,", "built on Radix UI"], "npmjs.com/package/@falihinlabs/ui"],
  "project-cn": ["cn", "@falihinlabs/cn", ["Small, cached helper that joins class names and", "resolves Tailwind CSS v4 conflicts"], "npmjs.com/package/@falihinlabs/cn"],
};
for (const [file, [logo, title, lines, foot]] of Object.entries(projects)) {
  const mark = readFileSync(at(`logos/${logo}.svg`), "utf8").match(/<path.*\/>/s)[0];
  writeFileSync(at(`${file}.svg`), `${open(720, 176, `${title}: ${lines.join(" ")}`)}${edge}<rect x="1" y="1" width="718" height="174" rx="14" fill="#0e0a1a" stroke="url(#edge)" stroke-width="2"/><rect x="20.500" y="20.500" width="191" height="135" rx="12" fill="#18122b" stroke="#2f2650"/><g transform="translate(36 8) scale(.3125)">${mark}</g><text x="236" y="54" font-size="22" font-weight="800">${title}</text>${lines.map((t, i) => `<text x="236" y="${82 + i * 22}" font-size="16" fill="#c9bfe0">${t}</text>`).join("")}<text x="236" y="145" font-size="14" font-weight="600" fill="#4fdcf5">${foot}</text></svg>\n`);
}
