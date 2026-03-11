const fs = require('fs');

const code = \`// simulations.js - The Simulation Engine

const simData = {
  // YAPI KREDI (Banking)
  'proj-yk-data': {
    device: 'desktop',
    brandColor: '#0054a6',
    screens: [
      {
        type: 'dashboard',
        navbar: { title: 'Data Analysis Center', user: 'Y. Sakar' },
        sidebar: ['Overview', 'Queries', 'Reports', 'Settings'],
        content: [
          { type: 'metrics', data: [ { label: 'Active Models', value: '12' }, { label: 'Data Points', value: '14M+' }, { label: 'Insights Gen', value: '254' } ] },
          { type: 'chart', title: 'Data Processing Volume', style: 'bar' }
        ]
      }
    ]
  },
  'proj-yk-atm': {
    device: 'desktop',
    brandColor: '#0054a6',
    screens: [
      {
        type: 'dashboard',
        navbar: { title: 'ATM Strategy Optimizer', user: 'Y. Sakar' },
        sidebar: ['Map View', 'Partnerships', 'Cost Analysis', 'Competitors'],
        content: [
          { type: 'metrics', data: [ { label: 'Total ATMs', value: '4,250' }, { label: 'Efficiency Gain', value: '+10%' }, { label: 'Risk Areas', value: '14' } ] },
          { type: 'map', title: 'ATM Geographic Distribution', points: 25 }
        ]
      }
    ]
  },
  'proj-yk-payroll': {
    device: 'desktop',
    brandColor: '#0054a6',
    screens: [
      {
        type: 'dashboard',
        navbar: { title: 'Payroll Algo Generator', user: 'Y. Sakar' },
        sidebar: ['New Proposal', 'Active Clients', 'Conversion Rates'],
        content: [
          { type: 'form', title: 'Generate Corporate Proposal', fields: ['Company Name', 'Employee Count', 'Avg Salary'] },
          { type: 'metrics', data: [ { label: 'Win Rate', value: '38%' }, { label: 'Avg ROI', value: '14.2%' } ] }
        ]
      }
    ]
  },

  // GETIR (Quick Commerce)
  'proj-getir-warehouse-web': {
    device: 'desktop',
    brandColor: '#5d3ebc',
    screens: [
      {
        type: 'dashboard',
        navbar: { title: 'Warehouse Management System', user: 'Admin' },
        sidebar: ['Live Inventory', 'Inbound Orders', 'Picking Status', 'Staffing'],
        content: [
          { type: 'metrics', data: [ { label: 'Live Orders', value: '145' }, { label: 'Pick Rate', value: '98%' }, { label: 'Stockouts', value: '2' } ] },
          { type: 'table', title: 'Live Picking Queue', columns: ['Order ID', 'Items', 'Status', 'Picker'] }
        ]
      }
    ]
  },
  'proj-getir-warehouse-mobile': {
    device: 'mobile',
    brandColor: '#5d3ebc',
    screens: [
      {
        type: 'scanner',
        header: 'Picker Terminal',
        actions: [ { label: 'Scan Bin A-14', action: 'success' }, { label: 'Report Missing', action: 'alert' } ]
      }
    ]
  },
  'proj-getir-courier': {
    device: 'mobile',
    brandColor: '#5d3ebc',
    screens: [
      {
        type: 'map-view',
        header: 'Courier App',
        status: { text: 'Delivering Order #8842', color: '#ffcc00' },
        actions: [ { label: 'Mark Delivered', action: 'success' } ]
      }
    ]
  },

  // FEEDAPP
  'proj-feedapp-admin': {
    device: 'desktop',
    brandColor: '#e94e1b',
    screens: [
      {
        type: 'dashboard',
        navbar: { title: 'FeedApp Global Admin', user: 'SuperAdmin' },
        sidebar: ['Users', 'Vendors', 'Campaigns', 'Logistics', 'Settings'],
        content: [
          { type: 'metrics', data: [ { label: 'Active Users', value: '125K' }, { label: 'Vendors', value: '1,240' }, { label: 'Daily Rev', value: '$84K' } ] },
          { type: 'chart', title: 'Order Volume (7 Days)', style: 'line' }
        ]
      }
    ]
  },
  'proj-feedapp-vendor': {
    device: 'mobile',
    brandColor: '#e94e1b',
    screens: [
      {
        type: 'feed',
        header: 'Vendor Portal',
        items: [
          { title: 'New Order #441', desc: '3 items to prepare', type: 'order' },
          { title: 'Payout Processed', desc: '$1,240 sent to bank', type: 'transaction' }
        ],
        actions: [ { label: 'Update Menu', action: 'default' } ]
      }
    ]
  },
  'proj-feedapp-eco-web': {
    device: 'desktop',
    brandColor: '#e94e1b',
    screens: [
      {
        type: 'storefront',
        navbar: { title: 'FeedApp Store', links: ['Home', 'Categories', 'Deals', 'Cart'] },
        content: [
          { type: 'hero-banner', text: 'Special Campaign: 30% Off' },
          { type: 'product-grid', items: 4 }
        ]
      }
    ]
  },
  'proj-feedapp-courier': {
    device: 'mobile',
    brandColor: '#e94e1b',
    screens: [
      {
        type: 'map-view',
        header: 'FeedApp Delivery',
        status: { text: 'Waiting for assignment...', color: '#ccc' },
        actions: [ { label: 'Go Online', action: 'success' } ]
      }
    ]
  },

  // FREELANCE
  'proj-free-expat': {
    device: 'mobile',
    brandColor: '#ff4b4b',
    screens: [
      {
        type: 'dashboard-mobile',
        header: 'Expat Life',
        greeting: 'Hello, Yunus!',
        grid: [ { icon: '📄', label: 'Visa Guide' }, { icon: '🏠', label: 'Housing' }, { icon: '👥', label: 'Community' }, { icon: '💬', label: 'Translate' } ],
        feed: [ { title: 'New Meetup in Berlin', time: '2 mins ago' } ]
      }
    ]
  },
  'proj-free-nav': {
    device: 'mobile',
    brandColor: '#10b981',
    screens: [
      {
        type: 'map-view',
        header: 'NaviPro',
        status: { text: 'Turn right in 400m', color: '#10b981' },
        actions: [ { label: 'End Route', action: 'alert' } ]
      }
    ]
  },
  'proj-free-lang': {
    device: 'desktop',
    brandColor: '#f59e0b',
    screens: [
      {
        type: 'storefront',
        navbar: { title: 'deutschtalk.cafe', links: ['Tutors', 'Classes', 'Pricing', 'Login'] },
        content: [
          { type: 'hero-banner', text: 'Master German with Native Speakers' },
          { type: 'table', title: 'Upcoming Live Sessions', columns: ['Time', 'Topic', 'Level', 'Join'] }
        ]
      }
    ]
  },
  'proj-free-logistics': {
    device: 'desktop',
    brandColor: '#3b82f6',
    screens: [
      {
        type: 'dashboard',
        navbar: { title: 'LogiFlow B2B', user: 'Fleet Manager' },
        sidebar: ['Vehicles', 'Drivers', 'Routes', 'Maintenance'],
        content: [
          { type: 'metrics', data: [ { label: 'Active Trucks', value: '42' }, { label: 'On-Time Deliv.', value: '94%' } ] },
          { type: 'map', title: 'Live Fleet Tracking', points: 15 }
        ]
      }
    ]
  }
};

// State
let currentSimId = null;

function openSimulation(simId) {
  const data = simData[simId];
  if (!data) return;

  currentSimId = simId;
  const modal = document.getElementById('sim-modal');
  const container = document.getElementById('sim-container');
  
  // Clear previous
  container.innerHTML = '';
  
  // Build Frame
  const frame = document.createElement('div');
  frame.className = \`sim-device sim-\${data.device}\`;
  frame.style.setProperty('--brand', data.brandColor);
  
  // Device Hardware specifics
  if (data.device === 'mobile') {
    frame.innerHTML = \`<div class="sim-notch"></div><div class="sim-screen" id="sim-screen"></div><div class="sim-home-btn"></div>\`;
  } else {
    frame.innerHTML = \`<div class="sim-browser-bar"><span class="mac-btn close"></span><span class="mac-btn min"></span><span class="mac-btn max"></span><div class="sim-url">app.product.com</div></div><div class="sim-screen" id="sim-screen"></div>\`;
  }
  
  container.appendChild(frame);
  
  // Render Content
  renderScreen(data.screens[0], document.getElementById('sim-screen'));
  
  modal.classList.add('active');
  document.body.style.overflow = 'hidden';
}

function closeSimulation() {
  currentSimId = null;
  document.getElementById('sim-modal').classList.remove('active');
  document.body.style.overflow = '';
}

function renderScreen(screenData, screenEl) {
  let html = '';
  
  if (screenData.type === 'dashboard') {
    html += \`<div class="sim-app-layout">
      <div class="sim-sidebar">
        \${screenData.sidebar.map(item => \`<div class="sim-sidebar-item">\${item}</div>\`).join('')}
      </div>
      <div class="sim-main">
        <div class="sim-header"><h2>\${screenData.navbar.title}</h2><div class="sim-user">\${screenData.navbar.user}</div></div>
        <div class="sim-content">\`;
        
    screenData.content.forEach(c => {
      html += renderContentBlock(c);
    });
    
    html += \`</div></div></div>\`;
  } 
  else if (screenData.type === 'map-view') {
    html += \`<div class="sim-mobile-layout">
      <div class="sim-m-header">\${screenData.header}</div>
      <div class="sim-m-map-bg"></div>
      <div class="sim-m-bottom-sheet">
         <div class="sim-m-status" style="color: \${screenData.status.color}">\${screenData.status.text}</div>
         \${screenData.actions.map(a => \`<button class="sim-m-btn" onclick="simAction('\${a.action}', this)">\${a.label}</button>\`).join('')}
      </div>
    </div>\`;
  }
  else if (screenData.type === 'scanner') {
    html += \`<div class="sim-mobile-layout bg-dark">
      <div class="sim-m-header">\${screenData.header}</div>
      <div class="sim-m-scanner-viewport"><div class="sim-scan-line"></div></div>
      <div class="sim-m-actions">
         \${screenData.actions.map(a => \`<button class="sim-m-btn \${a.action === 'alert' ? 'btn-red' : ''}" onclick="simAction('\${a.action}', this)">\${a.label}</button>\`).join('')}
      </div>
    </div>\`;
  }
  else if (screenData.type === 'dashboard-mobile') {
     html += \`<div class="sim-mobile-layout">
      <div class="sim-m-header">\${screenData.header}</div>
      <div class="sim-m-greeting">\${screenData.greeting}</div>
      <div class="sim-m-grid">
         \${screenData.grid.map(g => \`<div class="sim-m-grid-item"><span class="sim-m-icon">\${g.icon}</span><span>\${g.label}</span></div>\`).join('')}
      </div>
      <div class="sim-m-feed-list">
         \${screenData.feed.map(f => \`<div class="sim-m-feed-item"><strong>\${f.title}</strong><small>\${f.time}</small></div>\`).join('')}
      </div>
    </div>\`;
  }
  else if (screenData.type === 'feed') {
    html += \`<div class="sim-mobile-layout">
      <div class="sim-m-header">\${screenData.header}</div>
      <div class="sim-m-feed-list">
         \${screenData.items.map(f => \`<div class="sim-m-feed-item"><strong>\${f.title}</strong><small>\${f.desc}</small></div>\`).join('')}
      </div>
      <div class="sim-m-actions">
         \${screenData.actions.map(a => \`<button class="sim-m-btn" onclick="simAction('\${a.action}', this)">\${a.label}</button>\`).join('')}
      </div>
    </div>\`;
  }
  else if (screenData.type === 'storefront') {
    html += \`<div class="sim-app-layout layout-top">
      <div class="sim-header">
        <h2>\${screenData.navbar.title}</h2>
        <div class="sim-nav-links">\${screenData.navbar.links.map(l => \`<span>\${l}</span>\`).join('')}</div>
      </div>
      <div class="sim-content storefront-content">\`;
      
      screenData.content.forEach(c => {
        html += renderContentBlock(c);
      });
      
    html += \`</div></div>\`;
  }
  
  screenEl.innerHTML = html;
}

function renderContentBlock(c) {
  if (c.type === 'metrics') {
    return \`<div class="sim-metrics-row">
      \${c.data.map(m => \`<div class="sim-metric-card"><div class="sim-metric-val">\${m.value}</div><div class="sim-metric-lbl">\${m.label}</div></div>\`).join('')}
    </div>\`;
  }
  if (c.type === 'chart') {
    return \`<div class="sim-card"><div class="sim-card-title">\${c.title}</div><div class="sim-mock-chart \${c.style}"></div></div>\`;
  }
  if (c.type === 'table') {
    return \`<div class="sim-card"><div class="sim-card-title">\${c.title}</div>
      <div class="sim-mock-table">
        <div class="sim-table-header">\${c.columns.map(col => \`<span>\${col}</span>\`).join('')}</div>
        <div class="sim-table-row"><span>1042</span><span>3 Items</span><span>Pending</span><span>-</span></div>
        <div class="sim-table-row"><span>1041</span><span>12 Items</span><span>Picking</span><span>Ahmet</span></div>
        <div class="sim-table-row"><span>1040</span><span>1 Item</span><span>Packed</span><span>Mehmet</span></div>
      </div>
    </div>\`;
  }
  if (c.type === 'map') {
    return \`<div class="sim-card"><div class="sim-card-title">\${c.title}</div><div class="sim-mock-map"></div></div>\`;
  }
  if (c.type === 'form') {
    return \`<div class="sim-card"><div class="sim-card-title">\${c.title}</div>
      \${c.fields.map(f => \`<div class="sim-mock-input">\${f}</div>\`).join('')}
      <button class="sim-m-btn" style="margin-top: 10px;" onclick="simAction('success', this)">Generate</button>
    </div>\`;
  }
  if (c.type === 'hero-banner') {
    return \`<div class="sim-store-hero"><h2>\${c.text}</h2></div>\`;
  }
  if (c.type === 'product-grid') {
    let gridHtml = '<div class="sim-store-grid">';
    for(let i=0; i<c.items; i++) {
        gridHtml += '<div class="sim-store-item"><div class="sim-store-img"></div><div class="sim-store-info">Product Name<br/>$19.99</div></div>';
    }
    gridHtml += '</div>';
    return gridHtml;
  }
  return '';
}

function simAction(actionType, btn) {
  const originalText = btn.innerText;
  
  if (actionType === 'success') {
    btn.innerText = '✓ Success';
    btn.style.backgroundColor = '#10b981';
    btn.style.color = '#fff';
    btn.style.borderColor = '#10b981';
  } else if (actionType === 'alert') {
    btn.innerText = '⚠️ Alert Sent';
    btn.style.backgroundColor = '#ef4444';
    btn.style.color = '#fff';
    btn.style.borderColor = '#ef4444';
  } else {
    btn.innerText = 'Processing...';
  }
  
  setTimeout(() => {
    btn.innerText = originalText;
    btn.style.backgroundColor = '';
    btn.style.color = '';
    btn.style.borderColor = '';
  }, 2000);
}

// Close modal when clicking outside
window.addEventListener('click', (e) => {
  const modal = document.getElementById('sim-modal');
  if (e.target === modal) {
    closeSimulation();
  }
});\`;

fs.writeFileSync('/Users/yunusemresakar/.gemini/antigravity/scratch/pm-portfolio/simulations.js', code);
console.log('Done');
