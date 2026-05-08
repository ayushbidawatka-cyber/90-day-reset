/* ── Mock Data ── */
const DATA = {
  2026: {
    months: ['Jan', 'Feb', 'Mar', 'Apr', 'May'],
    revenue: [182400, 214800, 197600, 241200, 268500],
    prevRevenue: [158000, 189000, 172000, 210000, 234000],
    ordersThisMonth: 47,
    ordersLastMonth: 41,
    activeCustomers: 83,
    prevCustomers: 74,
  },
  2025: {
    months: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
    revenue: [158000,189000,172000,210000,234000,258000,271000,248000,229000,261000,285000,302000],
    prevRevenue: [131000,152000,143000,171000,196000,212000,228000,205000,188000,217000,243000,262000],
    ordersThisMonth: 51,
    ordersLastMonth: 47,
    activeCustomers: 78,
    prevCustomers: 65,
  },
  2024: {
    months: ['Jan','Feb','Mar','Apr','May','Jun','Jul','Aug','Sep','Oct','Nov','Dec'],
    revenue: [131000,152000,143000,171000,196000,212000,228000,205000,188000,217000,243000,262000],
    prevRevenue: [112000,128000,119000,144000,165000,180000,197000,176000,161000,188000,211000,229000],
    ordersThisMonth: 44,
    ordersLastMonth: 38,
    activeCustomers: 65,
    prevCustomers: 54,
  },
};

const PRODUCTS = [
  { name: 'Concrete Pavers',  revenue: 432800, color: '#2a5c3f' },
  { name: 'Brick Pavers',     revenue: 298400, color: '#c55a2a' },
  { name: 'Natural Stone',    revenue: 214600, color: '#6b7280' },
  { name: 'Porcelain Pavers', revenue: 136200, color: '#1d4ed8' },
  { name: 'Travertine',       revenue:  82500, color: '#b45309' },
];

const CUSTOMERS = [
  { name: 'ABC Landscaping',     orders: 34, revenue: 198400 },
  { name: 'Metro Contractors',   orders: 28, revenue: 176200 },
  { name: 'Green Spaces LLC',    orders: 21, revenue: 143800 },
  { name: 'Sunset Homes',        orders: 18, revenue: 112500 },
  { name: 'CityBuild Co.',       orders: 15, revenue:  94300 },
  { name: 'Horizon Hardscapes',  orders: 12, revenue:  78600 },
];

const ORDERS = [
  { id: 'OP-2026-0192', customer: 'ABC Landscaping',    product: 'Concrete Pavers', qty: 2800, amount: 22400, date: '2026-05-07', status: 'Pending'   },
  { id: 'OP-2026-0191', customer: 'Metro Contractors',  product: 'Natural Stone',   qty: 1500, amount: 18750, date: '2026-05-06', status: 'Invoiced'  },
  { id: 'OP-2026-0190', customer: 'Sunset Homes',       product: 'Brick Pavers',    qty: 3200, amount: 16000, date: '2026-05-05', status: 'Delivered' },
  { id: 'OP-2026-0189', customer: 'Green Spaces LLC',   product: 'Porcelain Pavers',qty:  900, amount: 13500, date: '2026-05-04', status: 'Delivered' },
  { id: 'OP-2026-0188', customer: 'CityBuild Co.',      product: 'Concrete Pavers', qty: 4100, amount: 32800, date: '2026-05-03', status: 'Invoiced'  },
  { id: 'OP-2026-0187', customer: 'Horizon Hardscapes', product: 'Travertine',      qty:  640, amount:  9600, date: '2026-05-02', status: 'Pending'   },
  { id: 'OP-2026-0186', customer: 'ABC Landscaping',    product: 'Brick Pavers',    qty: 2200, amount: 11000, date: '2026-05-01', status: 'Delivered' },
  { id: 'OP-2026-0185', customer: 'Metro Contractors',  product: 'Concrete Pavers', qty: 3600, amount: 28800, date: '2026-04-30', status: 'Invoiced'  },
  { id: 'OP-2026-0184', customer: 'Sunset Homes',       product: 'Natural Stone',   qty:  780, amount: 11700, date: '2026-04-29', status: 'Delivered' },
  { id: 'OP-2026-0183', customer: 'Green Spaces LLC',   product: 'Porcelain Pavers',qty: 1100, amount: 16500, date: '2026-04-28', status: 'Cancelled' },
  { id: 'OP-2026-0182', customer: 'CityBuild Co.',      product: 'Travertine',      qty:  920, amount: 13800, date: '2026-04-27', status: 'Invoiced'  },
  { id: 'OP-2026-0181', customer: 'ABC Landscaping',    product: 'Natural Stone',   qty: 2100, amount: 26250, date: '2026-04-26', status: 'Delivered' },
];

/* ── State ── */
let currentYear = 2026;
let currentFilter = 'all';
let revenueChart = null;
let productChart = null;

/* ── Helpers ── */
const fmt  = v => '$' + v.toLocaleString();
const pct  = (curr, prev) => (((curr - prev) / prev) * 100).toFixed(1);
const sign = v => v >= 0 ? '+' + v : String(v);

function setBadge(id, current, previous) {
  const el = document.getElementById(id);
  const diff = pct(current, previous);
  el.textContent = sign(diff) + '%';
  el.className = 'kpi-badge ' + (diff >= 0 ? 'positive' : 'negative');
}

/* ── KPI render ── */
function renderKPIs(year) {
  const d = DATA[year];
  const totalRev  = d.revenue.reduce((a, b) => a + b, 0);
  const prevRev   = d.prevRevenue.reduce((a, b) => a + b, 0);
  const aov       = Math.round(totalRev / (d.ordersThisMonth * d.months.length));
  const prevAOV   = Math.round(prevRev  / (d.ordersLastMonth * d.months.length));

  document.getElementById('kpiRevenue').textContent   = fmt(totalRev);
  document.getElementById('kpiOrders').textContent    = d.ordersThisMonth;
  document.getElementById('kpiAOV').textContent       = fmt(aov);
  document.getElementById('kpiCustomers').textContent = d.activeCustomers;

  setBadge('kpiRevenueBadge',   totalRev,             prevRev);
  setBadge('kpiOrdersBadge',    d.ordersThisMonth,    d.ordersLastMonth);
  setBadge('kpiAOVBadge',       aov,                  prevAOV);
  setBadge('kpiCustomersBadge', d.activeCustomers,    d.prevCustomers);
}

/* ── Revenue chart ── */
function renderRevenueChart(year) {
  const d = DATA[year];
  document.getElementById('revenueChartSubtitle').textContent =
    year === 2026 ? 'Jan – May 2026 vs prior year' : `Full year ${year} vs prior year`;

  const ctx = document.getElementById('revenueChart').getContext('2d');
  if (revenueChart) revenueChart.destroy();

  revenueChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: d.months,
      datasets: [
        {
          label: String(year),
          data: d.revenue,
          backgroundColor: 'rgba(42,92,63,.85)',
          borderRadius: 6,
          borderSkipped: false,
        },
        {
          label: String(year - 1),
          data: d.prevRevenue,
          backgroundColor: 'rgba(197,90,42,.35)',
          borderRadius: 6,
          borderSkipped: false,
        },
      ],
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      plugins: {
        legend: {
          position: 'top',
          align: 'end',
          labels: { boxWidth: 12, boxHeight: 12, borderRadius: 3, useBorderRadius: true, font: { size: 12 } },
        },
        tooltip: {
          callbacks: {
            label: ctx => ' ' + fmt(ctx.parsed.y),
          },
        },
      },
      scales: {
        x: { grid: { display: false }, ticks: { font: { size: 12 } } },
        y: {
          grid: { color: '#f0ede8' },
          ticks: {
            font: { size: 11 },
            callback: v => '$' + (v >= 1000 ? (v/1000).toFixed(0) + 'k' : v),
          },
        },
      },
    },
  });
}

/* ── Product chart ── */
function renderProductChart() {
  const total = PRODUCTS.reduce((a, p) => a + p.revenue, 0);
  const ctx = document.getElementById('productChart').getContext('2d');
  if (productChart) productChart.destroy();

  productChart = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: PRODUCTS.map(p => p.name),
      datasets: [{
        data: PRODUCTS.map(p => p.revenue),
        backgroundColor: PRODUCTS.map(p => p.color),
        borderWidth: 2,
        borderColor: '#ffffff',
        hoverOffset: 8,
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: true,
      cutout: '65%',
      plugins: {
        legend: { display: false },
        tooltip: {
          callbacks: {
            label: ctx => ' ' + fmt(ctx.parsed) + ' (' + ((ctx.parsed / total) * 100).toFixed(1) + '%)',
          },
        },
      },
    },
  });

  const legend = document.getElementById('productLegend');
  legend.innerHTML = PRODUCTS.map(p => `
    <div class="legend-item">
      <span class="legend-dot-label">
        <span class="legend-dot" style="background:${p.color}"></span>
        ${p.name}
      </span>
      <span class="legend-pct">${((p.revenue / total) * 100).toFixed(1)}%</span>
    </div>`).join('');
}

/* ── Customers table ── */
function renderCustomers() {
  const rankClass = i => ['rank-1','rank-2','rank-3'][i] || 'rank-other';
  document.getElementById('customersBody').innerHTML = CUSTOMERS.map((c, i) => `
    <tr>
      <td><span class="rank-badge ${rankClass(i)}">${i + 1}</span></td>
      <td>${c.name}</td>
      <td>${c.orders}</td>
      <td>${fmt(c.revenue)}</td>
    </tr>`).join('');
}

/* ── Orders table ── */
function renderOrders(filter) {
  const rows = filter === 'all' ? ORDERS : ORDERS.filter(o => o.status === filter);
  document.getElementById('ordersBody').innerHTML = rows.map(o => `
    <tr>
      <td style="font-family:monospace;font-size:12px">${o.id}</td>
      <td>${o.customer}</td>
      <td>${o.product}</td>
      <td>${o.qty.toLocaleString()}</td>
      <td>${fmt(o.amount)}</td>
      <td>${o.date}</td>
      <td><span class="status-badge status-${o.status}">${o.status}</span></td>
    </tr>`).join('');
}

function filterOrders(status, btn) {
  currentFilter = status;
  document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
  btn.classList.add('active');
  renderOrders(status);
}

/* ── CSV export ── */
function exportCSV() {
  const header = ['Order #','Customer','Product','Qty (sqft)','Amount','Date','Status'];
  const rows   = ORDERS.map(o =>
    [o.id, o.customer, o.product, o.qty, o.amount, o.date, o.status].join(',')
  );
  const csv  = [header.join(','), ...rows].join('\n');
  const blob = new Blob([csv], { type: 'text/csv' });
  const a    = document.createElement('a');
  a.href     = URL.createObjectURL(blob);
  a.download = `omi-pavers-orders-${currentYear}.csv`;
  a.click();
}

/* ── Period selector ── */
document.getElementById('periodSelect').addEventListener('change', function () {
  currentYear = Number(this.value);
  renderKPIs(currentYear);
  renderRevenueChart(currentYear);
});

/* ── Init ── */
renderKPIs(currentYear);
renderRevenueChart(currentYear);
renderProductChart();
renderCustomers();
renderOrders('all');
