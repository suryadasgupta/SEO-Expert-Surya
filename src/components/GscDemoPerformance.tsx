import React, { useMemo, useState } from 'react';
import { Calendar, Check, Globe, Search } from 'lucide-react';
import type { Project } from '../types/seo';

interface GscDemoPerformanceProps {
  project: Project;
}

type GscDimensionTab = 'queries' | 'pages' | 'countries' | 'devices';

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
    const eased = t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2;
    const wave = Math.sin((i + (seed % 7)) * 1.15) * 0.04;
    const factor = Math.max(0, Math.min(1.05, eased + wave * (1 - t * 0.35)));
    arr.push(Math.round(start + (end - start) * factor));
  }
  return arr;
}

function toPolylinePoints(
  values: number[],
  left: number,
  top: number,
  innerW: number,
  innerH: number
): string {
  const min = 0;
  const max = Math.max(...values) * 1.12;
  const span = Math.max(1, max - min);

  return values
    .map((val, idx) => {
      const x = left + (idx / (values.length - 1)) * innerW;
      const y = top + innerH - ((val - min) / span) * innerH;
      return `${x.toFixed(1)},${y.toFixed(1)}`;
    })
    .join(' ');
}

function formatCompact(n: number): string {
  if (n >= 1000000) return `${(n / 1000000).toFixed(2)}M`;
  if (n >= 1000) return `${(n / 1000).toFixed(1)}K`;
  return String(n);
}

function getIndustryQueries(project: Project, baseClicks: number, seed: number) {
  const cleanName = project.title.toLowerCase();
  const domainWord = project.domain.split('.')[0].replace(/-/g, ' ');
  const isUk = project.country.toLowerCase().includes('united kingdom');
  const loc = isUk ? 'london' : 'near me';

  let templates: string[];
  if (project.industry === 'Dental') {
    templates = [
      cleanName,
      `dentist ${loc}`,
      `emergency dental appointment ${loc}`,
      `dental implants ${loc}`,
      `teeth whitening clinic ${loc}`,
      `private dental checkup cost`,
    ];
  } else if (project.industry === 'Healthcare & Medical') {
    templates = [
      cleanName,
      `private clinic ${loc}`,
      `book specialist consultation ${loc}`,
      `same day private doctor ${loc}`,
      `medical diagnostic screening ${loc}`,
      `${domainWord} appointments`,
    ];
  } else if (project.industry === 'Home Services') {
    templates = [
      cleanName,
      `emergency service ${loc}`,
      `trusted local specialist ${loc}`,
      `${domainWord} quote`,
      `same day home callout ${loc}`,
      `certified engineers ${loc}`,
    ];
  } else if (project.industry === 'Local Services') {
    templates = [
      cleanName,
      `rubbish clearance ${loc}`,
      `same day waste collection ${loc}`,
      `licensed removal service ${loc}`,
      `commercial clearance quote ${loc}`,
      `${domainWord} booking`,
    ];
  } else {
    templates = [
      cleanName,
      `${domainWord} services`,
      `${project.industry.toLowerCase()} advisor ${isUk ? 'uk' : 'online'}`,
      `specialist consultation ${isUk ? 'london' : ''}`.trim(),
      `${domainWord} reviews`,
      `how to book ${domainWord}`,
    ];
  }

  return templates.map((q, idx) => {
    const share = [0.24, 0.19, 0.15, 0.13, 0.11, 0.08][idx] || 0.08;
    const clicks = Math.max(45, Math.round(baseClicks * share * (0.92 + ((seed + idx) % 15) * 0.01)));
    const ctr = Number((3.1 + (5 - idx) * 0.55 + ((seed + idx) % 5) * 0.15).toFixed(1));
    const impressions = Math.round((clicks / ctr) * 100);
    const position = Number((3.2 + idx * 1.4 + ((seed + idx) % 4) * 0.3).toFixed(1));
    return { label: q, clicks, impressions, ctr, position };
  });
}

function getIndustryPages(project: Project, baseClicks: number, seed: number) {
  const baseUrl = project.url.replace(/\/$/, '');
  const paths =
    project.industry === 'Dental'
      ? ['/', '/treatments/', '/emergency-dentist/', '/dental-implants/', '/contact/']
      : project.industry === 'Healthcare & Medical'
      ? ['/', '/services/', '/appointments/', '/clinicians/', '/contact/']
      : project.industry === 'Home Services' || project.industry === 'Local Services'
      ? ['/', '/services/', '/areas-covered/', '/pricing/', '/book-now/']
      : ['/', '/services/', '/about/', '/insights/', '/contact/'];

  return paths.map((p, idx) => {
    const share = [0.38, 0.22, 0.16, 0.13, 0.11][idx] || 0.1;
    const clicks = Math.max(60, Math.round(baseClicks * share));
    const ctr = Number((3.4 + (4 - idx) * 0.45 + ((seed + idx) % 4) * 0.12).toFixed(1));
    const impressions = Math.round((clicks / ctr) * 100);
    const position = Number((4.1 + idx * 1.6).toFixed(1));
    return { label: `${baseUrl}${p}`, clicks, impressions, ctr, position };
  });
}

export function GscDemoPerformance({ project }: GscDemoPerformanceProps) {
  const [timeframe, setTimeframe] = useState<'6m' | '12m'>('12m');
  const [showClicks, setShowClicks] = useState(true);
  const [showImpressions, setShowImpressions] = useState(true);
  const [showCtr, setShowCtr] = useState(false);
  const [showPosition, setShowPosition] = useState(false);
  const [activeTab, setActiveTab] = useState<GscDimensionTab>('queries');

  const metrics = useMemo(() => {
    const seed = hashDomain(project.domain);
    const isHealthcare =
      project.industry === 'Healthcare & Medical' || project.industry === 'Dental';
    const baseClicksStart = (isHealthcare ? 430 : 350) + (seed % 260);
    const multiplier = timeframe === '12m' ? 3.5 + (seed % 14) * 0.12 : 2.4 + (seed % 10) * 0.1;
    const baseClicksEnd = Math.round(baseClicksStart * multiplier);

    const baseImpStart = baseClicksStart * (25 + (seed % 9));
    const baseImpEnd = Math.round(baseClicksEnd * (22 + (seed % 7)));

    const clicksSeries = buildSeries(seed, baseClicksStart, baseClicksEnd, 12);
    const impSeries = buildSeries(seed + 17, baseImpStart, baseImpEnd, 12);

    const totalClicks = clicksSeries.reduce((acc, n) => acc + n, 0);
    const totalImpressions = impSeries.reduce((acc, n) => acc + n, 0);

    const beforeCtr = (2.1 + (seed % 9) * 0.1).toFixed(1);
    const afterCtr = ((totalClicks / Math.max(1, totalImpressions)) * 100).toFixed(1);

    const beforePos = (23.8 + (seed % 11) * 0.6).toFixed(1);
    const afterPos = (7.4 + (seed % 6) * 0.45).toFixed(1);

    const beforeKw = 6 + (seed % 7);
    const afterKw = beforeKw + 21 + (seed % 17);

    const beforeLeads = 19 + (seed % 14);
    const afterLeads = Math.round(beforeLeads * (2.7 + (seed % 8) * 0.14));

    const clicksGrowthPct = Math.round(((baseClicksEnd - baseClicksStart) / baseClicksStart) * 100);
    const impGrowthPct = Math.round(((baseImpEnd - baseImpStart) / baseImpStart) * 100);
    const leadsGrowthPct = Math.round(((afterLeads - beforeLeads) / beforeLeads) * 100);

    const ctrSeries = clicksSeries.map((c, i) => Math.round((c / Math.max(1, impSeries[i])) * 1000));
    const posSeries = clicksSeries.map((_, i) => {
      const t = i / 11;
      return Math.round(Number(beforePos) - (Number(beforePos) - Number(afterPos)) * t);
    });

    const queries = getIndustryQueries(project, totalClicks, seed);
    const pages = getIndustryPages(project, totalClicks, seed);

    const isUk = project.country.toLowerCase().includes('united kingdom');
    const countries = [
      {
        label: isUk ? 'United Kingdom' : project.country,
        clicks: Math.round(totalClicks * 0.84),
        impressions: Math.round(totalImpressions * 0.81),
        ctr: Number(afterCtr),
        position: Number(afterPos),
      },
      {
        label: 'United States',
        clicks: Math.round(totalClicks * 0.08),
        impressions: Math.round(totalImpressions * 0.1),
        ctr: Number((Number(afterCtr) * 0.82).toFixed(1)),
        position: Number((Number(afterPos) + 2.4).toFixed(1)),
      },
      {
        label: 'India',
        clicks: Math.round(totalClicks * 0.04),
        impressions: Math.round(totalImpressions * 0.05),
        ctr: Number((Number(afterCtr) * 0.76).toFixed(1)),
        position: Number((Number(afterPos) + 3.1).toFixed(1)),
      },
      {
        label: 'Australia',
        clicks: Math.round(totalClicks * 0.04),
        impressions: Math.round(totalImpressions * 0.04),
        ctr: Number((Number(afterCtr) * 0.88).toFixed(1)),
        position: Number((Number(afterPos) + 1.9).toFixed(1)),
      },
    ];

    const devices = [
      {
        label: 'Mobile',
        clicks: Math.round(totalClicks * 0.68),
        impressions: Math.round(totalImpressions * 0.71),
        ctr: Number((Number(afterCtr) * 0.96).toFixed(1)),
        position: Number(afterPos),
      },
      {
        label: 'Desktop',
        clicks: Math.round(totalClicks * 0.29),
        impressions: Math.round(totalImpressions * 0.26),
        ctr: Number((Number(afterCtr) * 1.12).toFixed(1)),
        position: Number((Number(afterPos) - 0.6).toFixed(1)),
      },
      {
        label: 'Tablet',
        clicks: Math.round(totalClicks * 0.03),
        impressions: Math.round(totalImpressions * 0.03),
        ctr: Number(afterCtr),
        position: Number((Number(afterPos) + 0.8).toFixed(1)),
      },
    ];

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
      queries,
      pages,
      countries,
      devices,
    };
  }, [project, timeframe]);

  const axisDates =
    timeframe === '12m'
      ? ['Jan', 'Feb', 'Mar', 'Apr', 'May', 'Jun', 'Jul', 'Aug', 'Sep', 'Oct', 'Nov', 'Dec']
      : ['M1', 'M2', 'M2.5', 'M3', 'M3.5', 'M4', 'M4.5', 'M5', 'M5.5', 'M6'];

  const svgWidth = 860;
  const svgHeight = 235;
  const padLeft = 50;
  const padRight = 56;
  const padTop = 16;
  const padBottom = 28;
  const innerW = svgWidth - padLeft - padRight;
  const innerH = svgHeight - padTop - padBottom;

  const maxClicksAxis = Math.ceil((Math.max(...metrics.clicksSeries) * 1.12) / 100) * 100;
  const maxImpAxis = Math.ceil((Math.max(...metrics.impSeries) * 1.12) / 1000) * 1000;

  const activeRows =
    activeTab === 'queries'
      ? metrics.queries
      : activeTab === 'pages'
      ? metrics.pages
      : activeTab === 'countries'
      ? metrics.countries
      : metrics.devices;

  return (
    <div className="space-y-6">
      {/* Google Search Console UI Frame */}
      <div className="border border-[#dadce0] rounded-lg overflow-hidden bg-white shadow-sm font-sans">
        {/* GSC App Bar */}
        <div className="bg-white border-b border-[#dadce0] px-4 sm:px-5 py-3 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 min-w-0">
            <div className="w-7 h-7 rounded-md bg-[#e8f0fe] text-[#1a73e8] flex items-center justify-center shrink-0">
              <Search className="w-4 h-4" aria-hidden="true" />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-2 text-xs text-[#5f6368]">
                <span className="font-medium text-[#202124] whitespace-nowrap">
                  Google Search Console
                </span>
                <span aria-hidden="true">·</span>
                <span className="truncate font-mono text-[11px] text-[#3c4043]">
                  {project.url}
                </span>
              </div>
              <p className="text-[11px] text-[#5f6368]">
                Performance on Search results
              </p>
            </div>
          </div>

          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full bg-[#f1f3f4] text-[#3c4043] font-medium">
              <Globe className="w-3 h-3 text-[#5f6368]" aria-hidden="true" />
              <span>Search type: Web</span>
            </span>
            <div className="inline-flex items-center gap-1 px-2 py-1 rounded-full bg-[#e8f0fe] text-[#1967d2] font-medium">
              <Calendar className="w-3 h-3" aria-hidden="true" />
              <button
                type="button"
                onClick={() => setTimeframe('6m')}
                className={`px-1.5 py-0.5 rounded-full text-[11px] transition-colors ${
                  timeframe === '6m' ? 'bg-[#1a73e8] text-white' : 'hover:bg-blue-100'
                }`}
              >
                6 months
              </button>
              <button
                type="button"
                onClick={() => setTimeframe('12m')}
                className={`px-1.5 py-0.5 rounded-full text-[11px] transition-colors ${
                  timeframe === '12m' ? 'bg-[#1a73e8] text-white' : 'hover:bg-blue-100'
                }`}
              >
                12 months
              </button>
            </div>
          </div>
        </div>

        {/* 4 Authentic GSC Metric Summary Cards */}
        <div className="grid grid-cols-2 lg:grid-cols-4 border-b border-[#dadce0]">
          {/* Total Clicks */}
          <button
            type="button"
            onClick={() => setShowClicks((v) => !v)}
            className={`text-left p-4 sm:p-5 border-b lg:border-b-0 border-r border-[#dadce0] transition-colors ${
              showClicks ? 'bg-[#1a73e8] text-white' : 'bg-white text-[#202124] hover:bg-[#f8f9fa]'
            }`}
          >
            <div className="flex items-center gap-2">
              <span
                className={`w-4 h-4 rounded-[3px] flex items-center justify-center border ${
                  showClicks
                    ? 'bg-white/20 border-white text-white'
                    : 'border-[#1a73e8] bg-white text-transparent'
                }`}
              >
                <Check className="w-3 h-3" aria-hidden="true" />
              </span>
              <span className={`text-xs font-medium ${showClicks ? 'text-white' : 'text-[#5f6368]'}`}>
                Total clicks
              </span>
            </div>
            <p className="text-2xl sm:text-[28px] font-medium mt-2 tabular-nums tracking-tight">
              {formatCompact(metrics.totalClicks)}
            </p>
          </button>

          {/* Total Impressions */}
          <button
            type="button"
            onClick={() => setShowImpressions((v) => !v)}
            className={`text-left p-4 sm:p-5 border-b lg:border-b-0 lg:border-r border-[#dadce0] transition-colors ${
              showImpressions
                ? 'bg-[#8430ce] text-white'
                : 'bg-white text-[#202124] hover:bg-[#f8f9fa]'
            }`}
          >
            <div className="flex items-center gap-2">
              <span
                className={`w-4 h-4 rounded-[3px] flex items-center justify-center border ${
                  showImpressions
                    ? 'bg-white/20 border-white text-white'
                    : 'border-[#8430ce] bg-white text-transparent'
                }`}
              >
                <Check className="w-3 h-3" aria-hidden="true" />
              </span>
              <span
                className={`text-xs font-medium ${
                  showImpressions ? 'text-white' : 'text-[#5f6368]'
                }`}
              >
                Total impressions
              </span>
            </div>
            <p className="text-2xl sm:text-[28px] font-medium mt-2 tabular-nums tracking-tight">
              {formatCompact(metrics.totalImpressions)}
            </p>
          </button>

          {/* Average CTR */}
          <button
            type="button"
            onClick={() => setShowCtr((v) => !v)}
            className={`text-left p-4 sm:p-5 border-r border-[#dadce0] transition-colors ${
              showCtr ? 'bg-[#00897b] text-white' : 'bg-white text-[#202124] hover:bg-[#f8f9fa]'
            }`}
          >
            <div className="flex items-center gap-2">
              <span
                className={`w-4 h-4 rounded-[3px] flex items-center justify-center border ${
                  showCtr
                    ? 'bg-white/20 border-white text-white'
                    : 'border-[#00897b] bg-white text-transparent'
                }`}
              >
                <Check className="w-3 h-3" aria-hidden="true" />
              </span>
              <span className={`text-xs font-medium ${showCtr ? 'text-white' : 'text-[#5f6368]'}`}>
                Average CTR
              </span>
            </div>
            <p className="text-2xl sm:text-[28px] font-medium mt-2 tabular-nums tracking-tight">
              {metrics.afterCtr}%
            </p>
          </button>

          {/* Average Position */}
          <button
            type="button"
            onClick={() => setShowPosition((v) => !v)}
            className={`text-left p-4 sm:p-5 transition-colors ${
              showPosition
                ? 'bg-[#e37400] text-white'
                : 'bg-white text-[#202124] hover:bg-[#f8f9fa]'
            }`}
          >
            <div className="flex items-center gap-2">
              <span
                className={`w-4 h-4 rounded-[3px] flex items-center justify-center border ${
                  showPosition
                    ? 'bg-white/20 border-white text-white'
                    : 'border-[#e37400] bg-white text-transparent'
                }`}
              >
                <Check className="w-3 h-3" aria-hidden="true" />
              </span>
              <span
                className={`text-xs font-medium ${showPosition ? 'text-white' : 'text-[#5f6368]'}`}
              >
                Average position
              </span>
            </div>
            <p className="text-2xl sm:text-[28px] font-medium mt-2 tabular-nums tracking-tight">
              {metrics.afterPos}
            </p>
          </button>
        </div>

        {/* GSC Dual-Axis Chart Area */}
        <div className="px-4 sm:px-6 pt-5 pb-4 bg-white border-b border-[#dadce0]">
          <div className="w-full overflow-hidden">
            <svg
              viewBox={`0 0 ${svgWidth} ${svgHeight}`}
              role="img"
              aria-label={`Google Search Console performance chart for ${project.domain}`}
              className="w-full h-auto"
            >
              {/* Horizontal Gridlines & Left/Right Y-axis Labels */}
              {[0, 0.33, 0.66, 1].map((ratio, idx) => {
                const y = padTop + innerH * (1 - ratio);
                const clickTick = Math.round(maxClicksAxis * ratio);
                const impTick = Math.round(maxImpAxis * ratio);
                return (
                  <g key={idx}>
                    <line
                      x1={padLeft}
                      y1={y}
                      x2={padLeft + innerW}
                      y2={y}
                      stroke="#e8eaed"
                      strokeWidth="1"
                    />
                    {showClicks && (
                      <text
                        x={padLeft - 8}
                        y={y + 3}
                        textAnchor="end"
                        fontSize="10"
                        fill="#5f6368"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {formatCompact(clickTick)}
                      </text>
                    )}
                    {showImpressions && (
                      <text
                        x={padLeft + innerW + 8}
                        y={y + 3}
                        textAnchor="start"
                        fontSize="10"
                        fill="#5f6368"
                        fontFamily="JetBrains Mono, monospace"
                      >
                        {formatCompact(impTick)}
                      </text>
                    )}
                  </g>
                );
              })}

              {/* X-axis Labels */}
              {(timeframe === '12m' ? axisDates : axisDates.slice(0, 10)).map((label, i, arr) => {
                const x = padLeft + (i / (arr.length - 1)) * innerW;
                return (
                  <text
                    key={label}
                    x={x}
                    y={svgHeight - 6}
                    textAnchor="middle"
                    fontSize="10"
                    fill="#5f6368"
                    fontFamily="DM Sans, sans-serif"
                  >
                    {label}
                  </text>
                );
              })}

              {/* Impressions Line (#8430ce) */}
              {showImpressions && (
                <polyline
                  fill="none"
                  stroke="#8430ce"
                  strokeWidth="2"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  points={toPolylinePoints(metrics.impSeries, padLeft, padTop, innerW, innerH)}
                />
              )}

              {/* Clicks Line (#1a73e8) */}
              {showClicks && (
                <polyline
                  fill="none"
                  stroke="#1a73e8"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                  strokeLinecap="round"
                  points={toPolylinePoints(metrics.clicksSeries, padLeft, padTop, innerW, innerH)}
                />
              )}

              {/* Average CTR Line (#00897b) */}
              {showCtr && (
                <polyline
                  fill="none"
                  stroke="#00897b"
                  strokeWidth="2"
                  strokeDasharray="4 3"
                  points={toPolylinePoints(metrics.ctrSeries, padLeft, padTop, innerW, innerH)}
                />
              )}

              {/* Average Position Line (#e37400) */}
              {showPosition && (
                <polyline
                  fill="none"
                  stroke="#e37400"
                  strokeWidth="2"
                  strokeDasharray="2 3"
                  points={toPolylinePoints(
                    metrics.posSeries.map((p) => 40 - p),
                    padLeft,
                    padTop,
                    innerW,
                    innerH
                  )}
                />
              )}
            </svg>
          </div>
        </div>

        {/* GSC Bottom Dimension Tabs (QUERIES / PAGES / COUNTRIES / DEVICES) */}
        <div className="bg-white">
          <div className="flex items-center border-b border-[#dadce0] px-4 sm:px-6 overflow-x-auto">
            {(
              [
                { id: 'queries', label: 'QUERIES' },
                { id: 'pages', label: 'PAGES' },
                { id: 'countries', label: 'COUNTRIES' },
                { id: 'devices', label: 'DEVICES' },
              ] as const
            ).map((tab) => (
              <button
                key={tab.id}
                type="button"
                onClick={() => setActiveTab(tab.id)}
                className={`px-4 py-3 text-[11px] font-semibold tracking-wider border-b-2 transition-colors whitespace-nowrap ${
                  activeTab === tab.id
                    ? 'border-[#1a73e8] text-[#1a73e8]'
                    : 'border-transparent text-[#5f6368] hover:text-[#202124]'
                }`}
              >
                {tab.label}
              </button>
            ))}
          </div>

          <div className="overflow-x-auto">
            <table className="w-full text-left border-collapse text-xs">
              <thead>
                <tr className="border-b border-[#dadce0] text-[#5f6368]">
                  <th className="py-2.5 px-4 sm:px-6 font-medium">
                    {activeTab === 'queries'
                      ? 'Top queries'
                      : activeTab === 'pages'
                      ? 'Top pages'
                      : activeTab === 'countries'
                      ? 'Country'
                      : 'Device'}
                  </th>
                  <th className="py-2.5 px-4 text-right font-medium">Clicks</th>
                  <th className="py-2.5 px-4 text-right font-medium">Impressions</th>
                  <th className="py-2.5 px-4 text-right font-medium">CTR</th>
                  <th className="py-2.5 px-4 sm:px-6 text-right font-medium">Position</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#f1f3f4] text-[#202124]">
                {activeRows.map((row) => (
                  <tr key={row.label} className="hover:bg-[#f8f9fa]">
                    <td className="py-2.5 px-4 sm:px-6 font-medium max-w-xs truncate">
                      {row.label}
                    </td>
                    <td className="py-2.5 px-4 text-right font-mono tabular-nums text-[#1a73e8]">
                      {row.clicks.toLocaleString()}
                    </td>
                    <td className="py-2.5 px-4 text-right font-mono tabular-nums text-[#5f6368]">
                      {row.impressions.toLocaleString()}
                    </td>
                    <td className="py-2.5 px-4 text-right font-mono tabular-nums text-[#5f6368]">
                      {row.ctr}%
                    </td>
                    <td className="py-2.5 px-4 sm:px-6 text-right font-mono tabular-nums text-[#5f6368]">
                      {row.position}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>

      {/* Before & After Improvement Summary Table */}
      <div className="overflow-x-auto border border-slate-200 rounded-xl bg-white">
        <table className="w-full text-left border-collapse text-sm">
          <thead>
            <tr className="bg-slate-50 border-b border-slate-200 text-xs font-semibold text-slate-700">
              <th className="py-3 px-4">Metric Category</th>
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
              <td className="py-3 px-4 font-medium text-slate-950">Organic Search Traffic</td>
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
              <td className="py-3 px-4 font-medium text-slate-950">Search Console Impressions</td>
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
              <td className="py-3 px-4 font-medium text-slate-950">Search Console Clicks</td>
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
