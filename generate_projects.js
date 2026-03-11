const fs = require('fs');

const projects = [
    // YAPI KREDI (Banking)
    { id: 'proj-yk-data', cat: 'banking', icon: '📊', nameLabel: 'Data analiz', tags: ['Data', 'Banking'] },
    { id: 'proj-yk-atm', cat: 'banking', icon: '🏧', nameLabel: 'ATM Stratejisi Algoritması', tags: ['Algorithm', 'Banking', 'Strategy'] },
    { id: 'proj-yk-payroll', cat: 'banking', icon: '🤖', nameLabel: 'Payroll Algoritması', tags: ['Fintech', 'Algorithm', 'B2B'] },
    // GETIR (Quick Commerce)
    { id: 'proj-getir-warehouse-web', cat: 'saas', icon: '🏪', nameLabel: 'Warehouse panel website', tags: ['WMS', 'SaaS', 'Dashboard'] },
    { id: 'proj-getir-warehouse-mobile', cat: 'mobile', icon: '📱', nameLabel: 'Warehouse terminal mobile app', tags: ['WMS', 'Mobile', 'Scanner'] },
    { id: 'proj-getir-courier', cat: 'mobile', icon: '🛵', nameLabel: 'Courier app and assigning algorithm', tags: ['Mobile', 'Algorithm', 'Logistics'] },
    // FEEDAPP
    { id: 'proj-feedapp-admin', cat: 'saas', icon: '💻', nameLabel: 'Admin Panel (Inventory, Campaign, Order)', tags: ['Admin Panel', 'SaaS', 'E-commerce'] },
    { id: 'proj-feedapp-vendor', cat: 'mobile', icon: '🏬', nameLabel: 'Vendor App', tags: ['Mobile', 'B2B', 'Platform'] },
    { id: 'proj-feedapp-eco-web', cat: 'ecommerce', icon: '🛒', nameLabel: 'E-commerce Website', tags: ['Web', 'B2C', 'Growth'] },
    { id: 'proj-feedapp-courier', cat: 'mobile', icon: '📦', nameLabel: 'Courier App', tags: ['Mobile', 'Delivery', 'Logistics'] },
    // FREELANCE
    { id: 'proj-free-expat', cat: 'mobile', icon: '✈️', nameLabel: 'Expat App', tags: ['Mobile', 'B2C', 'Community'] },
    { id: 'proj-free-nav', cat: 'mobile', icon: '🧭', nameLabel: 'Navigation App', tags: ['Mobile', 'Maps', 'Algorithm'] },
    { id: 'proj-free-lang', cat: 'ecommerce', icon: '🗣️', nameLabel: 'deutschtalk.cafe', tags: ['Platform', 'EdTech', 'B2C'] },
    { id: 'proj-free-logistics', cat: 'saas', icon: '🚛', nameLabel: 'Logistics Product', tags: ['SaaS', 'Logistics', 'B2B'] }
];

let htmlStr = '';
let trKeys = '';
let enKeys = '';
let deKeys = '';

projects.forEach(p => {
    // HTML block
    htmlStr += `        <div class="project-card reveal" data-category="${p.cat}" id="${p.id}">\n`;
    htmlStr += `          <div class="project-label" data-i18n="${p.id}_label">Category Label</div>\n`;
    htmlStr += `          <div class="project-icon">${p.icon}</div>\n`;
    htmlStr += `          <h3 class="project-title" data-i18n="${p.id}_title">${p.nameLabel}</h3>\n`;
    htmlStr += `          <p class="project-desc" data-i18n="${p.id}_desc">Description goes here.</p>\n`;
    htmlStr += `          <div class="project-impact">\n`;
    htmlStr += `            <div class="impact-item">\n`;
    htmlStr += `              <span class="impact-value" data-i18n="${p.id}_imp1_v">+Value</span>\n`;
    htmlStr += `              <span class="impact-label" data-i18n="${p.id}_imp1_l">Impact Label</span>\n`;
    htmlStr += `            </div>\n`;
    htmlStr += `            <div class="impact-item">\n`;
    htmlStr += `              <span class="impact-value" data-i18n="${p.id}_imp2_v">+Value</span>\n`;
    htmlStr += `              <span class="impact-label" data-i18n="${p.id}_imp2_l">Impact Label</span>\n`;
    htmlStr += `            </div>\n`;
    htmlStr += `          </div>\n`;
    htmlStr += `          <div class="project-tags">\n`;
    p.tags.forEach(t => { htmlStr += `            <span>${t}</span>\n`; });
    htmlStr += `          </div>\n`;
    htmlStr += `          <button class="btn btn-primary sim-btn" data-sim-id="${p.id}" onclick="openSimulation('${p.id}')">\n`;
    htmlStr += `            <svg width="20" height="20" fill="none" stroke="currentColor" stroke-width="2" viewBox="0 0 24 24"><path d="M5 3l14 9-14 9V3z"></path></svg>\n`;
    htmlStr += `            <span data-i18n="view_simulation">Simülasyonu Gör</span>\n`;
    htmlStr += `          </button>\n`;
    htmlStr += `        </div>\n\n`;

    // TR translations placeholder
    trKeys += `    ${p.id}_label: "${p.cat.toUpperCase()}",\n`;
    trKeys += `    ${p.id}_title: "${p.nameLabel}",\n`;
    trKeys += `    ${p.id}_desc: "${p.nameLabel} ile ilgili stratejik ürün yönetimi süreci.",\n`;
    trKeys += `    ${p.id}_imp1_v: "Sonuç", ${p.id}_imp1_l: "Açıklama",\n`;
    trKeys += `    ${p.id}_imp2_v: "Sonuç", ${p.id}_imp2_l: "Açıklama",\n\n`;

    // EN translations placeholder
    enKeys += `    ${p.id}_label: "${p.cat.toUpperCase()}",\n`;
    enKeys += `    ${p.id}_title: "${p.nameLabel} (EN)",\n`;
    enKeys += `    ${p.id}_desc: "Strategic product management process for ${p.nameLabel}.",\n`;
    enKeys += `    ${p.id}_imp1_v: "Result", ${p.id}_imp1_l: "Metric",\n`;
    enKeys += `    ${p.id}_imp2_v: "Result", ${p.id}_imp2_l: "Metric",\n\n`;

    // DE translations placeholder
    deKeys += `    ${p.id}_label: "${p.cat.toUpperCase()}",\n`;
    deKeys += `    ${p.id}_title: "${p.nameLabel} (DE)",\n`;
    deKeys += `    ${p.id}_desc: "Strategischer Produktmanagementprozess für ${p.nameLabel}.",\n`;
    deKeys += `    ${p.id}_imp1_v: "Ergebnis", ${p.id}_imp1_l: "Metrik",\n`;
    deKeys += `    ${p.id}_imp2_v: "Ergebnis", ${p.id}_imp2_l: "Metrik",\n\n`;
});

fs.writeFileSync('generated_html.txt', htmlStr);
fs.writeFileSync('generated_tr.txt', trKeys);
fs.writeFileSync('generated_en.txt', enKeys);
fs.writeFileSync('generated_de.txt', deKeys);

console.log('Generated content files.');
