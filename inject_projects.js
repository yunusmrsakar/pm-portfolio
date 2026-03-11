const fs = require('fs');

// Update index.html
let indexHtml = fs.readFileSync('/Users/yunusemresakar/.gemini/antigravity/scratch/pm-portfolio/index.html', 'utf8');
const generatedHtml = fs.readFileSync('generated_html.txt', 'utf8');

const regex = /(<div class="projects-grid" id="projectsGrid">)[\s\S]*?(<\/div>\n    <\/div>\n  <\/section>)/;
const newHtml = `$1\n${generatedHtml}$2`;

fs.writeFileSync('/Users/yunusemresakar/.gemini/antigravity/scratch/pm-portfolio/index.html', indexHtml.replace(regex, newHtml));

// Now for translations.js
let transJs = fs.readFileSync('/Users/yunusemresakar/.gemini/antigravity/scratch/pm-portfolio/translations.js', 'utf8');

const trStr = fs.readFileSync('generated_tr.txt', 'utf8');
const enStr = fs.readFileSync('generated_en.txt', 'utf8');
const deStr = fs.readFileSync('generated_de.txt', 'utf8');

// Replace the old project keys in EN
const regexEn = /(view_projects:\s*"[^"]+",\n)[\s\S]*?(    skill_pm:\s*"[^"]+",)/;
transJs = transJs.replace(regexEn, `$1${enStr}$2`);

// Replace the old project keys in TR
const regexTr = /(view_projects:\s*"[^"]+",\n)[\s\S]*?(    skill_pm:\s*"[^"]+",)/;
transJs = transJs.replace(regexTr, `$1${trStr}$2`);

// Replace the old project keys in DE
const regexDe = /(view_projects:\s*"[^"]+",\n)[\s\S]*?(    skill_pm:\s*"[^"]+",)/;
transJs = transJs.replace(regexDe, `$1${deStr}$2`);

fs.writeFileSync('/Users/yunusemresakar/.gemini/antigravity/scratch/pm-portfolio/translations.js', transJs);

console.log('Update complete.');
