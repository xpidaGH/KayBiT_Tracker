import React, { useState, useEffect, useRef, useMemo } from 'react';
import * as d3 from 'd3';
import {
  Activity,
  AlertTriangle,
  CheckCircle2,
  RefreshCw,
  TrendingDown,
  ShieldCheck,
  Monitor,
  Smartphone,
  Globe
} from 'lucide-react';
import { Member } from '../types';

interface BiometricHealthViewProps {
  members: Member[];
}

interface ConfidencePoint {
  date: Date;
  dateStr: string;
  confidence: number;
  euclideanDistance: number;
  note?: string;
}

interface EmployeeDriftProfile {
  memberId: string;
  name: string;
  department: string;
  vectorId: string;
  baselineConfidence: number;
  currentConfidence: number;
  euclideanDistance: number;
  driftDelta: number;
  status: 'nominal' | 'mild_drift' | 'drift_alert';
  lastCalibrated: string;
  series: ConfidencePoint[];
}

const DESKTOP_APP_ICON = '/src/assets/images/kbt_desktop_app_icon_1793931291362.jpg';
const MOBILE_BRAND_LOGO = '/src/assets/images/kbt_mobile_brand_logo_1793931291836.jpg';
const WEB_HEADER_LOGO = '/src/assets/images/kbt_web_header_logo_1793931292308.jpg';

function generateConfidenceSeries(
  days: number,
  baseline: number,
  driftPerDay: number,
  seedOffset: number
): ConfidencePoint[] {
  const points: ConfidencePoint[] = [];
  const endDate = new Date('2026-07-22T00:00:00');

  for (let i = days - 1; i >= 0; i--) {
    const d = new Date(endDate);
    d.setDate(endDate.getDate() - i);
    const dayIndex = days - 1 - i;
    const wave = Math.sin((dayIndex + seedOffset) * 0.35) * 0.45;
    const rawConf = Math.max(
      84.5,
      Math.min(99.8, Number((baseline - dayIndex * driftPerDay + wave).toFixed(2)))
    );
    const distance = Number((0.18 + (100 - rawConf) * 0.016).toFixed(3));

    let note: string | undefined;
    if (driftPerDay > 0.08 && dayIndex === Math.floor(days * 0.65)) {
      note = 'Lighting & facial hair variance detected';
    } else if (driftPerDay > 0.08 && dayIndex === days - 1) {
      note = 'Vector re-enrollment recommended';
    }

    points.push({
      date: d,
      dateStr: d.toISOString().slice(0, 10),
      confidence: rawConf,
      euclideanDistance: distance,
      note
    });
  }
  return points;
}

export const BiometricHealthView: React.FC<BiometricHealthViewProps> = ({ members }) => {
  const [timeframeDays, setTimeframeDays] = useState<30 | 60 | 90>(60);
  const [selectedProfileId, setSelectedProfileId] = useState<string>('ALL');
  const [reEnrolledIds, setReEnrolledIds] = useState<Record<string, boolean>>({});
  const [calibrationBanner, setCalibrationBanner] = useState<string | null>(null);
  const [hoveredPoint, setHoveredPoint] = useState<{
    dateStr: string;
    confidence: number;
    euclideanDistance: number;
    label: string;
    note?: string;
  } | null>(null);

  const svgRef = useRef<SVGSVGElement | null>(null);

  const profiles: EmployeeDriftProfile[] = useMemo(() => {
    const baseProfiles: Array<{
      memberId: string;
      name: string;
      department: string;
      vectorId: string;
      baseline: number;
      driftRate: number;
      seed: number;
      lastCalibrated: string;
    }> = [
      {
        memberId: members[0]?.id || 'MEM-001',
        name: members[0]?.name || 'Dr. Sarah Jenkins',
        department: members[0]?.department || 'Administration',
        vectorId: members[0]?.vectorId || 'VEC-9921',
        baseline: 99.4,
        driftRate: 0.012,
        seed: 1,
        lastCalibrated: '2026-06-15'
      },
      {
        memberId: members[1]?.id || 'MEM-002',
        name: members[1]?.name || 'Marcus Vance',
        department: members[1]?.department || 'Engineering',
        vectorId: members[1]?.vectorId || 'VEC-4412',
        baseline: 98.8,
        driftRate: 0.055,
        seed: 4,
        lastCalibrated: '2026-04-20'
      },
      {
        memberId: members[2]?.id || 'MEM-003',
        name: members[2]?.name || 'Elena Rostova',
        department: members[2]?.department || 'Logistics',
        vectorId: members[2]?.vectorId || 'VEC-8831',
        baseline: 99.1,
        driftRate: 0.018,
        seed: 7,
        lastCalibrated: '2026-06-28'
      },
      {
        memberId: 'MEM-004',
        name: 'David Chen',
        department: 'Field Operations',
        vectorId: 'VEC-7719',
        baseline: 97.9,
        driftRate: 0.115,
        seed: 11,
        lastCalibrated: '2026-02-10'
      }
    ];

    return baseProfiles.map((p) => {
      const isRecalibrated = Boolean(reEnrolledIds[p.memberId]);
      const effectiveDrift = isRecalibrated ? 0.008 : p.driftRate;
      const series = generateConfidenceSeries(timeframeDays, p.baseline, effectiveDrift, p.seed);
      const current = series[series.length - 1]?.confidence ?? p.baseline;
      const delta = Number((current - p.baseline).toFixed(2));
      const status: EmployeeDriftProfile['status'] =
        current < 93.5 ? 'drift_alert' : current < 96.5 ? 'mild_drift' : 'nominal';

      return {
        memberId: p.memberId,
        name: p.name,
        department: p.department,
        vectorId: p.vectorId,
        baselineConfidence: p.baseline,
        currentConfidence: current,
        euclideanDistance: series[series.length - 1]?.euclideanDistance ?? 0.21,
        driftDelta: delta,
        status,
        lastCalibrated: isRecalibrated ? '2026-07-22 (Just now)' : p.lastCalibrated,
        series
      };
    });
  }, [members, timeframeDays, reEnrolledIds]);

  const fleetAverageSeries: ConfidencePoint[] = useMemo(() => {
    if (profiles.length === 0) return [];
    const length = profiles[0].series.length;
    const avg: ConfidencePoint[] = [];

    for (let i = 0; i < length; i++) {
      const date = profiles[0].series[i].date;
      const dateStr = profiles[0].series[i].dateStr;
      const meanConf = Number(
        (
          profiles.reduce((acc, prof) => acc + prof.series[i].confidence, 0) /
          profiles.length
        ).toFixed(2)
      );
      const meanDist = Number(
        (
          profiles.reduce((acc, prof) => acc + prof.series[i].euclideanDistance, 0) /
          profiles.length
        ).toFixed(3)
      );
      avg.push({
        date,
        dateStr,
        confidence: meanConf,
        euclideanDistance: meanDist
      });
    }
    return avg;
  }, [profiles]);

  const activeSeries: ConfidencePoint[] = useMemo(() => {
    if (selectedProfileId === 'ALL') return fleetAverageSeries;
    return profiles.find((p) => p.memberId === selectedProfileId)?.series || fleetAverageSeries;
  }, [selectedProfileId, profiles, fleetAverageSeries]);

  const activeLabel = useMemo(() => {
    if (selectedProfileId === 'ALL') return 'Fleet Mean (All Enrolled Vectors)';
    return profiles.find((p) => p.memberId === selectedProfileId)?.name || 'Fleet Mean';
  }, [selectedProfileId, profiles]);

  // Render D3 Line Chart
  useEffect(() => {
    if (!svgRef.current || activeSeries.length === 0) return;

    const svg = d3.select(svgRef.current);
    svg.selectAll('*').remove();

    const width = 860;
    const height = 320;
    const margin = { top: 24, right: 28, bottom: 36, left: 52 };
    const innerWidth = width - margin.left - margin.right;
    const innerHeight = height - margin.top - margin.bottom;

    const g = svg
      .attr('viewBox', `0 0 ${width} ${height}`)
      .append('g')
      .attr('transform', `translate(${margin.left},${margin.top})`);

    const xScale = d3
      .scaleTime()
      .domain(d3.extent(activeSeries, (d) => d.date) as [Date, Date])
      .range([0, innerWidth]);

    const yScale = d3.scaleLinear().domain([84, 100]).range([innerHeight, 0]);

    // Shaded drift risk zone (< 95%)
    g.append('rect')
      .attr('x', 0)
      .attr('y', yScale(95))
      .attr('width', innerWidth)
      .attr('height', innerHeight - yScale(95))
      .attr('fill', 'rgba(245, 158, 11, 0.08)');

    // Horizontal gridlines
    const yTicks = [85, 88, 90, 92, 95, 98, 100];
    g.selectAll('.grid-line')
      .data(yTicks)
      .enter()
      .append('line')
      .attr('x1', 0)
      .attr('x2', innerWidth)
      .attr('y1', (d) => yScale(d))
      .attr('y2', (d) => yScale(d))
      .attr('stroke', 'var(--border-color)')
      .attr('stroke-dasharray', '3,3')
      .attr('stroke-opacity', 0.7);

    // 95% Nominal Threshold Line
    g.append('line')
      .attr('x1', 0)
      .attr('x2', innerWidth)
      .attr('y1', yScale(95))
      .attr('y2', yScale(95))
      .attr('stroke', '#f59e0b')
      .attr('stroke-width', 1.5)
      .attr('stroke-dasharray', '6,4');

    g.append('text')
      .attr('x', innerWidth - 6)
      .attr('y', yScale(95) - 6)
      .attr('text-anchor', 'end')
      .attr('fill', '#f59e0b')
      .attr('font-size', '10px')
      .attr('font-family', 'var(--font-mono)')
      .text('95.0% Nominal Threshold (Drift Boundary)');

    // Area under curve
    const areaGenerator = d3
      .area<ConfidencePoint>()
      .x((d) => xScale(d.date))
      .y0(innerHeight)
      .y1((d) => yScale(d.confidence))
      .curve(d3.curveMonotoneX);

    g.append('path')
      .datum(activeSeries)
      .attr('fill', 'var(--accent-soft)')
      .attr('d', areaGenerator);

    // Main D3 Line Path
    const lineGenerator = d3
      .line<ConfidencePoint>()
      .x((d) => xScale(d.date))
      .y((d) => yScale(d.confidence))
      .curve(d3.curveMonotoneX);

    g.append('path')
      .datum(activeSeries)
      .attr('fill', 'none')
      .attr('stroke', 'var(--accent-primary)')
      .attr('stroke-width', 2.5)
      .attr('d', lineGenerator);

    // Highlight drift points below 95%
    g.selectAll('.drift-dot')
      .data(activeSeries.filter((d) => d.confidence < 95))
      .enter()
      .append('circle')
      .attr('cx', (d) => xScale(d.date))
      .attr('cy', (d) => yScale(d.confidence))
      .attr('r', 3.5)
      .attr('fill', '#f59e0b')
      .attr('stroke', 'var(--bg-surface)')
      .attr('stroke-width', 1.5);

    // Axes
    const xAxis = d3
      .axisBottom<Date>(xScale)
      .ticks(6)
      .tickFormat(d3.timeFormat('%b %d'));

    const yAxis = d3
      .axisLeft<number>(yScale)
      .tickValues(yTicks)
      .tickFormat((d) => `${d}%`);

    g.append('g')
      .attr('transform', `translate(0,${innerHeight})`)
      .call(xAxis)
      .call((sel) => sel.select('.domain').attr('stroke', 'var(--border-color)'))
      .call((sel) => sel.selectAll('.tick line').attr('stroke', 'var(--border-color)'))
      .call((sel) =>
        sel
          .selectAll('.tick text')
          .attr('fill', 'var(--text-muted)')
          .attr('font-size', '11px')
          .attr('font-family', 'var(--font-mono)')
      );

    g.append('g')
      .call(yAxis)
      .call((sel) => sel.select('.domain').attr('stroke', 'var(--border-color)'))
      .call((sel) => sel.selectAll('.tick line').attr('stroke', 'var(--border-color)'))
      .call((sel) =>
        sel
          .selectAll('.tick text')
          .attr('fill', 'var(--text-muted)')
          .attr('font-size', '11px')
          .attr('font-family', 'var(--font-mono)')
      );

    // Interactive Hover Crosshair
    const focusGroup = g.append('g').style('display', 'none');

    focusGroup
      .append('line')
      .attr('class', 'crosshair-x')
      .attr('y1', 0)
      .attr('y2', innerHeight)
      .attr('stroke', 'var(--text-muted)')
      .attr('stroke-width', 1)
      .attr('stroke-dasharray', '3,3');

    focusGroup
      .append('circle')
      .attr('r', 5)
      .attr('fill', 'var(--accent-primary)')
      .attr('stroke', '#ffffff')
      .attr('stroke-width', 2);

    const bisectDate = d3.bisector<ConfidencePoint, Date>((d) => d.date).left;

    g.append('rect')
      .attr('width', innerWidth)
      .attr('height', innerHeight)
      .attr('fill', 'transparent')
      .style('cursor', 'crosshair')
      .on('mouseover', () => focusGroup.style('display', null))
      .on('mouseout', () => {
        focusGroup.style('display', 'none');
        setHoveredPoint(null);
      })
      .on('mousemove', (event) => {
        const [mx] = d3.pointer(event);
        const x0 = xScale.invert(mx);
        const i = bisectDate(activeSeries, x0, 1);
        const d0 = activeSeries[i - 1];
        const d1 = activeSeries[i];
        const d =
          d1 && x0.getTime() - d0.date.getTime() > d1.date.getTime() - x0.getTime() ? d1 : d0;

        if (!d) return;
        const cx = xScale(d.date);
        const cy = yScale(d.confidence);

        focusGroup.select('.crosshair-x').attr('x1', cx).attr('x2', cx);
        focusGroup.select('circle').attr('cx', cx).attr('cy', cy);

        setHoveredPoint({
          dateStr: d.dateStr,
          confidence: d.confidence,
          euclideanDistance: d.euclideanDistance,
          label: activeLabel,
          note: d.note
        });
      });
  }, [activeSeries, activeLabel]);

  const handleRecalibrateVector = (profile: EmployeeDriftProfile) => {
    setReEnrolledIds((prev) => ({ ...prev, [profile.memberId]: true }));
    setCalibrationBanner(
      `Re-enrolled 128-d facial vector (${profile.vectorId}) for ${profile.name}. Drift delta reset to nominal baseline.`
    );
    setTimeout(() => setCalibrationBanner(null), 5000);
  };

  const fleetMeanConfidence = useMemo(() => {
    if (profiles.length === 0) return '0.0';
    const sum = profiles.reduce((acc, p) => acc + p.currentConfidence, 0);
    return (sum / profiles.length).toFixed(1);
  }, [profiles]);

  const driftAlertCount = useMemo(
    () => profiles.filter((p) => p.status !== 'nominal').length,
    [profiles]
  );

  const meanEuclidean = useMemo(() => {
    if (profiles.length === 0) return '0.000';
    const sum = profiles.reduce((acc, p) => acc + p.euclideanDistance, 0);
    return (sum / profiles.length).toFixed(3);
  }, [profiles]);

  return (
    <div className="space-y-6">
      {/* Calibration Feedback Banner */}
      {calibrationBanner && (
        <div className="theme-card p-4 flex items-center justify-between gap-3 border-[var(--accent-primary)]">
          <div className="flex items-center gap-2.5 text-xs font-medium theme-text-primary">
            <CheckCircle2 className="w-4 h-4 text-emerald-500 shrink-0" />
            <span>{calibrationBanner}</span>
          </div>
          <button
            type="button"
            onClick={() => setCalibrationBanner(null)}
            className="text-xs font-semibold theme-accent-text cursor-pointer"
          >
            Dismiss
          </button>
        </div>
      )}

      {/* Top KPI Summary Strip */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
        <div className="theme-card p-4 space-y-1">
          <span className="text-xs font-medium theme-text-muted">Fleet Match Confidence</span>
          <div className="text-2xl font-bold font-mono tabular-nums theme-accent-text">
            {fleetMeanConfidence}%
          </div>
          <p className="text-xs theme-text-secondary">
            7-day rolling mean across {profiles.length} active vectors
          </p>
        </div>

        <div className="theme-card p-4 space-y-1">
          <span className="text-xs font-medium theme-text-muted">Accuracy Drift Alerts</span>
          <div className="text-2xl font-bold font-mono tabular-nums theme-text-primary">
            {driftAlertCount}
          </div>
          <p className="text-xs theme-text-secondary">
            {driftAlertCount === 0
              ? 'All vectors within nominal 95% bound'
              : 'Profiles below 96.5% confidence threshold'}
          </p>
        </div>

        <div className="theme-card p-4 space-y-1">
          <span className="text-xs font-medium theme-text-muted">Mean Euclidean Distance</span>
          <div className="text-2xl font-bold font-mono tabular-nums theme-text-primary">
            {meanEuclidean}
          </div>
          <p className="text-xs theme-text-secondary">
            Strict match cutoff: d &lt; 0.420
          </p>
        </div>

        <div className="theme-card p-4 space-y-1">
          <span className="text-xs font-medium theme-text-muted">Observation Window</span>
          <div className="text-2xl font-bold font-mono tabular-nums theme-text-primary">
            {timeframeDays} Days
          </div>
          <p className="text-xs theme-text-secondary">
            Daily 128-d embedding telemetry
          </p>
        </div>
      </div>

      {/* Main D3 Line Chart Card */}
      <div className="theme-card p-5 space-y-4">
        <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 pb-3 border-b theme-border">
          <div>
            <h2 className="text-base font-bold theme-text-primary flex items-center gap-2">
              <Activity className="w-4 h-4 theme-accent-text" />
              <span>Long-Term Biometric Match Confidence &amp; Drift Trajectory</span>
            </h2>
            <p className="text-xs theme-text-muted mt-0.5">
              D3 time-series analysis tracking 128-d facial embedding stability and accuracy drift over time.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {/* Employee / Fleet Selector */}
            <select
              value={selectedProfileId}
              onChange={(e) => setSelectedProfileId(e.target.value)}
              aria-label="Filter by employee vector profile"
              className="px-3 py-1.5 text-xs font-medium theme-surface-elevated border theme-border theme-btn theme-text-primary cursor-pointer"
            >
              <option value="ALL">Fleet Mean (All Employees)</option>
              {profiles.map((p) => (
                <option key={p.memberId} value={p.memberId}>
                  {p.name} ({p.currentConfidence}%)
                </option>
              ))}
            </select>

            {/* Timeframe Segmented Control */}
            <div className="flex items-center gap-1 p-1 theme-surface-elevated border theme-border theme-btn">
              {([30, 60, 90] as const).map((days) => (
                <button
                  key={days}
                  type="button"
                  onClick={() => setTimeframeDays(days)}
                  className={`px-2.5 py-1 text-xs font-semibold theme-btn transition-colors cursor-pointer whitespace-nowrap shrink-0 ${
                    timeframeDays === days
                      ? 'theme-accent-bg'
                      : 'theme-text-secondary hover:theme-text-primary'
                  }`}
                >
                  {days}d
                </button>
              ))}
            </div>
          </div>
        </div>

        {/* Interactive Readout Bar */}
        <div className="flex flex-wrap items-center justify-between gap-2 px-3 py-2 theme-surface-elevated border theme-border theme-btn text-xs font-mono tabular-nums">
          {hoveredPoint ? (
            <>
              <div className="flex flex-wrap items-center gap-3">
                <span className="font-bold theme-text-primary">{hoveredPoint.dateStr}</span>
                <span className="theme-text-muted">·</span>
                <span className="theme-accent-text font-semibold">
                  Confidence: {hoveredPoint.confidence}%
                </span>
                <span className="theme-text-muted">·</span>
                <span className="theme-text-secondary">
                  Euclidean d = {hoveredPoint.euclideanDistance}
                </span>
              </div>
              {hoveredPoint.note && (
                <span className="text-amber-500 font-semibold">{hoveredPoint.note}</span>
              )}
            </>
          ) : (
            <span className="theme-text-muted">
              Hover over the chart trajectory to inspect daily match confidence and Euclidean distance.
            </span>
          )}
        </div>

        {/* D3 SVG Container */}
        <div className="w-full overflow-x-auto">
          <svg
            ref={svgRef}
            className="w-full h-auto min-w-[540px] select-none"
            role="img"
            aria-label="Biometric match confidence D3 line chart"
          />
        </div>
      </div>

      {/* Employee Drift Diagnostics Table */}
      <div className="theme-card overflow-hidden">
        <div className="px-5 py-4 border-b theme-border flex items-center justify-between">
          <div>
            <h3 className="text-sm font-bold theme-text-primary">
              Employee Vector Drift Diagnostics
            </h3>
            <p className="text-xs theme-text-muted">
              Compares initial enrollment baseline against current 7-day rolling match confidence.
            </p>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse text-xs">
            <thead>
              <tr className="border-b theme-border theme-surface-elevated theme-text-muted">
                <th className="py-3 px-4 font-semibold">Employee</th>
                <th className="py-3 px-4 font-semibold">Vector ID</th>
                <th className="py-3 px-4 font-semibold text-right">Baseline</th>
                <th className="py-3 px-4 font-semibold text-right">Current</th>
                <th className="py-3 px-4 font-semibold text-right">Drift Delta</th>
                <th className="py-3 px-4 font-semibold">Health Status</th>
                <th className="py-3 px-4 font-semibold text-right">Action</th>
              </tr>
            </thead>
            <tbody className="divide-y theme-border">
              {profiles.map((prof) => (
                <tr
                  key={prof.memberId}
                  className="hover:bg-[var(--bg-surface-elevated)] transition-colors"
                >
                  <td className="py-3 px-4">
                    <div className="font-semibold theme-text-primary">{prof.name}</div>
                    <div className="text-[11px] theme-text-muted">{prof.department}</div>
                  </td>
                  <td className="py-3 px-4 font-mono tabular-nums theme-text-secondary">
                    {prof.vectorId}
                  </td>
                  <td className="py-3 px-4 font-mono tabular-nums text-right theme-text-secondary">
                    {prof.baselineConfidence.toFixed(1)}%
                  </td>
                  <td className="py-3 px-4 font-mono tabular-nums text-right font-bold theme-text-primary">
                    {prof.currentConfidence.toFixed(1)}%
                  </td>
                  <td className="py-3 px-4 font-mono tabular-nums text-right">
                    <span
                      className={
                        prof.driftDelta < -3
                          ? 'text-amber-500 font-semibold'
                          : 'theme-text-secondary'
                      }
                    >
                      {prof.driftDelta > 0 ? `+${prof.driftDelta}` : prof.driftDelta}%
                    </span>
                  </td>
                  <td className="py-3 px-4">
                    {prof.status === 'nominal' && (
                      <span className="inline-flex items-center gap-1.5 text-emerald-500 font-medium">
                        <ShieldCheck className="w-3.5 h-3.5" />
                        Nominal
                      </span>
                    )}
                    {prof.status === 'mild_drift' && (
                      <span className="inline-flex items-center gap-1.5 text-amber-500 font-medium">
                        <TrendingDown className="w-3.5 h-3.5" />
                        Mild Drift
                      </span>
                    )}
                    {prof.status === 'drift_alert' && (
                      <span className="inline-flex items-center gap-1.5 text-red-500 font-semibold">
                        <AlertTriangle className="w-3.5 h-3.5" />
                        Drift Alert
                      </span>
                    )}
                  </td>
                  <td className="py-3 px-4 text-right">
                    <button
                      type="button"
                      onClick={() => handleRecalibrateVector(prof)}
                      className="px-3 py-1.5 text-xs font-semibold theme-accent-soft border theme-btn hover:opacity-85 transition-opacity inline-flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
                    >
                      <RefreshCw className="w-3 h-3" />
                      <span>Re-enroll Vector</span>
                    </button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Multi-Platform Brand & App Icon Specifications (from kbt-integration-guide.txt) */}
      <div className="theme-card p-5 space-y-4">
        <div className="border-b theme-border pb-3">
          <h3 className="text-sm font-bold theme-text-primary">
            Multi-Platform KBT Brand &amp; Application Icon Assets
          </h3>
          <p className="text-xs theme-text-muted mt-0.5">
            Resized KBT spider emblem assets with Tailwind CSS squircle masking for Desktop, Mobile, and Web targets.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          {/* Desktop Title Bar Icon */}
          <div className="p-4 theme-surface-elevated border theme-border theme-btn flex items-center gap-3.5">
            <div className="w-10 h-10 bg-zinc-950 p-1.5 mask-squircle flex items-center justify-center shrink-0 border border-lime-400/25">
              <img
                src={DESKTOP_APP_ICON}
                alt="KBT Desktop Title Bar App Icon"
                referrerPolicy="no-referrer"
                className="w-6 h-6 object-contain rounded"
              />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-xs font-bold theme-text-primary">
                <Monitor className="w-3.5 h-3.5 theme-accent-text shrink-0" />
                <span className="truncate">Desktop Title Bar Icon</span>
              </div>
              <p className="text-[11px] theme-text-muted font-mono">
                Windows .ico · macOS .icns (24×24)
              </p>
            </div>
          </div>

          {/* Mobile App Bar Brand Logo */}
          <div className="p-4 theme-surface-elevated border theme-border theme-btn flex items-center gap-3.5">
            <div className="w-12 h-12 bg-zinc-950 p-1.5 mask-squircle flex items-center justify-center shrink-0 border border-lime-400/25">
              <img
                src={MOBILE_BRAND_LOGO}
                alt="KBT Mobile App Bar Brand Logo"
                referrerPolicy="no-referrer"
                className="w-8 h-8 object-contain mask-squircle"
              />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-xs font-bold theme-text-primary">
                <Smartphone className="w-3.5 h-3.5 theme-accent-text shrink-0" />
                <span className="truncate">Mobile App Bar Logo</span>
              </div>
              <p className="text-[11px] theme-text-muted font-mono">
                iOS &amp; Android Squircle (32×32)
              </p>
            </div>
          </div>

          {/* Web Header Bar Brand Logo */}
          <div className="p-4 theme-surface-elevated border theme-border theme-btn flex items-center gap-3.5">
            <div className="w-12 h-12 bg-zinc-950 p-1.5 mask-squircle flex items-center justify-center shrink-0 border border-lime-400/25">
              <img
                src={WEB_HEADER_LOGO}
                alt="KBT Web Header Bar Brand Logo"
                referrerPolicy="no-referrer"
                className="w-9 h-9 object-contain mask-squircle"
              />
            </div>
            <div className="min-w-0">
              <div className="flex items-center gap-1.5 text-xs font-bold theme-text-primary">
                <Globe className="w-3.5 h-3.5 theme-accent-text shrink-0" />
                <span className="truncate">Web Header Bar Logo</span>
              </div>
              <p className="text-[11px] theme-text-muted font-mono">
                Browser &amp; PWA Header (36×36)
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
