/**
 * Chart rendering module.
 * Creates and manages Chart.js instances with theme-aware colors.
 */

import {
  Chart,
  BarController,
  DoughnutController,
  BarElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend,
} from 'chart.js';
import { monthlySales, categoryData } from './data.js';
import { getCurrentTheme } from './theme.js';

// Register only needed components (tree-shakeable)
Chart.register(
  BarController,
  DoughnutController,
  BarElement,
  ArcElement,
  CategoryScale,
  LinearScale,
  Tooltip,
  Legend
);

let barChart = null;
let doughnutChart = null;

/** Get theme-aware chart colors */
function getChartColors() {
  const theme = getCurrentTheme();
  const isDark = theme === 'dark';
  return {
    gridColor: isDark ? 'rgba(255,255,255,0.06)' : 'rgba(0,0,0,0.06)',
    textColor: isDark ? '#94a3b8' : '#6b7280',
    barGradientStart: isDark ? '#6366f1' : '#6366f1',
    barGradientEnd: isDark ? '#a78bfa' : '#818cf8',
    barHover: isDark ? '#a5b4fc' : '#4f46e5',
    tooltipBg: isDark ? '#1e293b' : '#1a1d23',
    tooltipText: '#ffffff',
    categoryColors: isDark ? categoryData.colors.dark : categoryData.colors.light,
  };
}

/** Create a gradient for the bar chart */
function createBarGradient(ctx, chartArea, startColor, endColor) {
  if (!chartArea) return startColor;
  const gradient = ctx.createLinearGradient(0, chartArea.bottom, 0, chartArea.top);
  gradient.addColorStop(0, startColor);
  gradient.addColorStop(1, endColor);
  return gradient;
}

/** Format currency for tooltips */
function formatCurrency(value) {
  return `₩${(value).toLocaleString('ko-KR')}만`;
}

/** Shared tooltip config */
function getTooltipConfig(colors) {
  return {
    backgroundColor: colors.tooltipBg,
    titleColor: colors.tooltipText,
    bodyColor: colors.tooltipText,
    titleFont: { family: "'Inter', sans-serif", size: 13, weight: '600' },
    bodyFont: { family: "'Inter', sans-serif", size: 12 },
    padding: 12,
    cornerRadius: 10,
    displayColors: true,
    boxPadding: 4,
  };
}

/** Initialize the monthly sales bar chart */
export function createBarChart() {
  const ctx = document.getElementById('monthly-chart');
  if (!ctx) return;

  const colors = getChartColors();

  barChart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: monthlySales.labels,
      datasets: [{
        label: '매출',
        data: monthlySales.data,
        backgroundColor: function(context) {
          const chart = context.chart;
          const { ctx: c, chartArea } = chart;
          return createBarGradient(c, chartArea, colors.barGradientStart, colors.barGradientEnd);
        },
        hoverBackgroundColor: colors.barHover,
        borderRadius: 8,
        borderSkipped: false,
        maxBarThickness: 40,
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      animation: {
        duration: 800,
        easing: 'easeOutQuart',
      },
      interaction: {
        intersect: false,
        mode: 'index',
      },
      plugins: {
        legend: { display: false },
        tooltip: {
          ...getTooltipConfig(colors),
          callbacks: {
            label: (ctx) => ` ${formatCurrency(ctx.parsed.y)}`,
          },
        },
      },
      scales: {
        x: {
          grid: { display: false },
          ticks: {
            color: colors.textColor,
            font: { family: "'Inter', sans-serif", size: 11, weight: '500' },
          },
          border: { display: false },
        },
        y: {
          grid: {
            color: colors.gridColor,
            drawBorder: false,
          },
          ticks: {
            color: colors.textColor,
            font: { family: "'Inter', sans-serif", size: 11 },
            callback: (val) => `₩${val.toLocaleString('ko-KR')}`,
          },
          border: { display: false },
          beginAtZero: true,
        },
      },
    },
  });
}

/** Initialize the category doughnut chart */
export function createDoughnutChart() {
  const ctx = document.getElementById('category-chart');
  if (!ctx) return;

  const colors = getChartColors();

  doughnutChart = new Chart(ctx, {
    type: 'doughnut',
    data: {
      labels: categoryData.labels,
      datasets: [{
        data: categoryData.data,
        backgroundColor: colors.categoryColors,
        hoverBackgroundColor: colors.categoryColors.map(c => c + 'dd'),
        borderWidth: 0,
        hoverOffset: 8,
      }],
    },
    options: {
      responsive: true,
      maintainAspectRatio: false,
      cutout: '62%',
      animation: {
        animateRotate: true,
        duration: 1000,
        easing: 'easeOutQuart',
      },
      plugins: {
        legend: {
          position: 'bottom',
          labels: {
            color: colors.textColor,
            font: { family: "'Inter', sans-serif", size: 12, weight: '500' },
            padding: 16,
            usePointStyle: true,
            pointStyle: 'circle',
          },
        },
        tooltip: {
          ...getTooltipConfig(colors),
          callbacks: {
            label: (ctx) => ` ${ctx.label}: ${ctx.parsed}%`,
          },
        },
      },
    },
  });
}

/** Update chart colors when theme changes */
export function updateChartsTheme() {
  const colors = getChartColors();

  if (barChart) {
    barChart.options.scales.x.ticks.color = colors.textColor;
    barChart.options.scales.y.ticks.color = colors.textColor;
    barChart.options.scales.y.grid.color = colors.gridColor;
    barChart.options.plugins.tooltip = {
      ...barChart.options.plugins.tooltip,
      ...getTooltipConfig(colors),
    };
    barChart.data.datasets[0].hoverBackgroundColor = colors.barHover;
    barChart.update('none');
  }

  if (doughnutChart) {
    doughnutChart.data.datasets[0].backgroundColor = colors.categoryColors;
    doughnutChart.options.plugins.legend.labels.color = colors.textColor;
    doughnutChart.options.plugins.tooltip = {
      ...doughnutChart.options.plugins.tooltip,
      ...getTooltipConfig(colors),
    };
    doughnutChart.update('none');
  }
}
