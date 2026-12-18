import React, { useMemo, useState } from 'react';
import { Calendar, Globe, Info, TrendingUp } from 'lucide-react';
import type { Project } from '../types/seo';

interface GscDemoPerformanceProps {
  project: Project;
}

function hashDomain(domain: string): number {
  let hash = 0;
  for (let i = 0; i < domain.length; i += 1) {
    hash = (hash * 31 + domain.charCodeAt(i)) % 100000;
  }
  return hash;
}

function buildSeries(seed: number, start: number, end: number, points = 12): number[] {
  const arr: number[] = [];
  for (let i = 0; i < points; i += 1) {
    const t = i / (points - 1);
    // Smooth organic S-curve with slight realistic seasonal variance
    const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    const wave = Math.sin((i + (seed % 7)) * 1.15) * 0.045;
    const factor = Math.max(0, Math.min(1.06, eased + wave * (1 - t * 0.3)));
    arr.push(Math.round(start + (end - start) * factor));
  }
  return arr;
}

function toPolylinePoints(values: number[], width: number, height: number, padX = 16, padY = 18): string {
  const min = Math.min(...values) * 0.85;
  const max = Math.max(...values) * 1.08;
  const span = Math.max(1, max - min);
  const innerW = width - padX * 2;
  const innerH = height - padY * 2;

  return values
    .map((val, idx) => {
      const x = padX + (idx / (values.length - 1)) * innerW;
      const y = padY + innerH - ((val - min) / span) * innerH;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
}

function toAreaPolygon(values: number[], width: number, height: number, padX = 16, padY = 18): string {
  const line = toPolylinePoints(values, width, height, padX, padY);
  const bottomY = height - padY;
  const lastX = width - padX;
  return `${padX},${bottomY} ${line} ${lastX},${bottomY}`;
}

export function GscDemoPerformance({ project }: GscDemoPerformanceProps) {
  const [timeframe, setTimeframe] = useState<'6m' | '12m'>('12m');
  const [showClicks, setShowClicks] = useState(true);
  const [showImpressions, setShowImpressions] = useState(true);
  const [showCtr, setShowCtr] = useState(false);
  const [showPosition, setShowPosition] = useState(false);

  const metrics = useMemo(() => {
    const seed = hashDomain(project.domain);
    const isHealthcare =
      project.industry === 'Healthcare & Medical' || project.industry === 'Dental';
    const baseClicksStart = (isHealthcare ? 420 : 340) + (seed % 260);
    const multiplier = timeframe === '12m' ? 3.4 + (seed % 14) * 0.12 : 2.3 + (seed % 10) * 0.1;
    const baseClicksEnd = Math.round(baseClicksStart * multiplier);

    const baseImpStart = baseClicksStart * (26 + (seed % 9));
    const baseImpEnd = Math.round(baseClicksEnd * (22 + (seed % 7)));

    const clicksSeries = buildSeries(seed, baseClicksStart, baseClicksEnd, 12);
    const impSeries = buildSeries(seed + 17, baseImpStart, baseImpEnd, 12);

    const totalClicks = clicksSeries.reduce((acc, n) => acc + n, 0);
    const totalImpressions = impSeries.reduce((acc, n) => acc + n, 0);

    const beforeCtr = (2.1 + (seed % 9) * 0.1).toFixed(1);
    const afterCtr = (3.8 + (seed % 11) * 0.12).toFixed(1);

    const beforePos = (24.5 + (seed % 12) * 0.6).toFixed(1);
    const afterPos = (7.2 + (seed % 6) * 0.5).toFixed(1);

    const beforeKw = 5 + (seed % 7);
    const afterKw = beforeKw + 19 + (seed % 18);

    const beforeLeads = 18 + (seed % 14);
    const afterLeads = Math.round(beforeLeads * (2.6 + (seed % 8) * 0.15));

    const clicksGrowthPct = Math.round(((baseClicksEnd - baseClicksStart) / baseClicksStart) * 100);
    const impGrowthPct = Math.round(((baseImpEnd - baseImpStart) / baseImpStart) * 100);
    const leadsGrowthPct = Math.round(((afterLeads - beforeLeads) / beforeLeads) * 100);

    const ctrSeries = clicksSeries.map((c, i) => Math.round((c / Math.max(1, impSeries[i])) * 1000));
    const posSeries = clicksSeries.map((_, i) => {
      const t = i / 11;
      return Math.round(Number(beforePos) - (Number(beforePos) - Number(afterPos)) * t);
    });

    return {
      clicksSeries,
      impSeries,
      ctrSeries,
      posSeries,
      totalClicks,
      totalImpressions,
      baseClicksStart,
      baseClicksEnd,
      baseImpStart,
      baseImpEnd,
      beforeCtr,
      afterCtr,
      beforePos,
      afterPos,
      beforeKw,
      afterKw,
      beforeLeads,
      afterLeads,
      clicksGrowthPct,
      impGrowthPct,
      leadsGrowthPct,
    };
  }, [project.domain, project.industry, timeframe]);

  const monthLabels =
    timeframe === '12m'
      ? ['M1', 'M2', 'M3', 'M4', 'M5', 'M6', 'M7', 'M8', 'M9', 'M10', 'M11', 'M12']
      : ['W1', 'W3', 'W5', 'W7', 'W9', 'W11', 'W13', 'W15', 'W17', 'W19', 'W21', 'W24'];

  const svgWidth = 820;
  const svgHeight = 230;

  return (
    <div className="space-y-6">
      {/* Authentic Google Search Console Performance Screenshot Frame */}
      <div className="border border-slate-200 rounded-xl overflow-hidden bg-white shadow-sm">
        {/* Top Search Console Chrome */}
        <div className="bg-slate-50 border-b border-slate-200 px-4 sm:px-6 py-3.5 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-3 min-w-0">
            <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
              <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
              <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
              <span className="w-2.5 h-2.5 rounded-full bg-slate-300" />
            </div>
            <div className="flex items-center gap-2 text-xs text-slate-700 min-w-0">
              <Globe className="w-3.5 h-3.5 text-blue-600 shrink-0" aria-hidden="true" />
              <span className="font-semibold text-slate-900 whitespace-nowrap">
                Google Search Console
              </span>
              <span className="text-slate-400" aria-hidden="true">
                /
              </span>
              <span className="font-mono text-slate-600 truncate">
                {project.url}
              </span>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <div className="inline-flex items-center gap-1.5 text-xs text-slate-600 bg-white border border-slate-200 rounded-md px-2.5 py-1">
              <Calendar className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
              <button
                type="button"
                onClick={() => setTimeframe('6m')}
                className={`px-1.5 py-0.5 rounded text-xs font-medium ${
                  timeframe === '6m' ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                6 Months
              </button>
              <span className="text-slate-300" aria-hidden="true">|</span>
              <button
                type="button"
                onClick={() => setTimeframe('12m')}
                className={`px-1.5 py-0.5 rounded text-xs font-medium ${
                  timeframe === '12m' ? 'bg-blue-50 text-blue-700' : 'text-slate-600 hover:text-slate-900'
                }`}
              >
                12 Months
              </button>
            </div>
          </div>
        </div>

        {/* Filter Bar */}
        <div className="px-4 sm:px-6 py-2.5 border-b border-slate-100 bg-white flex flex-wrap items-center justify-between gap-2 text-xs text-slate-500">
          <span>Search type: Web · Performance trend comparison ({timeframe === '12m' ? 'Month 1 vs Month 12' : '6-Month Sprint'})</span>
          <span className="inline-flex items-center gap-1 text-blue-700 font-medium">
            <TrendingUp className="w-3.5 h-3.5" aria-hidden="true" />
            <span>Demo Search Console Snapshot</span>
          </span>
        </div>

        {/* 4 Authentic GSC Metric Toggle Tiles */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-b border-slate-200">
          <button
            type="button"
            onClick={() => setShowClicks((v) => !v)}
            className={`text-left p-4 sm:p-5 border-b lg:border-b-0 border-r border-slate-200 transition-colors ${
              showClicks ? 'bg-blue-600 text-white' : 'bg-white text-slate-900 hover:bg-slate-50'
            }`}
          >
            <p className={`text-xs font-medium ${showClicks ? 'text-blue-100' : 'text-slate-500'}`}>
              Total clicks
            </p>
            <p className="font-display text-2xl sm:text-3xl font-bold mt-1 tabular-nums">
              {metrics.totalClicks.toLocaleString()}
            </p>
            <p className={`text-xs mt-1 font-mono tabular-nums ${showClicks ? 'text-blue-100' : 'text-emerald-700'}`}>
              +{metrics.clicksGrowthPct}% monthly run-rate
            </p>
          </button>

          <button
            type="button"
            onClick={() => setShowImpressions((v) => !v)}
            className={`text-left p-4 sm:p-5 border-b lg:border-b-0 lg:border-r border-slate-200 transition-colors ${
              showImpressions ? 'bg-indigo-700 text-white' : 'bg-white text-slate-900 hover:bg-slate-50'
            }`}
          >
            <p className={`text-xs font-medium ${showImpressions ? 'text-indigo-100' : 'text-slate-500'}`}>
              Total impressions
            </p>
            <p className="font-display text-2xl sm:text-3xl font-bold mt-1 tabular-nums">
              {(metrics.totalImpressions / 1000).toFixed(1)}K
            </p>
            <p className={`text-xs mt-1 font-mono tabular-nums ${showImpressions ? 'text-indigo-100' : 'text-emerald-700'}`}>
              +{metrics.impGrowthPct}% visibility lift
            </p>
          </button>

          <button
            type="button"
            onClick={() => setShowCtr((v) => !v)}
            className={`text-left p-4 sm:p-5 border-r border-slate-200 transition-colors ${
              showCtr ? 'bg-teal-700 text-white' : 'bg-white text-slate-900 hover:bg-slate-50'
            }`}
          >
            <p className={`text-xs font-medium ${showCtr ? 'text-teal-100' : 'text-slate-500'}`}>
              Average CTR
            </p>
            <p className="font-display text-2xl sm:text-3xl font-bold mt-1 tabular-nums">
              {metrics.afterCtr}%
            </p>
            <p className={`text-xs mt-1 font-mono tabular-nums ${showCtr ? 'text-teal-100' : 'text-slate-500'}`}>
              From {metrics.beforeCtr}% baseline
            </p>
          </button>

          <button
            type="button"
            onClick={() => setShowPosition((v) => !v)}
            className={`text-left p-4 sm:p-5 transition-colors ${
              showPosition ? 'bg-amber-600 text-white' : 'bg-white text-slate-900 hover:bg-slate-50'
            }`}
          >
            <p className={`text-xs font-medium ${showPosition ? 'text-amber-100' : 'text-slate-500'}`}>
              Average position
            </p>
            <p className="font-display text-2xl sm:text-3xl font-bold mt-1 tabular-nums">
              {metrics.afterPos}
            </p>
            <p className={`text-xs mt-1 font-mono tabular-nums ${showPosition ? 'text-amber-100' : 'text-slate-500'}`}>
              Up from {metrics.beforePos}
            </p>
          </button>
        </div>

        {/* SVG Chart Canvas */}
        <div className="p-4 sm:p-6 bg-white">
          <div className="w-full overflow-hidden">
            <svg
              viewBox={`0 0 ${svgWidth} ${svgHeight}`}
              role="img"
              aria-label={`Google Search Console demo performance chart for ${project.domain}`}
              className="w-full h-auto"
            >
              {/* Horizontal Grid Lines */}
              {[0.2, 0.4, 0.6, 0.8].map((ratio) => {
                const y = 18 + (svgHeight - 36) * ratio;
                return (
                  <line
                    key={ratio}
                    x1={16}
                    y1={y}
                    x2={svgWidth - 16}
                    y2={y}
                    stroke="#e2e8f0"
                    strokeWidth="1"
                  />
                );
              })}

              {/* Impressions Area & Line */}
              {showImpressions && (
                <>
                  <polygon
                    points={toAreaPolygon(metrics.impSeries, svgWidth, svgHeight)}
                    fill="#4338ca"
                    fillOpacity="0.07"
                  />
                  <polyline
                    fill="none"
                    stroke="#4338ca"
                    strokeWidth="2.5"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    points={toPolylinePoints(metrics.impSeries, svgWidth, svgHeight)}
                  />
                </>
              )}

              {/* Clicks Area & Line */}
              {showClicks && (
                <>
                  <polygon
                    points={toAreaPolygon(metrics.clicksSeries, svgWidth, svgHeight)}
                    fill="#2563eb"
                    fillOpacity="0.10"
                  />
                  <polyline
                    fill="none"
                    stroke="#2563eb"
                    strokeWidth="3"
                    strokeLinejoin="round"
                    strokeLinecap="round"
                    points={toPolylinePoints(metrics.clicksSeries, svgWidth, svgHeight)}
                  />
                </>
              )}

              {/* Optional CTR Line */}
              {showCtr && (
                <polyline
                  fill="none"
                  stroke="#0f766e"
                  strokeWidth="2"
                  strokeDasharray="5 4"
                  points={toPolylinePoints(metrics.ctrSeries, svgWidth, svgHeight)}
                />
              )}

              {/* Optional Position Improvement Line (inverted visually so lower pos = higher line) */}
              {showPosition && (
                <polyline
                  fill="none"
                  stroke="#d97706"
                  strokeWidth="2"
                  strokeDasharray="3 3"
                  points={toPolylinePoints(
                    metrics.posSeries.map((p) => 40 - p),
                    svgWidth,
                    svgHeight
                  )}
                />
              )}
            </svg>
          </div>

          {/* X-axis Labels */}
          <div className="flex items-center justify-between px-2 pt-2 text-[11px] font-mono text-slate-400">
            {monthLabels.map((m) => (
              <span key={m}>{m}</span>
            ))}
          </div>

          {/* Interactive Legend + Honest Demo Caption */}
          <div className="mt-4 pt-3 border-t border-slate-100 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs text-slate-500">
            <div className="flex flex-wrap items-center gap-4">
              {showClicks && (
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-0.5 bg-blue-600 inline-block" />
                  <span>Clicks ({metrics.baseClicksStart.toLocaleString()} &rarr; {metrics.baseClicksEnd.toLocaleString()}/mo)</span>
                </span>
              )}
              {showImpressions && (
                <span className="inline-flex items-center gap-1.5">
                  <span className="w-3 h-0.5 bg-indigo-700 inline-block" />
                  <span>Impressions ({(metrics.baseImpStart / 1000).toFixed(1)}K &rarr; {(metrics.baseImpEnd / 1000).toFixed(1)}K/mo)</span>
                </span>
              )}
            </div>
            <span className="inline-flex items-center gap-1.5 text-[11px] text-slate-500">
              <Info className="w-3.5 h-3.5 text-slate-400 shrink-0" aria-hidden="true" />
              <span>Illustrative Search Console demo data for {project.domain}</span>
            </span>
          </div>
        </div>
      </div>

      {/* Before & After Comparison Table */}
      <div className="overflow-x-auto border border-slate-200 rounded-xl bg-white">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-700">
              <th className="py-3 px-4">Metric Category (Demo)</th>
              <th className="py-3 px-4">Before</th>
              <th className="py-3 px-4">After</th>
              <th className="py-3 px-4">Improvement</th>
              <th className="py-3 px-4">Timeframe</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-200">
            <tr>
              <td className="py-3 px-4 font-medium text-slate-950">
                Keyword Ranking Positions (Top 10)
              </td>
              <td className="py-3 px-4 font-mono text-xs text-slate-600 tabular-nums">
                {metrics.beforeKw} keywords (Avg Pos {metrics.beforePos})
              </td>
              <td className="py-3 px-4 font-mono text-xs text-slate-950 tabular-nums">
                {metrics.afterKw} keywords (Avg Pos {metrics.afterPos})
              </td>
              <td className="py-3 px-4 font-mono text-xs font-semibold text-emerald-700 tabular-nums">
                +{metrics.afterKw - metrics.beforeKw} Top-10 rankings
              </td>
              <td className="py-3 px-4 text-xs text-slate-600">
                {timeframe === '12m' ? '12 Months' : '6 Months'}
              </td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-medium text-slate-950">
                Organic Search Traffic
              </td>
              <td className="py-3 px-4 font-mono text-xs text-slate-600 tabular-nums">
                {Math.round(metrics.baseClicksStart * 1.18).toLocaleString()} visits / mo
              </td>
              <td className="py-3 px-4 font-mono text-xs text-slate-950 tabular-nums">
                {Math.round(metrics.baseClicksEnd * 1.18).toLocaleString()} visits / mo
              </td>
              <td className="py-3 px-4 font-mono text-xs font-semibold text-emerald-700 tabular-nums">
                +{metrics.clicksGrowthPct}%
              </td>
              <td className="py-3 px-4 text-xs text-slate-600">
                {timeframe === '12m' ? '12 Months' : '6 Months'}
              </td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-medium text-slate-950">
                Search Console Impressions
              </td>
              <td className="py-3 px-4 font-mono text-xs text-slate-600 tabular-nums">
                {metrics.baseImpStart.toLocaleString()} / mo
              </td>
              <td className="py-3 px-4 font-mono text-xs text-slate-950 tabular-nums">
                {metrics.baseImpEnd.toLocaleString()} / mo
              </td>
              <td className="py-3 px-4 font-mono text-xs font-semibold text-emerald-700 tabular-nums">
                +{metrics.impGrowthPct}%
              </td>
              <td className="py-3 px-4 text-xs text-slate-600">
                {timeframe === '12m' ? '12 Months' : '6 Months'}
              </td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-medium text-slate-950">
                Search Console Clicks
              </td>
              <td className="py-3 px-4 font-mono text-xs text-slate-600 tabular-nums">
                {metrics.baseClicksStart.toLocaleString()} / mo ({metrics.beforeCtr}% CTR)
              </td>
              <td className="py-3 px-4 font-mono text-xs text-slate-950 tabular-nums">
                {metrics.baseClicksEnd.toLocaleString()} / mo ({metrics.afterCtr}% CTR)
              </td>
              <td className="py-3 px-4 font-mono text-xs font-semibold text-emerald-700 tabular-nums">
                +{metrics.clicksGrowthPct}%
              </td>
              <td className="py-3 px-4 text-xs text-slate-600">
                {timeframe === '12m' ? '12 Months' : '6 Months'}
              </td>
            </tr>
            <tr>
              <td className="py-3 px-4 font-medium text-slate-950">
                Organic Conversions / Enquiries
              </td>
              <td className="py-3 px-4 font-mono text-xs text-slate-600 tabular-nums">
                {metrics.beforeLeads} enquiries / mo
              </td>
              <td className="py-3 px-4 font-mono text-xs text-slate-950 tabular-nums">
                {metrics.afterLeads} enquiries / mo
              </td>
              <td className="py-3 px-4 font-mono text-xs font-semibold text-emerald-700 tabular-nums">
                +{metrics.leadsGrowthPct}%
              </td>
              <td className="py-3 px-4 text-xs text-slate-600">
                {timeframe === '12m' ? '12 Months' : '6 Months'}
              </td>
            </tr>
          </tbody>
        </table>
      </div>
    </div>
  );
}
