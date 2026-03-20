/**
 * Main application entry point.
 * Initializes theme, renders KPI cards, transaction table, and charts.
 */

import './styles/variables.css';
import './styles/base.css';
import './styles/components.css';
import './styles/layout.css';

import { kpiData, transactions, statusMap } from './data.js';
import { initTheme } from './theme.js';
import { createBarChart, createDoughnutChart, updateChartsTheme } from './charts.js';

/** Format a number as Korean Won */
function formatWon(amount) {
  return `₩${amount.toLocaleString('ko-KR')}`;
}

/** Format date string for display */
function formatDate(dateStr) {
  const d = new Date(dateStr);
  return `${d.getMonth() + 1}/${d.getDate()}`;
}

/** Render KPI cards into the grid */
function renderKPICards() {
  const grid = document.getElementById('kpi-grid');
  if (!grid) return;

  grid.innerHTML = kpiData.map((kpi) => `
    <div class="kpi-card" style="background: ${kpi.gradient}">
      <span class="kpi-card__icon">${kpi.icon}</span>
      <div class="kpi-card__value">${kpi.value}</div>
      <div class="kpi-card__label">${kpi.label}</div>
      <div class="kpi-card__change">
        ${kpi.positive ? '↑' : '↓'} ${kpi.change}
      </div>
    </div>
  `).join('');
}

/** Render the transactions table */
function renderTransactions() {
  const tbody = document.getElementById('transactions-body');
  const countBadge = document.getElementById('transaction-count');
  if (!tbody) return;

  if (countBadge) {
    countBadge.textContent = `${transactions.length}건`;
  }

  tbody.innerHTML = transactions.map((tx) => {
    const status = statusMap[tx.status];
    return `
      <tr>
        <td>${formatDate(tx.date)}</td>
        <td>${tx.customer}</td>
        <td>${tx.product}</td>
        <td>${tx.category}</td>
        <td class="text-right amount">${formatWon(tx.amount)}</td>
        <td><span class="badge ${status.class}">${status.icon} ${status.label}</span></td>
      </tr>
    `;
  }).join('');
}

/** Set the current date display */
function setCurrentDate() {
  const el = document.getElementById('current-date');
  if (!el) return;

  const now = new Date();
  const options = { year: 'numeric', month: 'long', day: 'numeric', weekday: 'short' };
  el.textContent = now.toLocaleDateString('ko-KR', options);
}

/** App initialization */
function init() {
  setCurrentDate();
  renderKPICards();
  renderTransactions();

  // Initialize theme with chart update callback
  initTheme((theme) => {
    updateChartsTheme();
  });

  // Initialize charts
  createBarChart();
  createDoughnutChart();
}

// Boot
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
