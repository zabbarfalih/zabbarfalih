// Draws the skill cards. Run: npm install --no-save simple-icons@16.35.0 && node assets/build.mjs
import { writeFileSync } from "node:fs";
import * as si from "simple-icons";
const icons = new Map(Object.values(si).filter((i) => i?.slug).map((i) => [i.slug, i]));
const out = new URL("./", import.meta.url);
const lum = (h) => { const n = parseInt(h, 16); return (0.299 * (n >> 16) + 0.587 * ((n >> 8) & 255) + 0.114 * (n & 255)) / 255; };
const esc = (s) => s.replace(/&/g, "&amp;");
const wide = (s) => [...s].reduce((w, c) => w + (/[MW@%]/.test(c) ? 11 : /[A-Z0-9#&+]/.test(c) ? 8.6 : /[ilj.\/ -]/.test(c) ? 3.9 : /[mw]/.test(c) ? 10.6 : /[frt]/.test(c) ? 5 : 7.2), 0);
const cards = {
  development: ["Development", {
    Languages: "JavaScript:javascript TypeScript:typescript Python:python PHP:php Java:openjdk Kotlin:kotlin Go:go Rust:rust C:c C++:cplusplus C#:csharp Dart:dart Pascal: Assembly:",
    Frontend: "React:react Next.js:nextdotjs Vue:vuedotjs Angular:angular Tailwind_CSS:tailwindcss Bootstrap:bootstrap jQuery:jquery HTML5:html5 CSS3:css3",
    Backend: "Laravel:laravel CodeIgniter:codeigniter Yii:yii Node.js:nodedotjs Express:express NestJS:nestjs Django:django FastAPI:fastapi Flask:flask Gin:gin Fiber: Spring_Boot:springboot .NET:dotnet",
    Databases: "PostgreSQL:postgresql MySQL:mysql SQLite:sqlite MongoDB:mongodb SQL_Server:microsoftsqlserver",
    "DevOps and tools": "Docker:docker Linux:linux Git:git GitHub_Actions:githubactions Jenkins:jenkins Red_Hat_OpenShift:redhatopenshift GraphQL:graphql",
    Platforms: "Android:android Odoo:odoo Moodle:moodle" }],
  security: ["Cybersecurity", {
    "Web security": "SQL_injection: XSS: SSRF: CSRF: IDOR: LFI/RFI: SSTI: XXE: RCE: Command_injection: File_upload: Authentication_flaws: Broken_access_control:",
    "Network and Active Directory": "Reconnaissance: Enumeration: Lateral_movement: Privilege_escalation: Active_Directory: SMB: WinRM: Impacket: CrackMapExec: Evil-WinRM:",
    Tools: "Burp_Suite:burpsuite OWASP_ZAP:owasp Metasploit:metasploit Nmap: sqlmap: ffuf: Gobuster: Hydra: Hashcat: John_the_Ripper:" }],
  data: ["Data and geospatial", {
    "Analysis and machine learning": "Pandas:pandas NumPy:numpy scikit-learn:scikitlearn TensorFlow:tensorflow Jupyter:jupyter RStudio:rstudioide MATLAB: SPSS: Excel:microsoftexcel",
    "Big data": "Spark:apachespark Kafka:apachekafka Hadoop:apachehadoop Hive:apachehive HBase:apachehbase Sqoop: Pig:",
    Geospatial: "QGIS:qgis ArcGIS:arcgis GeoServer: GeoNode: ESA_SNAP: OpenStreetMap:openstreetmap Leaflet:leaflet" }],
};
const accents = ["#ff4d5e", "#4fdcf5", "#ffd257", "#ff7ad1", "#5ef2a0", "#b294ff"];
const missing = [];
for (const [file, [title, groups]] of Object.entries(cards)) {
  let y = 64, body = "";
  for (const [index, [name, list]] of Object.entries(groups).entries()) {
    const accent = accents[index % accents.length];
    body += `<text x="24" y="${y + 13}" font-size="13" font-weight="700" fill="${accent}">${esc(name)}</text>`; y += 24;
    let x = 24;
    for (const item of list.split(" ")) {
      const at = item.lastIndexOf(":"), text = item.slice(0, at).replace(/_/g, " "), slug = item.slice(at + 1), icon = icons.get(slug);
      if (slug && !icon) missing.push(slug);
      const w = Math.round(wide(text) + (icon ? 46 : 36));
      if (x + w > 696) { x = 24; y += 40; }
      const color = icon && lum(icon.hex) < 0.36 ? "f4eefc" : icon?.hex;
      body += `<rect x="${x}.5" y="${y}.5" width="${w - 1}" height="31" rx="8" fill="#18122b" stroke="#2f2650"/>` + (icon ? `<path transform="translate(${x + 11} ${y + 8}) scale(.667)" fill="#${color}" d="${icon.path}"/>` : `<circle cx="${x + 14}" cy="${y + 16}" r="3" fill="${accent}"/>`) + `<text x="${x + (icon ? 35 : 25)}" y="${y + 20.5}" font-size="13" font-weight="600">${esc(text)}</text>`;
      x += w + 8;
    }
    y += 48;
  }
  const h = y + 4 - 8 + 8;
  const label = `${title}: ` + Object.values(groups).join(" ").split(" ").map((i) => i.slice(0, i.lastIndexOf(":")).replace(/_/g, " ")).join(", ");
  writeFileSync(new URL(`${file}.svg`, out), `<svg xmlns="http://www.w3.org/2000/svg" width="720" height="${h}" viewBox="0 0 720 ${h}" role="img" aria-label="${esc(label)}" font-family="-apple-system, 'Segoe UI', Helvetica, Arial, sans-serif" fill="#f4eefc"><defs><linearGradient id="edge" x2="1" y2="1"><stop stop-color="#ff4d5e"/><stop offset=".5" stop-color="#ffd257"/><stop offset="1" stop-color="#4fdcf5"/></linearGradient></defs><rect x="1" y="1" width="718" height="${h - 2}" rx="14" fill="#0e0a1a" stroke="url(#edge)" stroke-width="2"/><text x="24" y="42" font-size="20" font-weight="800">${title}</text>${body}</svg>\n`);
}
console.log("missing", missing);
