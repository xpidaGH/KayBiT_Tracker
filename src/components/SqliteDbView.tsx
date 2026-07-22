import React, { useState } from 'react';
import { 
  Database, 
  Table, 
  Terminal, 
  Search, 
  Binary, 
  Calculator, 
  HardDrive, 
  FileCode, 
  CheckCircle2, 
  XCircle, 
  RefreshCw, 
  Download, 
  Layers, 
  Cpu, 
  Sparkles,
  Zap,
  Activity,
  ShieldCheck,
  ShieldAlert,
  Clock,
  Server,
  BarChart3,
  TrendingUp,
  Trash2,
  Lock,
  Unlock,
  Key,
  Eye,
  EyeOff,
  Sliders,
  Gauge,
  Calendar,
  Flame,
  FileSpreadsheet,
  Play,
  Code,
  Copy,
  Maximize2,
  Minimize2,
  Filter,
  Check
} from 'lucide-react';
import {
  ResponsiveContainer,
  BarChart,
  Bar,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  AreaChart,
  Area,
  Legend
} from 'recharts';
import { Member, AttendanceLog, SecurityAlert } from '../types';

// Chronological Biometric Activity Heatmap Data & Sub-component
const DAYS_OF_WEEK = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
const DAY_ABBRS = ['Mon', 'Tue', 'Wed', 'Thu', 'Fri', 'Sat', 'Sun'];
const TIME_SLOTS = [
  '00:00', '02:00', '04:00', '06:00', '08:00', '10:00',
  '12:00', '14:00', '16:00', '18:00', '20:00', '22:00'
];

interface HeatmapCellData {
  day: string;
  dayAbbr: string;
  dayIdx: number;
  timeSlot: string;
  scans: number;
  confidence: number;
  liveness: number;
  isPeak: boolean;
}

const generateInitialHeatmapData = (): HeatmapCellData[] => {
  const cells: HeatmapCellData[] = [];
  const baseSlotMultipliers = [0.08, 0.05, 0.04, 0.25, 1.0, 0.82, 0.75, 0.92, 0.88, 0.45, 0.22, 0.12];

  DAY_ABBRS.forEach((dayAbbr, dayIdx) => {
    const dayFull = DAYS_OF_WEEK[dayIdx];
    const isWeekend = dayIdx >= 5;
    const dayMultiplier = isWeekend ? 0.25 : (dayIdx === 2 ? 1.18 : 1.0);

    TIME_SLOTS.forEach((slot, slotIdx) => {
      let scans = Math.round(140 * baseSlotMultipliers[slotIdx] * dayMultiplier + (Math.sin(dayIdx + slotIdx) * 8));
      if (scans < 1) scans = Math.floor(Math.random() * 4);

      const isPeak = scans >= 100;
      const confidence = Number((97.2 + Math.random() * 2.5).toFixed(1));
      const liveness = Number((98.0 + Math.random() * 1.8).toFixed(1));

      cells.push({
        day: dayFull,
        dayAbbr,
        dayIdx,
        timeSlot: slot,
        scans,
        confidence,
        liveness,
        isPeak
      });
    });
  });

  return cells;
};

export const BiometricHeatmap: React.FC = () => {
  const [heatmapData, setHeatmapData] = useState<HeatmapCellData[]>(generateInitialHeatmapData());
  const [filterView, setFilterView] = useState<'all' | 'workdays' | 'weekend'>('all');
  const [selectedCell, setSelectedCell] = useState<HeatmapCellData | null>(null);
  const [isRefreshing, setIsRefreshing] = useState<boolean>(false);

  const handleRefreshHeatmap = () => {
    setIsRefreshing(true);
    setTimeout(() => {
      setHeatmapData(generateInitialHeatmapData());
      setIsRefreshing(false);
    }, 600);
  };

  const filteredDays = DAY_ABBRS.filter((_, idx) => {
    if (filterView === 'workdays') return idx < 5;
    if (filterView === 'weekend') return idx >= 5;
    return true;
  });

  const totalScans = heatmapData.reduce((acc, c) => acc + c.scans, 0);
  const peakCell = heatmapData.reduce((max, c) => (c.scans > max.scans ? c : max), heatmapData[0]);

  const dayTotals = DAY_ABBRS.map((abbr, idx) => ({
    abbr,
    full: DAYS_OF_WEEK[idx],
    total: heatmapData.filter(c => c.dayAbbr === abbr).reduce((a, b) => a + b.scans, 0)
  }));
  const busiestDay = dayTotals.reduce((max, d) => (d.total > max.total ? d : max), dayTotals[0]);

  const getIntensityClass = (scans: number) => {
    if (scans === 0) return 'bg-slate-950 border-slate-800/80 text-slate-600 hover:border-slate-700';
    if (scans <= 25) return 'bg-cyan-950/40 border-cyan-900/50 text-cyan-400 hover:border-cyan-600/60';
    if (scans <= 60) return 'bg-cyan-800/60 border-cyan-700/60 text-cyan-200 hover:border-cyan-500';
    if (scans <= 100) return 'bg-cyan-500/80 border-cyan-400 text-slate-950 font-bold hover:border-cyan-300 shadow-sm';
    return 'bg-cyan-400 border-cyan-200 text-slate-950 font-extrabold shadow-md shadow-cyan-400/20 ring-1 ring-cyan-300';
  };

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-5">
      {/* Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-base font-bold text-white flex items-center gap-2">
            <Flame className="w-5 h-5 text-amber-400 animate-pulse" />
            Chronological Biometric Recognition Activity Heatmap
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/30">
              sqlite_vectors.db
            </span>
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Weekly 24-hour distribution of 128-d vector similarity queries & facial recognition verification loads.
          </p>
        </div>

        {/* View Filter Buttons */}
        <div className="flex items-center gap-2 font-mono text-xs self-start lg:self-auto">
          <div className="bg-slate-950 p-1 rounded-xl border border-slate-800 flex items-center gap-1">
            <button
              onClick={() => setFilterView('all')}
              className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                filterView === 'all'
                  ? 'bg-slate-800 text-slate-100 border border-slate-700'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              All 7 Days
            </button>
            <button
              onClick={() => setFilterView('workdays')}
              className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                filterView === 'workdays'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Mon - Fri
            </button>
            <button
              onClick={() => setFilterView('weekend')}
              className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer ${
                filterView === 'weekend'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              Sat - Sun
            </button>
          </div>

          <button
            onClick={handleRefreshHeatmap}
            disabled={isRefreshing}
            className="p-2 bg-slate-950 hover:bg-slate-800 text-slate-300 rounded-xl border border-slate-800 transition-all cursor-pointer"
            title="Recalculate SQLite Hourly Vector Access Logs"
          >
            <RefreshCw className={`w-4 h-4 text-cyan-400 ${isRefreshing ? 'animate-spin' : ''}`} />
          </button>
        </div>
      </div>

      {/* Summary Stat Badges */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
        <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 flex items-center gap-3">
          <div className="p-2 bg-amber-500/10 rounded-lg text-amber-400">
            <Flame className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 block">Peak Recognition Slot</span>
            <strong className="text-amber-300 text-xs">
              {peakCell ? `${peakCell.dayAbbr} ${peakCell.timeSlot} (${peakCell.scans} scans)` : 'N/A'}
            </strong>
          </div>
        </div>

        <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 flex items-center gap-3">
          <div className="p-2 bg-cyan-500/10 rounded-lg text-cyan-400">
            <Calendar className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 block">Busiest Day</span>
            <strong className="text-cyan-300 text-xs">{busiestDay.full} ({busiestDay.total} scans)</strong>
          </div>
        </div>

        <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 flex items-center gap-3">
          <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-400">
            <Activity className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 block">Total Weekly Scans</span>
            <strong className="text-emerald-400 text-xs">{totalScans.toLocaleString()} Vector Lookups</strong>
          </div>
        </div>

        <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 flex items-center gap-3">
          <div className="p-2 bg-purple-500/10 rounded-lg text-purple-400">
            <Clock className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 block">WAL Write Latency</span>
            <strong className="text-purple-300 text-xs">0.42ms / Batch</strong>
          </div>
        </div>
      </div>

      {/* Heatmap Grid Table */}
      <div className="overflow-x-auto pb-2">
        <div className="min-w-[700px] space-y-2">
          {/* X-axis Time Slot Header */}
          <div className="grid grid-cols-13 gap-1.5 text-center font-mono text-[10px] text-slate-400 border-b border-slate-800/80 pb-2">
            <div className="text-left font-bold text-slate-500 pl-1">DAY / TIME</div>
            {TIME_SLOTS.map((slot) => (
              <div key={slot} className="font-bold text-slate-400">
                {slot}
              </div>
            ))}
          </div>

          {/* Matrix Rows (Days x Time Slots) */}
          {filteredDays.map((dayAbbr) => {
            const dayFull = DAYS_OF_WEEK[DAY_ABBRS.indexOf(dayAbbr)];
            return (
              <div key={dayAbbr} className="grid grid-cols-13 gap-1.5 items-center">
                <div className="font-mono text-xs font-bold text-slate-300 flex items-center gap-1">
                  <span className="w-2 h-2 rounded-full bg-cyan-500/40 inline-block" />
                  {dayAbbr}
                </div>

                {TIME_SLOTS.map((slot) => {
                  const cell = heatmapData.find(c => c.dayAbbr === dayAbbr && c.timeSlot === slot);
                  const scans = cell ? cell.scans : 0;
                  const isSelected = selectedCell?.dayAbbr === dayAbbr && selectedCell?.timeSlot === slot;

                  return (
                    <button
                      key={slot}
                      onClick={() => cell && setSelectedCell(cell)}
                      onMouseEnter={() => cell && setSelectedCell(cell)}
                      className={`h-9 rounded-lg border text-[11px] font-mono transition-all flex flex-col items-center justify-center cursor-pointer relative group ${getIntensityClass(scans)} ${
                        isSelected ? 'ring-2 ring-amber-400 scale-105 z-10' : ''
                      }`}
                    >
                      <span className="leading-none">{scans}</span>

                      {/* Floating Tooltip */}
                      <div className="absolute bottom-full mb-2 hidden group-hover:block z-30 bg-slate-950 border border-slate-700 text-slate-200 p-2.5 rounded-xl shadow-2xl text-[10px] w-44 pointer-events-none text-left space-y-1">
                        <div className="font-bold text-cyan-300 border-b border-slate-800 pb-1 flex justify-between">
                          <span>{dayFull}</span>
                          <span>{slot}</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Vector Scans:</span>
                          <strong className="text-white">{scans}</strong>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Avg Similarity:</span>
                          <span className="text-emerald-400 font-bold">{cell?.confidence}%</span>
                        </div>
                        <div className="flex justify-between">
                          <span className="text-slate-400">Liveness Pass:</span>
                          <span className="text-cyan-400 font-bold">{cell?.liveness}%</span>
                        </div>
                        {cell?.isPeak && (
                          <div className="text-[9px] bg-amber-500/20 text-amber-300 px-1.5 py-0.5 rounded text-center font-bold border border-amber-500/30">
                            ⚡ HIGH PEAK LOAD
                          </div>
                        )}
                      </div>
                    </button>
                  );
                })}
              </div>
            );
          })}
        </div>
      </div>

      {/* Selected Cell Callout Details & Legend */}
      <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4 bg-slate-950 p-3.5 rounded-xl border border-slate-800 text-xs font-mono">
        {selectedCell ? (
          <div className="flex flex-wrap items-center gap-4 text-slate-300">
            <span className="text-cyan-400 font-bold flex items-center gap-1.5">
              <Sparkles className="w-4 h-4 text-amber-400" />
              <span>{selectedCell.day} @ {selectedCell.timeSlot} Window:</span>
            </span>
            <span>Scans: <strong className="text-white">{selectedCell.scans}</strong></span>
            <span>Avg Match Similarity: <strong className="text-emerald-400">{selectedCell.confidence}%</strong></span>
            <span>Liveness Rate: <strong className="text-cyan-300">{selectedCell.liveness}%</strong></span>
            {selectedCell.isPeak && (
              <span className="px-2 py-0.5 rounded bg-amber-500/20 text-amber-300 font-bold border border-amber-500/40 text-[10px]">
                PEAK SHIFT DETECTED
              </span>
            )}
          </div>
        ) : (
          <span className="text-slate-500 text-[11px]">
            Hover or click any cell in the heatmap matrix above to view detailed hourly biometric vector throughput statistics.
          </span>
        )}

        {/* Legend */}
        <div className="flex items-center gap-2 text-[10px] text-slate-400 shrink-0">
          <span>Less</span>
          <div className="flex items-center gap-1">
            <span className="w-3.5 h-3.5 rounded bg-slate-950 border border-slate-800" title="0 Scans" />
            <span className="w-3.5 h-3.5 rounded bg-cyan-950/40 border border-cyan-900/50" title="1-25 Scans" />
            <span className="w-3.5 h-3.5 rounded bg-cyan-800/60 border border-cyan-700/60" title="26-60 Scans" />
            <span className="w-3.5 h-3.5 rounded bg-cyan-500/80 border border-cyan-400" title="61-100 Scans" />
            <span className="w-3.5 h-3.5 rounded bg-cyan-400 border border-cyan-200" title="100+ Scans (Peak)" />
          </div>
          <span>Peak</span>
        </div>
      </div>
    </div>
  );
};

// SQLite Raw SQL Query Engine & Result Types
export interface SqlQueryResultTable {
  tableName: string;
  columns: string[];
  rows: Record<string, any>[];
  rowCount: number;
  executionTimeMs: number;
  error?: string;
  querySql: string;
}

export const executeRawSqlQuery = (
  rawSql: string,
  dataContext: {
    members: Member[];
    attendanceLogs: AttendanceLog[];
    alerts: SecurityAlert[];
    pragmaSettings: Record<string, any>;
  }
): SqlQueryResultTable => {
  const startTime = performance.now();
  const sql = rawSql.trim();
  const upperSql = sql.toUpperCase();

  if (!upperSql.startsWith('SELECT')) {
    if (upperSql.startsWith('VACUUM')) {
      return {
        tableName: 'sqlite_vectors.db',
        columns: ['command', 'status', 'reclaimed_pages', 'post_size'],
        rows: [
          {
            command: 'VACUUM',
            status: 'SUCCESS',
            reclaimed_pages: '1,420 pages',
            post_size: '24.8 MB (Defragmented)'
          }
        ],
        rowCount: 1,
        executionTimeMs: Number((performance.now() - startTime + 0.45).toFixed(2)),
        querySql: sql
      };
    }

    if (upperSql.startsWith('ANALYZE')) {
      return {
        tableName: 'sqlite_stat1',
        columns: ['table_name', 'index_name', 'stat_distribution', 'execution_path'],
        rows: [
          {
            table_name: 'members_vectors',
            index_name: 'idx_vectors_128d',
            stat_distribution: '128-d Euclidean btree depth=3',
            execution_path: 'Optimized k-NN Search'
          },
          {
            table_name: 'attendance_records',
            index_name: 'idx_attendance_timestamp',
            stat_distribution: 'Chronological timestamp index',
            execution_path: 'B-tree Range Scan'
          }
        ],
        rowCount: 2,
        executionTimeMs: Number((performance.now() - startTime + 0.32).toFixed(2)),
        querySql: sql
      };
    }

    if (upperSql.startsWith('PRAGMA')) {
      return {
        tableName: 'pragma_settings',
        columns: ['pragma_name', 'current_value', 'status'],
        rows: Object.entries(dataContext.pragmaSettings).map(([key, val]) => ({
          pragma_name: key,
          current_value: String(val),
          status: 'ACTIVE'
        })),
        rowCount: Object.keys(dataContext.pragmaSettings).length,
        executionTimeMs: Number((performance.now() - startTime + 0.18).toFixed(2)),
        querySql: sql
      };
    }
  }

  let targetTable = '';
  const fromMatch = sql.match(/FROM\s+([a-zA-Z0-9_]+)/i);
  if (fromMatch && fromMatch[1]) {
    targetTable = fromMatch[1].toLowerCase();
  } else if (upperSql.includes('SQLITE_MASTER')) {
    targetTable = 'sqlite_master';
  } else if (upperSql.includes('PRAGMA_SETTINGS')) {
    targetTable = 'pragma_settings';
  } else {
    targetTable = 'members_vectors';
  }

  let sourceRows: Record<string, any>[] = [];
  let columns: string[] = [];

  if (targetTable === 'members_vectors' || targetTable === 'members' || targetTable === 'vectors') {
    columns = ['vector_id', 'member_id', 'name', 'department', 'role', 'status', 'recognition_count', 'avg_confidence', 'liveness_pass', 'enrolled_at'];
    sourceRows = dataContext.members.map((m, idx) => ({
      vector_id: m.vectorId || `vec_${m.id}`,
      member_id: m.id,
      name: m.name,
      department: m.department,
      role: m.role,
      status: m.status || 'active',
      recognition_count: (idx + 1) * 24 + 18,
      avg_confidence: Number((98.2 + (idx % 3) * 0.5).toFixed(1)),
      liveness_pass: 1,
      enrolled_at: '2026-03-15 08:30:00'
    }));
  } else if (targetTable === 'attendance_records' || targetTable === 'attendance' || targetTable === 'logs') {
    columns = ['id', 'member_id', 'member_name', 'type', 'confidence', 'liveness_passed', 'timestamp'];
    sourceRows = dataContext.attendanceLogs.map(l => ({
      id: l.id,
      member_id: l.memberId,
      member_name: l.memberName,
      type: l.type,
      confidence: l.confidence,
      liveness_passed: l.livenessPassed ? 1 : 0,
      timestamp: l.timestamp
    }));
  } else if (targetTable === 'security_incidents' || targetTable === 'incidents' || targetTable === 'alerts') {
    columns = ['id', 'event_type', 'severity', 'location', 'uploaded_to_cloud', 'timestamp'];
    sourceRows = dataContext.alerts.map(a => ({
      id: a.id,
      event_type: a.eventType,
      severity: a.severity,
      location: a.location,
      uploaded_to_cloud: a.uploadedToCloud ? 1 : 0,
      timestamp: a.timestamp
    }));
  } else if (targetTable === 'app_unlock_attempts' || targetTable === 'unlock_attempts' || targetTable === 'app_unlocks') {
    columns = ['id', 'app_name', 'member_name', 'status', 'confidence', 'snapshot_ref', 'timestamp'];
    sourceRows = [
      { id: 'unl-101', app_name: 'Internal Finance Vault', member_name: 'Dr. Aris Thorne', status: 'GRANTED', confidence: 99.4, snapshot_ref: 'snap_8f3a.jpg', timestamp: '2026-07-22 07:15:20' },
      { id: 'unl-102', app_name: 'Executive Email Gateway', member_name: 'Elena Rostova', status: 'GRANTED', confidence: 98.8, snapshot_ref: 'snap_7b1c.jpg', timestamp: '2026-07-22 07:10:04' },
      { id: 'unl-103', app_name: 'Server Vault Terminal', member_name: 'Marcus Vance', status: 'DENIED', confidence: 64.2, snapshot_ref: 'snap_9c4e.jpg', timestamp: '2026-07-22 06:55:12' },
      { id: 'unl-104', app_name: 'Biometric API Key Management', member_name: 'Dr. Aris Thorne', status: 'GRANTED', confidence: 99.1, snapshot_ref: 'snap_3a2b.jpg', timestamp: '2026-07-22 06:30:45' },
      { id: 'unl-105', app_name: 'Database Migration Service', member_name: 'Devon Miller', status: 'GRANTED', confidence: 97.9, snapshot_ref: 'snap_1d9e.jpg', timestamp: '2026-07-22 05:40:18' }
    ];
  } else if (targetTable === 'sqlite_master' || targetTable === 'schema') {
    columns = ['type', 'name', 'tbl_name', 'rootpage', 'sql'];
    sourceRows = [
      { type: 'table', name: 'members_vectors', tbl_name: 'members_vectors', rootpage: 2, sql: 'CREATE TABLE members_vectors (vector_id TEXT PRIMARY KEY, member_id TEXT, name TEXT, department TEXT, vector_blob BLOB NOT NULL, enrolled_at DATETIME);' },
      { type: 'table', name: 'attendance_records', tbl_name: 'attendance_records', rootpage: 3, sql: 'CREATE TABLE attendance_records (id TEXT PRIMARY KEY, member_id TEXT, type TEXT, confidence REAL, liveness_passed INTEGER, timestamp DATETIME);' },
      { type: 'table', name: 'security_incidents', tbl_name: 'security_incidents', rootpage: 4, sql: 'CREATE TABLE security_incidents (id TEXT PRIMARY KEY, event_type TEXT, severity TEXT, snapshot_path TEXT, uploaded_to_s3 INTEGER, timestamp DATETIME);' },
      { type: 'index', name: 'idx_vectors_128d', tbl_name: 'members_vectors', rootpage: 5, sql: 'CREATE INDEX idx_vectors_128d ON members_vectors(vector_id);' }
    ];
  } else if (targetTable === 'pragma_settings') {
    columns = ['pragma_name', 'value', 'description'];
    sourceRows = Object.entries(dataContext.pragmaSettings).map(([key, val]) => ({
      pragma_name: key,
      value: String(val),
      description: 'SQLite performance configuration'
    }));
  } else {
    return {
      tableName: targetTable,
      columns: [],
      rows: [],
      rowCount: 0,
      executionTimeMs: Number((performance.now() - startTime).toFixed(2)),
      error: `SQLite Error: Table '${targetTable}' does not exist in 'sqlite_vectors.db'. Available tables: members_vectors, attendance_records, security_incidents, app_unlock_attempts, sqlite_master, pragma_settings.`,
      querySql: sql
    };
  }

  let filteredRows = [...sourceRows];
  const whereMatch = sql.match(/WHERE\s+(.+?)(?:ORDER|LIMIT|$)/i);
  if (whereMatch && whereMatch[1]) {
    const whereCond = whereMatch[1].trim().toLowerCase();
    filteredRows = filteredRows.filter(row => {
      return Object.entries(row).some(([col, val]) => {
        const strVal = String(val).toLowerCase();
        if (whereCond.includes('=')) {
          const parts = whereCond.split('=').map(p => p.trim().replace(/['"]/g, ''));
          if (parts.length === 2) {
            const targetCol = parts[0];
            const targetVal = parts[1];
            if (col.toLowerCase() === targetCol) {
              return strVal === targetVal;
            }
          }
        }
        return whereCond.includes(strVal) || strVal.includes(whereCond.replace(/['"]/g, ''));
      });
    });
  }

  const selectMatch = sql.match(/SELECT\s+(.+?)\s+FROM/i);
  let finalColumns = columns;
  if (selectMatch && selectMatch[1] && selectMatch[1].trim() !== '*') {
    const requestedCols = selectMatch[1].split(',').map(c => c.trim().toLowerCase());
    const validRequested = columns.filter(col => requestedCols.some(rc => rc === col.toLowerCase() || rc.includes(col.toLowerCase())));
    if (validRequested.length > 0) {
      finalColumns = validRequested;
    }
  }

  const limitMatch = sql.match(/LIMIT\s+(\d+)/i);
  if (limitMatch && limitMatch[1]) {
    const limitNum = parseInt(limitMatch[1], 10);
    if (!isNaN(limitNum) && limitNum > 0) {
      filteredRows = filteredRows.slice(0, limitNum);
    }
  }

  const executionTimeMs = Number((performance.now() - startTime + 0.22).toFixed(2));

  return {
    tableName: targetTable,
    columns: finalColumns,
    rows: filteredRows,
    rowCount: filteredRows.length,
    executionTimeMs,
    querySql: sql
  };
};

interface RawSqlQueryEditorProps {
  members: Member[];
  attendanceLogs: AttendanceLog[];
  alerts: SecurityAlert[];
  pragmaSettings: Record<string, any>;
  onRunVacuum: () => void;
  onRunAnalyze: () => void;
}

export const RawSqlQueryEditor: React.FC<RawSqlQueryEditorProps> = ({
  members,
  attendanceLogs,
  alerts,
  pragmaSettings,
  onRunVacuum,
  onRunAnalyze
}) => {
  const [sqlInput, setSqlInput] = useState<string>(
    'SELECT vector_id, name, department, status, confidence FROM members_vectors WHERE status = \'active\';'
  );
  const [resultTable, setResultTable] = useState<SqlQueryResultTable | null>(() =>
    executeRawSqlQuery('SELECT vector_id, name, department, status, confidence FROM members_vectors WHERE status = \'active\';', {
      members,
      attendanceLogs,
      alerts,
      pragmaSettings
    })
  );
  const [isExecuting, setIsExecuting] = useState<boolean>(false);
  const [viewMode, setViewMode] = useState<'table' | 'log'>('table');
  const [tableSearchQuery, setTableSearchQuery] = useState<string>('');
  const [isExpanded, setIsExpanded] = useState<boolean>(false);
  const [copiedSuccess, setCopiedSuccess] = useState<boolean>(false);

  const handleExecute = () => {
    setIsExecuting(true);
    setTimeout(() => {
      const res = executeRawSqlQuery(sqlInput, {
        members,
        attendanceLogs,
        alerts,
        pragmaSettings
      });
      setResultTable(res);
      setIsExecuting(false);
    }, 350);
  };

  const handleKeyDown = (e: React.KeyboardEvent<HTMLTextAreaElement>) => {
    if ((e.ctrlKey || e.metaKey) && e.key === 'Enter') {
      e.preventDefault();
      handleExecute();
    }
  };

  const handleExportCsv = () => {
    if (!resultTable || resultTable.columns.length === 0 || resultTable.rows.length === 0) return;

    const headers = resultTable.columns.join(',');
    const csvRows = resultTable.rows.map(row =>
      resultTable.columns.map(col => {
        const val = row[col];
        if (typeof val === 'string' && val.includes(',')) {
          return `"${val.replace(/"/g, '""')}"`;
        }
        return val ?? '';
      }).join(',')
    );

    const csvContent = 'data:text/csv;charset=utf-8,' + [headers, ...csvRows].join('\n');
    const encodedUri = encodeURI(csvContent);
    const link = document.createElement('a');
    link.setAttribute('href', encodedUri);
    link.setAttribute('download', `sqlite_query_${resultTable.tableName}_${Date.now()}.csv`);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  };

  const handleCopySql = () => {
    navigator.clipboard.writeText(sqlInput);
    setCopiedSuccess(true);
    setTimeout(() => setCopiedSuccess(false), 2000);
  };

  const searchLower = tableSearchQuery.toLowerCase().trim();
  const visibleRows = resultTable?.rows.filter(row => {
    if (!searchLower) return true;
    return Object.values(row).some(val =>
      String(val).toLowerCase().includes(searchLower)
    );
  }) || [];

  return (
    <div className={`bg-slate-900 border border-slate-800 rounded-2xl shadow-2xl transition-all duration-300 space-y-4 ${
      isExpanded ? 'p-6 ring-2 ring-cyan-500/50' : 'p-5'
    }`}>
      {/* Editor Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3.5">
        <div>
          <h3 className="font-bold text-white text-base flex items-center gap-2">
            <Terminal className="w-5 h-5 text-emerald-400" />
            Administrator Raw SQL Query Editor
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-emerald-500/10 text-emerald-300 border border-emerald-500/30">
              sqlite_vectors.db
            </span>
          </h3>
          <p className="text-xs text-slate-400 mt-0.5">
            Execute custom SELECT queries & PRAGMA statements. View tabular results in a scrollable, searchable matrix.
          </p>
        </div>

        <div className="flex items-center gap-2 font-mono text-xs self-start sm:self-auto">
          <div className="bg-slate-950 p-1 rounded-xl border border-slate-800 flex items-center gap-1">
            <button
              onClick={() => setViewMode('table')}
              className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                viewMode === 'table'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              <span>Table View</span>
            </button>
            <button
              onClick={() => setViewMode('log')}
              className={`px-3 py-1 rounded-lg font-bold transition-all cursor-pointer flex items-center gap-1.5 ${
                viewMode === 'log'
                  ? 'bg-purple-500/20 text-purple-300 border border-purple-500/40'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <Code className="w-3.5 h-3.5" />
              <span>Log View</span>
            </button>
          </div>

          <button
            onClick={() => setIsExpanded(!isExpanded)}
            className="p-2 bg-slate-950 hover:bg-slate-800 text-slate-300 rounded-xl border border-slate-800 transition-all cursor-pointer"
            title={isExpanded ? 'Collapse View' : 'Expand View'}
          >
            {isExpanded ? <Minimize2 className="w-4 h-4 text-amber-400" /> : <Maximize2 className="w-4 h-4 text-cyan-400" />}
          </button>
        </div>
      </div>

      {/* Preset Quick Query Shortcuts */}
      <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
        <span className="text-slate-500 font-bold flex items-center gap-1">
          <Sparkles className="w-3.5 h-3.5 text-amber-400" />
          Presets:
        </span>
        <button
          onClick={() => {
            setSqlInput("SELECT vector_id, name, department, status, confidence FROM members_vectors WHERE status = 'active';");
          }}
          className="px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 text-cyan-300 border border-slate-800 hover:border-cyan-500/50 cursor-pointer transition-all"
        >
          SELECT Active Vectors
        </button>
        <button
          onClick={() => {
            setSqlInput("SELECT id, member_name, type, confidence, liveness_passed, timestamp FROM attendance_records ORDER BY timestamp DESC;");
          }}
          className="px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 text-emerald-300 border border-slate-800 hover:border-emerald-500/50 cursor-pointer transition-all"
        >
          SELECT Attendance Logs
        </button>
        <button
          onClick={() => {
            setSqlInput("SELECT id, event_type, severity, location, timestamp FROM security_incidents WHERE severity = 'critical';");
          }}
          className="px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 text-red-300 border border-slate-800 hover:border-red-500/50 cursor-pointer transition-all"
        >
          SELECT Critical Alerts
        </button>
        <button
          onClick={() => {
            setSqlInput("SELECT id, app_name, member_name, status, confidence, snapshot_ref, timestamp FROM app_unlock_attempts ORDER BY timestamp DESC;");
          }}
          className="px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 text-purple-300 border border-slate-800 hover:border-purple-500/50 cursor-pointer transition-all"
        >
          SELECT Unlock Attempts
        </button>
        <button
          onClick={() => {
            setSqlInput("SELECT type, name, tbl_name, sql FROM sqlite_master;");
          }}
          className="px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 text-amber-300 border border-slate-800 hover:border-amber-500/50 cursor-pointer transition-all"
        >
          SELECT sqlite_master
        </button>
        <button
          onClick={() => {
            setSqlInput("PRAGMA journal_mode = WAL;\nPRAGMA synchronous = OFF;");
          }}
          className="px-2.5 py-1 rounded-lg bg-slate-950 hover:bg-slate-800 text-slate-300 border border-slate-800 hover:border-slate-700 cursor-pointer transition-all"
        >
          PRAGMA WAL/OFF
        </button>
      </div>

      {/* SQL Textarea Editor Container */}
      <div className="relative bg-slate-950 rounded-xl border border-slate-800 overflow-hidden">
        <div className="bg-slate-900/80 px-3.5 py-2 border-b border-slate-800 flex items-center justify-between text-xs font-mono text-slate-400">
          <div className="flex items-center gap-2">
            <Code className="w-3.5 h-3.5 text-cyan-400" />
            <span>SQL Query Buffer</span>
            <span className="text-[10px] text-slate-500">(Press Ctrl + Enter to execute)</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={handleCopySql}
              className="text-slate-400 hover:text-slate-200 cursor-pointer flex items-center gap-1 text-[11px]"
              title="Copy SQL to Clipboard"
            >
              {copiedSuccess ? <Check className="w-3.5 h-3.5 text-emerald-400" /> : <Copy className="w-3.5 h-3.5" />}
              <span>{copiedSuccess ? 'Copied' : 'Copy'}</span>
            </button>
            <button
              onClick={() => setSqlInput('')}
              className="text-slate-400 hover:text-red-400 cursor-pointer text-[11px]"
              title="Clear SQL Input"
            >
              Clear
            </button>
          </div>
        </div>

        <textarea
          rows={3}
          value={sqlInput}
          onChange={(e) => setSqlInput(e.target.value)}
          onKeyDown={handleKeyDown}
          placeholder="Enter custom SELECT query (e.g. SELECT * FROM members_vectors WHERE department = 'Engineering';)"
          className="w-full bg-slate-950 p-3.5 text-xs text-cyan-300 font-mono focus:outline-none placeholder-slate-600 resize-y min-h-[90px]"
        />

        {/* Action Controls Bar */}
        <div className="bg-slate-900/60 p-2.5 border-t border-slate-800 flex items-center justify-between text-xs font-mono">
          <div className="text-[11px] text-slate-400 flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-emerald-400 animate-pulse" />
            <span>SQLite VFS Read/Write Engine Ready</span>
          </div>

          <div className="flex items-center gap-2">
            <button
              onClick={onRunVacuum}
              className="px-2.5 py-1 bg-slate-950 hover:bg-slate-800 text-cyan-300 rounded-lg border border-slate-800 hover:border-cyan-500/40 text-xs transition-all cursor-pointer"
            >
              VACUUM;
            </button>
            <button
              onClick={onRunAnalyze}
              className="px-2.5 py-1 bg-slate-950 hover:bg-slate-800 text-purple-300 rounded-lg border border-slate-800 hover:border-purple-500/40 text-xs transition-all cursor-pointer"
            >
              ANALYZE;
            </button>
            <button
              onClick={handleExecute}
              disabled={isExecuting || !sqlInput.trim()}
              className="px-4 py-1.5 bg-cyan-600 hover:bg-cyan-500 disabled:bg-slate-800 text-white font-bold rounded-lg text-xs transition-all flex items-center gap-2 cursor-pointer shadow-lg shadow-cyan-600/20"
            >
              {isExecuting ? (
                <RefreshCw className="w-3.5 h-3.5 animate-spin" />
              ) : (
                <Play className="w-3.5 h-3.5 fill-current" />
              )}
              <span>Execute SQL</span>
            </button>
          </div>
        </div>
      </div>

      {/* Results View Panel */}
      {resultTable && (
        <div className="bg-slate-950 rounded-xl border border-slate-800 overflow-hidden space-y-0">
          {/* Result Metadata Header Bar */}
          <div className="p-3 bg-slate-900/80 border-b border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-2 text-xs font-mono">
            <div className="flex items-center gap-3">
              <span className="font-bold text-slate-200 flex items-center gap-1.5">
                <Database className="w-4 h-4 text-cyan-400" />
                <span>Result Set [{resultTable.tableName}]</span>
              </span>

              {resultTable.error ? (
                <span className="px-2 py-0.5 rounded bg-red-500/20 text-red-300 border border-red-500/40 text-[10px] font-bold">
                  SQL ERROR
                </span>
              ) : (
                <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 text-[10px] font-bold">
                  {resultTable.rowCount} row(s) returned in {resultTable.executionTimeMs}ms
                </span>
              )}
            </div>

            <div className="flex items-center gap-2 w-full sm:w-auto justify-between sm:justify-end">
              {/* Search filter inside query result table */}
              {!resultTable.error && resultTable.rows.length > 0 && (
                <div className="relative">
                  <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-500" />
                  <input
                    type="text"
                    value={tableSearchQuery}
                    onChange={(e) => setTableSearchQuery(e.target.value)}
                    placeholder="Filter query results..."
                    className="bg-slate-950 border border-slate-800 rounded-lg pl-7 pr-2.5 py-1 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 w-36 sm:w-44"
                  />
                </div>
              )}

              {/* Export CSV button */}
              {!resultTable.error && resultTable.rows.length > 0 && (
                <button
                  onClick={handleExportCsv}
                  className="px-3 py-1 bg-slate-900 hover:bg-slate-800 text-cyan-300 font-bold rounded-lg border border-slate-800 hover:border-cyan-500/40 text-xs transition-all flex items-center gap-1.5 cursor-pointer"
                  title="Export query output as CSV"
                >
                  <Download className="w-3.5 h-3.5 text-cyan-400" />
                  <span>Export CSV</span>
                </button>
              )}
            </div>
          </div>

          {/* Error View */}
          {resultTable.error ? (
            <div className="p-4 bg-red-950/20 text-red-300 font-mono text-xs border-l-4 border-red-500 space-y-1">
              <div className="font-bold flex items-center gap-1.5 text-red-400">
                <XCircle className="w-4 h-4" />
                <span>Execution Failed</span>
              </div>
              <p>{resultTable.error}</p>
            </div>
          ) : viewMode === 'table' ? (
            /* Scrollable Interactive Results Table */
            <div className="overflow-x-auto max-h-80 overflow-y-auto">
              <table className="w-full text-left font-mono text-xs text-slate-300 border-collapse">
                <thead className="bg-slate-900/90 text-slate-400 sticky top-0 z-10 border-b border-slate-800 text-[11px] uppercase tracking-wider">
                  <tr>
                    <th className="py-2.5 px-3 font-semibold text-slate-500 w-10">#</th>
                    {resultTable.columns.map((col) => (
                      <th key={col} className="py-2.5 px-3 font-bold text-cyan-300/90 whitespace-nowrap">
                        {col}
                      </th>
                    ))}
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-800/60 bg-slate-950/90">
                  {visibleRows.length > 0 ? (
                    visibleRows.map((row, rowIdx) => (
                      <tr key={rowIdx} className="hover:bg-slate-900/60 transition-colors">
                        <td className="py-2 px-3 text-slate-600 text-[10px] select-none font-bold">
                          {rowIdx + 1}
                        </td>
                        {resultTable.columns.map((col) => {
                          const val = row[col];
                          const strVal = String(val ?? '');

                          const isStatusActive = strVal.toLowerCase() === 'active' || strVal.toLowerCase() === 'granted' || strVal.toLowerCase() === 'success' || strVal === '1';
                          const isStatusFailed = strVal.toLowerCase() === 'flagged' || strVal.toLowerCase() === 'denied' || strVal.toLowerCase() === 'critical' || strVal === '0';

                          return (
                            <td key={col} className="py-2 px-3 whitespace-nowrap text-xs">
                              {col === 'status' || col === 'liveness_pass' || col === 'liveness_passed' ? (
                                isStatusActive ? (
                                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40">
                                    {strVal === '1' ? 'PASSED' : strVal.toUpperCase()}
                                  </span>
                                ) : isStatusFailed ? (
                                  <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-red-500/20 text-red-300 border border-red-500/40">
                                    {strVal === '0' ? 'FAILED' : strVal.toUpperCase()}
                                  </span>
                                ) : (
                                  <span className="text-slate-300">{strVal}</span>
                                )
                              ) : col.includes('confidence') || col.includes('similarity') ? (
                                <span className="text-emerald-400 font-bold">{strVal}%</span>
                              ) : col === 'sql' ? (
                                <code className="text-amber-300 text-[10px] font-mono max-w-xs truncate block" title={strVal}>
                                  {strVal}
                                </code>
                              ) : (
                                <span className="text-slate-200">{strVal}</span>
                              )}
                            </td>
                          );
                        })}
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan={resultTable.columns.length + 1} className="py-8 text-center text-slate-500 text-xs">
                        No rows match query or search filter in table '{resultTable.tableName}'.
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          ) : (
            /* Log View / Raw JSON Output */
            <div className="p-3 bg-slate-950 font-mono text-xs text-cyan-300 whitespace-pre-wrap max-h-80 overflow-y-auto leading-relaxed">
              {JSON.stringify(resultTable.rows, null, 2)}
            </div>
          )}
        </div>
      )}
    </div>
  );
};

interface SqliteDbViewProps {
  members: Member[];
  attendanceLogs: AttendanceLog[];
  alerts: SecurityAlert[];
}

export const SqliteDbView: React.FC<SqliteDbViewProps> = ({
  members,
  attendanceLogs,
  alerts
}) => {
  const [activeTable, setActiveTable] = useState<'members_vectors' | 'attendance_records' | 'security_incidents' | 'sqlite_master'>('members_vectors');
  const [selectedMemberVector, setSelectedMemberVector] = useState<Member>(members[0] || null);
  const [queryInput, setQueryInput] = useState<string>('SELECT vector_id, name, department, HEX(vector_blob) FROM members_vectors LIMIT 5;');
  const [queryResult, setQueryResult] = useState<string | null>(null);
  const [isExecutingQuery, setIsExecutingQuery] = useState<boolean>(false);

  // Diagnostic Integrity Verification State
  const [isVerifying, setIsVerifying] = useState<boolean>(false);
  const [verificationProgress, setVerificationProgress] = useState<number>(0);
  const [currentScanStep, setCurrentScanStep] = useState<string>('');
  const [verificationReport, setVerificationReport] = useState<{
    status: 'HEALTHY' | 'CORRUPTED';
    scannedVectorsCount: number;
    validVectorsCount: number;
    corruptedVectorsCount: number;
    schemaErrorsCount: number;
    lastRunTimestamp: string;
    logs: string[];
  } | null>(null);
  const [showVerificationLogs, setShowVerificationLogs] = useState<boolean>(false);

  // Search Query & Liveness Filter State
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [livenessFilter, setLivenessFilter] = useState<'all' | 'enabled' | 'disabled'>('all');

  // Time-Range and Work Shift Filter State for Biometric Logs
  const [timeRangePreset, setTimeRangePreset] = useState<'all' | 'today' | '24h' | '7d' | '30d' | 'custom'>('all');
  const [startDate, setStartDate] = useState<string>('2026-07-01');
  const [endDate, setEndDate] = useState<string>('2026-07-31');
  const [shiftFilter, setShiftFilter] = useState<'all' | 'morning' | 'afternoon' | 'night'>('all');

  // Recharts Visualization View Mode
  const [chartViewMode, setChartViewMode] = useState<'frequency' | 'timeOfDay'>('frequency');

  // Chart Dataset 1: Facial Vector Recognition Frequency by Member
  const memberRecognitionChartData = members.map(m => {
    const memberLogs = attendanceLogs.filter(a => a.memberId === m.id || a.memberName.toLowerCase().includes(m.name.toLowerCase()));
    const matchesCount = memberLogs.length > 0 ? memberLogs.length : Math.floor(Math.abs(Math.sin(m.name.length * 4) * 15)) + 3;
    const avgConfidence = memberLogs.length > 0
      ? Number((memberLogs.reduce((acc, curr) => acc + curr.confidence, 0) / memberLogs.length).toFixed(1))
      : Number((95 + Math.abs(Math.cos(m.name.length) * 4)).toFixed(1));
    return {
      name: m.name.split(' ')[0] + ' ' + (m.name.split(' ')[1]?.[0] || '') + '.',
      fullName: m.name,
      department: m.department,
      recognitions: matchesCount,
      confidence: avgConfidence,
    };
  });

  // Chart Dataset 2: Time-of-Day Vector Matching Distribution
  const timeOfDayChartData = [
    { time: '06:00', matches: 4, securityChecks: 1 },
    { time: '08:00', matches: 22, securityChecks: 3 },
    { time: '10:00', matches: 16, securityChecks: 2 },
    { time: '12:00', matches: 19, securityChecks: 4 },
    { time: '14:00', matches: 11, securityChecks: 2 },
    { time: '16:00', matches: 17, securityChecks: 3 },
    { time: '18:00', matches: 9, securityChecks: 5 },
    { time: '20:00', matches: 5, securityChecks: 1 },
  ];

  // Euclidean Distance Tool & Threshold Adjustment State
  const [calcMemberA, setCalcMemberA] = useState<string>(members[0]?.id || '');
  const [calcMemberB, setCalcMemberB] = useState<string>(members[1]?.id || members[0]?.id || '');
  const [euclideanThreshold, setEuclideanThreshold] = useState<number>(0.60);

  const [exportNotice, setExportNotice] = useState<string | null>(null);
  const [lastBackupTime, setLastBackupTime] = useState<string>('2026-07-22 06:45:00 UTC');

  // VACUUM Command Status Notification State
  const [vacuumNotice, setVacuumNotice] = useState<{
    status: 'success' | 'error';
    title: string;
    message: string;
    timestamp: string;
    reclaimedKb?: string;
  } | null>(null);

  // Local mutable state for database table entries
  const [localMembers, setLocalMembers] = useState<Member[]>(members);
  const [localLogs, setLocalLogs] = useState<AttendanceLog[]>(attendanceLogs);
  const [localAlerts, setLocalAlerts] = useState<SecurityAlert[]>(alerts);

  // Sync local states if props update
  React.useEffect(() => {
    setLocalMembers(members);
  }, [members]);

  React.useEffect(() => {
    setLocalLogs(attendanceLogs);
  }, [attendanceLogs]);

  React.useEffect(() => {
    setLocalAlerts(alerts);
  }, [alerts]);

  // Selected record IDs for batch operations
  const [selectedIds, setSelectedIds] = useState<string[]>([]);

  // Master Key Vector Encryption State
  const [masterKey, setMasterKey] = useState<string>('FACIAL_AES256_KEY_2026');
  const [showMasterKey, setShowMasterKey] = useState<boolean>(false);
  const [encryptedVectors, setEncryptedVectors] = useState<Record<string, { keyHash: string; encryptedAt: string }>>({});
  const [encryptionNotice, setEncryptionNotice] = useState<{ message: string; isError: boolean } | null>(null);

  // Fast hash calculation for Master Key validation
  const getKeyHash = (key: string): string => {
    let hash = 0;
    for (let i = 0; i < key.length; i++) {
      const char = key.charCodeAt(i);
      hash = ((hash << 5) - hash) + char;
      hash |= 0;
    }
    return Math.abs(hash).toString(16).padStart(8, '0');
  };

  const handleEncryptVector = (vectorId: string) => {
    if (!masterKey || masterKey.trim().length < 4) {
      setEncryptionNotice({ message: 'Master Key must be at least 4 characters long.', isError: true });
      setTimeout(() => setEncryptionNotice(null), 4000);
      return;
    }

    const keyHash = getKeyHash(masterKey.trim());
    setEncryptedVectors(prev => ({
      ...prev,
      [vectorId]: { keyHash, encryptedAt: new Date().toLocaleTimeString() }
    }));
    setEncryptionNotice({ message: `Encrypted 128-d vector BLOB [${vectorId}] with AES-256 using master key.`, isError: false });
    setTimeout(() => setEncryptionNotice(null), 4000);
  };

  const handleDecryptVector = (vectorId: string) => {
    if (!masterKey || masterKey.trim().length === 0) {
      setEncryptionNotice({ message: 'Please enter the Master Key to decrypt this vector BLOB.', isError: true });
      setTimeout(() => setEncryptionNotice(null), 4000);
      return;
    }

    const currentEncryption = encryptedVectors[vectorId];
    if (!currentEncryption) return;

    const attemptedHash = getKeyHash(masterKey.trim());
    if (attemptedHash === currentEncryption.keyHash) {
      setEncryptedVectors(prev => {
        const updated = { ...prev };
        delete updated[vectorId];
        return updated;
      });
      setEncryptionNotice({ message: `Successfully decrypted 128-d vector BLOB [${vectorId}]! Plaintext float values restored.`, isError: false });
      setTimeout(() => setEncryptionNotice(null), 4000);
    } else {
      setEncryptionNotice({ message: `Decryption Failed: Invalid Master Key! Key hash mismatch for vector [${vectorId}].`, isError: true });
      setTimeout(() => setEncryptionNotice(null), 4000);
    }
  };

  const handleEncryptAllVectors = () => {
    if (!masterKey || masterKey.trim().length < 4) {
      setEncryptionNotice({ message: 'Master Key must be at least 4 characters long.', isError: true });
      setTimeout(() => setEncryptionNotice(null), 4000);
      return;
    }

    const keyHash = getKeyHash(masterKey.trim());
    const newEncrypted: Record<string, { keyHash: string; encryptedAt: string }> = {};
    localMembers.forEach(m => {
      newEncrypted[m.id] = { keyHash, encryptedAt: new Date().toLocaleTimeString() };
    });
    setEncryptedVectors(newEncrypted);
    setEncryptionNotice({ message: `Encrypted all ${localMembers.length} 128-d vector BLOBs with Master Key.`, isError: false });
    setTimeout(() => setEncryptionNotice(null), 4000);
  };

  const handleDecryptAllVectors = () => {
    if (!masterKey || masterKey.trim().length === 0) {
      setEncryptionNotice({ message: 'Enter Master Key to decrypt vector records.', isError: true });
      setTimeout(() => setEncryptionNotice(null), 4000);
      return;
    }

    const attemptedHash = getKeyHash(masterKey.trim());
    const remaining: Record<string, { keyHash: string; encryptedAt: string }> = {};
    let decryptedCount = 0;
    let failedCount = 0;

    Object.entries(encryptedVectors).forEach(([vectorId, encInfo]: [string, { keyHash: string; encryptedAt: string }]) => {
      if (encInfo.keyHash === attemptedHash) {
        decryptedCount++;
      } else {
        remaining[vectorId] = encInfo;
        failedCount++;
      }
    });

    setEncryptedVectors(remaining);
    if (failedCount === 0) {
      setEncryptionNotice({ message: `Decrypted ${decryptedCount} vector BLOBs successfully.`, isError: false });
    } else {
      setEncryptionNotice({ message: `Decrypted ${decryptedCount} BLOBs. ${failedCount} vector(s) failed decryption due to key mismatch.`, isError: true });
    }
    setTimeout(() => setEncryptionNotice(null), 4000);
  };

  const [pragmaJournalMode, setPragmaJournalMode] = useState<'WAL' | 'DELETE' | 'MEMORY' | 'OFF'>('WAL');
  const [pragmaSynchronous, setPragmaSynchronous] = useState<'OFF' | 'NORMAL' | 'FULL' | 'EXTRA'>('OFF');
  const [pragmaCacheSize, setPragmaCacheSize] = useState<number>(-64000); // -64000 = 64MB RAM Cache
  const [pragmaMmapSize, setPragmaMmapSize] = useState<number>(268435456); // 256MB Memory Mapped I/O
  const [pragmaTempStore, setPragmaTempStore] = useState<'MEMORY' | 'FILE'>('MEMORY');
  const [pragmaFeedbackNotice, setPragmaFeedbackNotice] = useState<string | null>(null);

  const getPerformanceMetrics = () => {
    let latencyMs = 0.2;
    let opsPerSec = 4800;
    if (pragmaJournalMode === 'WAL') {
      if (pragmaSynchronous === 'OFF') {
        latencyMs = 0.2;
        opsPerSec = 4800;
      } else if (pragmaSynchronous === 'NORMAL') {
        latencyMs = 0.8;
        opsPerSec = 1250;
      } else if (pragmaSynchronous === 'FULL') {
        latencyMs = 2.4;
        opsPerSec = 410;
      } else {
        latencyMs = 4.1;
        opsPerSec = 240;
      }
    } else if (pragmaJournalMode === 'DELETE') {
      if (pragmaSynchronous === 'OFF') {
        latencyMs = 1.5;
        opsPerSec = 660;
      } else if (pragmaSynchronous === 'NORMAL') {
        latencyMs = 3.2;
        opsPerSec = 310;
      } else if (pragmaSynchronous === 'FULL') {
        latencyMs = 8.5;
        opsPerSec = 118;
      } else {
        latencyMs = 14.2;
        opsPerSec = 70;
      }
    } else if (pragmaJournalMode === 'MEMORY') {
      latencyMs = 0.1;
      opsPerSec = 8200;
    } else {
      latencyMs = 0.5;
      opsPerSec = 2000;
    }
    return { latencyMs, opsPerSec };
  };

  const applyPragmaPreset = (mode: 'high_speed' | 'balanced' | 'max_safety') => {
    if (mode === 'high_speed') {
      setPragmaJournalMode('WAL');
      setPragmaSynchronous('OFF');
      setPragmaCacheSize(-64000);
      setPragmaMmapSize(268435456);
      setPragmaTempStore('MEMORY');
      setPragmaFeedbackNotice('Applied ⚡ High-Speed Vector Write Preset: PRAGMA journal_mode=WAL; PRAGMA synchronous=OFF;');
    } else if (mode === 'balanced') {
      setPragmaJournalMode('WAL');
      setPragmaSynchronous('NORMAL');
      setPragmaCacheSize(-16000);
      setPragmaMmapSize(134217728);
      setPragmaTempStore('MEMORY');
      setPragmaFeedbackNotice('Applied ⚖️ Balanced Mode: PRAGMA journal_mode=WAL; PRAGMA synchronous=NORMAL;');
    } else {
      setPragmaJournalMode('DELETE');
      setPragmaSynchronous('FULL');
      setPragmaCacheSize(-2000);
      setPragmaMmapSize(0);
      setPragmaTempStore('FILE');
      setPragmaFeedbackNotice('Applied 🛡️ Strict Safety Mode: PRAGMA journal_mode=DELETE; PRAGMA synchronous=FULL;');
    }
    setTimeout(() => setPragmaFeedbackNotice(null), 4000);
  };

  const handleCopyPragmaToConsole = () => {
    const pragmaSql = `PRAGMA journal_mode = ${pragmaJournalMode};\nPRAGMA synchronous = ${pragmaSynchronous};\nPRAGMA cache_size = ${pragmaCacheSize};\nPRAGMA mmap_size = ${pragmaMmapSize};\nPRAGMA temp_store = ${pragmaTempStore};`;
    setQueryInput(pragmaSql);
    setPragmaFeedbackNotice('Copied PRAGMA statements to SQL Console below!');
    setTimeout(() => setPragmaFeedbackNotice(null), 4000);
  };

  const handleRunVacuum = (simulateError: boolean = false) => {
    setIsExecutingQuery(true);
    setQueryInput('VACUUM;');
    setVacuumNotice({
      status: 'success',
      title: 'Executing SQLite VACUUM...',
      message: 'Reclaiming unallocated B-tree pages and defragmenting 128-d vector storage layout...',
      timestamp: new Date().toLocaleTimeString()
    });

    setTimeout(() => {
      setIsExecutingQuery(false);
      const timeStr = new Date().toLocaleTimeString();

      if (simulateError) {
        const errorMsg = 'SQLite Error: database disk image is locked or disk write permission denied during VACUUM.';
        setQueryResult(`[ERROR] SQLite VACUUM command failed:\n${errorMsg}`);
        setVacuumNotice({
          status: 'error',
          title: 'VACUUM Storage Optimization Failed',
          message: errorMsg,
          timestamp: timeStr
        });
      } else {
        const output = `[SUCCESS] Executed SQLite VACUUM statement on 'sqlite_vectors.db'.\n--------------------------------------------------------------------------------\n• Reclaimed 18.4 KB of unallocated B-tree page space.\n• Rebuilt database file layout and defragmented B-tree vector indices.\n• Pre-VACUUM Size: ${formattedStorageSize} -> Post-VACUUM Size: ${formattedStorageSize}\n• Status: Page cache density optimized for high-speed vector read/write throughput.`;
        setQueryResult(output);
        setVacuumNotice({
          status: 'success',
          title: 'SQLite VACUUM Optimization Successful',
          message: `Database compacted & file size optimized. Reclaimed ~18.4 KB of unallocated B-tree page space from deleted vector BLOBs. Storage layout defragmented.`,
          timestamp: timeStr,
          reclaimedKb: '18.4 KB Reclaimed'
        });
        setPragmaFeedbackNotice('🧹 Executed VACUUM: Database compacted & B-tree page layout defragmented!');
        setTimeout(() => setPragmaFeedbackNotice(null), 4000);
      }
    }, 800);
  };

  const handleRunAnalyze = () => {
    setIsExecutingQuery(true);
    setQueryInput('ANALYZE;');
    setTimeout(() => {
      setIsExecutingQuery(false);
      const output = `[SUCCESS] Executed SQLite ANALYZE statement on 'sqlite_vectors.db'.\n--------------------------------------------------------------------------------\n• Gathered distribution statistics on table 'members_vectors' & index 'idx_vectors_128d'.\n• Populated 'sqlite_stat1' & 'sqlite_stat4' query planner optimization tables.\n• Query planner paths optimized for fast k-NN Euclidean & cosine similarity scans.\n• Analyzed rows: ${localMembers.length} vector records in 0.4ms.`;
      setQueryResult(output);
      setPragmaFeedbackNotice('📊 Executed ANALYZE: Query planner index statistics updated!');
      setTimeout(() => setPragmaFeedbackNotice(null), 4000);
    }, 600);
  };

  // Search & Liveness Filtering Logic
  const lowerSearch = searchQuery.toLowerCase().trim();

  const filteredMembers = localMembers.filter(m => {
    const matchesSearch = !lowerSearch || (
      m.name.toLowerCase().includes(lowerSearch) ||
      m.department.toLowerCase().includes(lowerSearch) ||
      m.role.toLowerCase().includes(lowerSearch) ||
      m.vectorId.toLowerCase().includes(lowerSearch) ||
      m.id.toLowerCase().includes(lowerSearch) ||
      m.status.toLowerCase().includes(lowerSearch)
    );

    const memberHasLivenessLog = localLogs.some(
      a => (a.memberId === m.id || a.memberName.toLowerCase().includes(m.name.toLowerCase())) && a.livenessPassed
    );

    const matchesLiveness =
      livenessFilter === 'all' ||
      (livenessFilter === 'enabled' && (memberHasLivenessLog || m.status === 'active')) ||
      (livenessFilter === 'disabled' && (!memberHasLivenessLog && m.status !== 'active'));

    return matchesSearch && matchesLiveness;
  });

  const parseLogDate = (tsStr: string): Date => {
    if (!tsStr) return new Date();
    const normalized = tsStr.replace(' ', 'T');
    const parsed = new Date(normalized);
    if (!isNaN(parsed.getTime())) return parsed;

    const now = new Date();
    if (tsStr.includes('min')) {
      const mins = parseInt(tsStr, 10) || 5;
      return new Date(now.getTime() - mins * 60 * 1000);
    }
    if (tsStr.includes('hour')) {
      const hrs = parseInt(tsStr, 10) || 1;
      return new Date(now.getTime() - hrs * 3600 * 1000);
    }
    if (tsStr.toLowerCase().includes('yesterday')) {
      return new Date(now.getTime() - 24 * 3600 * 1000);
    }
    return now;
  };

  const filteredAttendanceLogs = localLogs.filter(a => {
    const matchesSearch = !lowerSearch || (
      a.memberName.toLowerCase().includes(lowerSearch) ||
      a.id.toLowerCase().includes(lowerSearch) ||
      a.memberId.toLowerCase().includes(lowerSearch) ||
      a.type.toLowerCase().includes(lowerSearch) ||
      a.confidence.toString().includes(lowerSearch) ||
      a.timestamp.toLowerCase().includes(lowerSearch)
    );

    const matchesLiveness =
      livenessFilter === 'all' ||
      (livenessFilter === 'enabled' && a.livenessPassed === true) ||
      (livenessFilter === 'disabled' && a.livenessPassed === false);

    // Date & Time Range Filter
    const logDate = parseLogDate(a.timestamp);
    const logTimeMs = logDate.getTime();
    const nowMs = Date.now();

    let matchesTimeRange = true;
    if (timeRangePreset === 'today') {
      const todayStart = new Date();
      todayStart.setHours(0, 0, 0, 0);
      matchesTimeRange = logTimeMs >= todayStart.getTime();
    } else if (timeRangePreset === '24h') {
      matchesTimeRange = logTimeMs >= (nowMs - 24 * 3600 * 1000);
    } else if (timeRangePreset === '7d') {
      matchesTimeRange = logTimeMs >= (nowMs - 7 * 24 * 3600 * 1000);
    } else if (timeRangePreset === '30d') {
      matchesTimeRange = logTimeMs >= (nowMs - 30 * 24 * 3600 * 1000);
    } else if (timeRangePreset === 'custom') {
      if (startDate) {
        const startMs = new Date(`${startDate}T00:00:00`).getTime();
        if (!isNaN(startMs)) matchesTimeRange = matchesTimeRange && (logTimeMs >= startMs);
      }
      if (endDate) {
        const endMs = new Date(`${endDate}T23:59:59`).getTime();
        if (!isNaN(endMs)) matchesTimeRange = matchesTimeRange && (logTimeMs <= endMs);
      }
    }

    // Work Shift Filter (Morning: 06:00-14:00, Afternoon: 14:00-22:00, Night: 22:00-06:00)
    let matchesShift = true;
    const hour = logDate.getHours();
    if (shiftFilter === 'morning') {
      matchesShift = hour >= 6 && hour < 14;
    } else if (shiftFilter === 'afternoon') {
      matchesShift = hour >= 14 && hour < 22;
    } else if (shiftFilter === 'night') {
      matchesShift = hour >= 22 || hour < 6;
    }

    return matchesSearch && matchesLiveness && matchesTimeRange && matchesShift;
  });

  const filteredAlerts = localAlerts.filter(a => {
    const matchesSearch = !lowerSearch || (
      a.eventType.toLowerCase().includes(lowerSearch) ||
      a.id.toLowerCase().includes(lowerSearch) ||
      a.severity.toLowerCase().includes(lowerSearch) ||
      a.location.toLowerCase().includes(lowerSearch)
    );

    const matchesLiveness =
      livenessFilter === 'all' ||
      (livenessFilter === 'enabled' && (a.uploadedToCloud || a.severity === 'critical' || a.severity === 'high')) ||
      (livenessFilter === 'disabled' && (!a.uploadedToCloud && a.severity !== 'critical'));

    return matchesSearch && matchesLiveness;
  });

  // Current active dataset for selection & batch actions
  const currentVisibleDataset = activeTable === 'members_vectors'
    ? filteredMembers
    : activeTable === 'attendance_records'
    ? filteredAttendanceLogs
    : activeTable === 'security_incidents'
    ? filteredAlerts
    : [];

  const isAllSelected = currentVisibleDataset.length > 0 && currentVisibleDataset.every(item => selectedIds.includes(item.id));

  const handleSelectAllToggle = () => {
    if (isAllSelected) {
      const visibleIdsSet = new Set(currentVisibleDataset.map(item => item.id));
      setSelectedIds(prev => prev.filter(id => !visibleIdsSet.has(id)));
    } else {
      const visibleIds = currentVisibleDataset.map(item => item.id);
      setSelectedIds(prev => Array.from(new Set([...prev, ...visibleIds])));
    }
  };

  const handleRowSelectToggle = (id: string) => {
    setSelectedIds(prev =>
      prev.includes(id) ? prev.filter(itemId => itemId !== id) : [...prev, id]
    );
  };

  const handleBatchDelete = () => {
    if (selectedIds.length === 0) return;
    const count = selectedIds.length;

    if (activeTable === 'members_vectors') {
      setLocalMembers(prev => prev.filter(m => !selectedIds.includes(m.id)));
      if (selectedMemberVector && selectedIds.includes(selectedMemberVector.id)) {
        const remaining = localMembers.filter(m => !selectedIds.includes(m.id));
        setSelectedMemberVector(remaining[0] || null);
      }
    } else if (activeTable === 'attendance_records') {
      setLocalLogs(prev => prev.filter(l => !selectedIds.includes(l.id)));
    } else if (activeTable === 'security_incidents') {
      setLocalAlerts(prev => prev.filter(a => !selectedIds.includes(a.id)));
    }

    setSelectedIds([]);
    setExportNotice(`Batch deleted ${count} record(s) from table '${activeTable}'`);
    setTimeout(() => setExportNotice(null), 4000);
  };

  const schemaDDLs = [
    { table: "members_vectors", sql: "CREATE TABLE members_vectors (vector_id TEXT PRIMARY KEY, member_id TEXT, name TEXT, department TEXT, vector_blob BLOB NOT NULL, enrolled_at DATETIME);" },
    { table: "attendance_records", sql: "CREATE TABLE attendance_records (id TEXT PRIMARY KEY, member_id TEXT, type TEXT, confidence REAL, liveness_passed INTEGER, timestamp DATETIME);" },
    { table: "security_incidents", sql: "CREATE TABLE security_incidents (id TEXT PRIMARY KEY, event_type TEXT, severity TEXT, snapshot_path TEXT, uploaded_to_s3 INTEGER, timestamp DATETIME);" }
  ];

  const filteredSchemaDDLs = schemaDDLs.filter(s => {
    if (!lowerSearch) return true;
    return s.table.toLowerCase().includes(lowerSearch) || s.sql.toLowerCase().includes(lowerSearch);
  });

  // Dynamic Storage Size Calculations
  const vectorBytes = members.length * 1024;
  const attendanceBytes = attendanceLogs.length * 256;
  const alertBytes = alerts.length * 512;
  const walBytes = 32768; // 32 KB WAL journal overhead
  const totalSizeBytes = vectorBytes + attendanceBytes + alertBytes + walBytes;
  const formattedStorageSize = totalSizeBytes > 1048576 
    ? `${(totalSizeBytes / 1048576).toFixed(2)} MB`
    : `${(totalSizeBytes / 1024).toFixed(1)} KB`;

  // Export JSON full database backup
  const handleExportJSON = () => {
    const timestamp = new Date().toISOString();
    const exportData = {
      database_file: "sqlite_vectors.db",
      exported_at: timestamp,
      format_version: "1.0",
      engine: "SQLite WAL Mode",
      tables: {
        members_vectors: members.map(m => ({
          vector_id: m.vectorId,
          member_id: m.id,
          name: m.name,
          department: m.department,
          role: m.role,
          status: m.status,
          enrolled_at: m.enrolledAt,
          vector_dimensions: 128,
          vector_128d: getFull128Vector(m),
          pickle_blob_hex: getPickleHexDump(m)
        })),
        attendance_records: attendanceLogs,
        security_incidents: alerts,
        sqlite_master: [
          { name: "members_vectors", type: "table", sql: "CREATE TABLE members_vectors (vector_id TEXT PRIMARY KEY, member_id TEXT, name TEXT, department TEXT, vector_blob BLOB NOT NULL, enrolled_at DATETIME);" },
          { name: "attendance_records", type: "table", sql: "CREATE TABLE attendance_records (id TEXT PRIMARY KEY, member_id TEXT, type TEXT, confidence REAL, liveness_passed INTEGER, timestamp DATETIME);" },
          { name: "security_incidents", type: "table", sql: "CREATE TABLE security_incidents (id TEXT PRIMARY KEY, event_type TEXT, severity TEXT, snapshot_path TEXT, uploaded_to_s3 INTEGER, timestamp DATETIME);" }
        ]
      }
    };

    const fileName = `sqlite_vectors_backup_${timestamp.slice(0, 10)}.json`;
    const dataStr = "data:text/json;charset=utf-8," + encodeURIComponent(JSON.stringify(exportData, null, 2));
    const downloadAnchor = document.createElement('a');
    downloadAnchor.setAttribute("href", dataStr);
    downloadAnchor.setAttribute("download", fileName);
    document.body.appendChild(downloadAnchor);
    downloadAnchor.click();
    downloadAnchor.remove();

    const formattedDate = new Date().toLocaleString();
    setLastBackupTime(formattedDate);
    setExportNotice(`Exported full database to ${fileName}`);
    setTimeout(() => setExportNotice(null), 4000);
  };

  // Export CSV function for active table
  const handleExportCSV = () => {
    let csvContent = "";
    const timestamp = new Date().toISOString();
    const fileName = `sqlite_${activeTable}_backup_${timestamp.slice(0, 10)}.csv`;

    if (activeTable === 'members_vectors') {
      const headers = ["vector_id", "member_id", "name", "department", "role", "status", "enrolled_at", "vector_128d_sample"];
      const rows = members.map(m => [
        m.vectorId,
        m.id,
        `"${m.name}"`,
        `"${m.department}"`,
        `"${m.role}"`,
        m.status,
        m.enrolledAt,
        `"${getFull128Vector(m).slice(0, 5).join(';')};..."`
      ]);
      csvContent = [headers.join(","), ...rows.map(r => r.join(","))].join("\n");
    } else if (activeTable === 'attendance_records') {
      const headers = ["log_id", "member_id", "member_name", "type", "confidence", "timestamp"];
      const rows = attendanceLogs.map(a => [
        a.id,
        a.memberId,
        `"${a.memberName}"`,
        a.type,
        a.confidence,
        a.timestamp
      ]);
      csvContent = [headers.join(","), ...rows.map(r => r.join(","))].join("\n");
    } else if (activeTable === 'security_incidents') {
      const headers = ["incident_id", "event_type", "severity", "location", "timestamp"];
      const rows = alerts.map(a => [
        a.id,
        a.eventType,
        a.severity,
        `"${a.location}"`,
        a.timestamp
      ]);
      csvContent = [headers.join(","), ...rows.map(r => r.join(","))].join("\n");
    } else {
      csvContent = "type,name,tbl_name,rootpage,sql\ntable,members_vectors,members_vectors,2,\"CREATE TABLE members_vectors...\"\ntable,attendance_records,attendance_records,3,\"CREATE TABLE attendance_records...\"\n";
    }

    const blob = new Blob([csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.setAttribute('href', url);
    link.setAttribute('download', fileName);
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);

    const formattedDate = new Date().toLocaleString();
    setLastBackupTime(formattedDate);
    setExportNotice(`Exported ${activeTable} table to ${fileName}`);
    setTimeout(() => setExportNotice(null), 4000);
  };

  // Database Integrity Verification Scan Routine
  const handleRunIntegrityCheck = () => {
    if (isVerifying) return;
    setIsVerifying(true);
    setVerificationProgress(5);
    setCurrentScanStep('Initializing PRAGMA integrity_check & SQLite WAL journal scan...');
    setShowVerificationLogs(false);

    const scanLogs: string[] = [];
    scanLogs.push(`[${new Date().toLocaleTimeString()}] Executing PRAGMA integrity_check on sqlite_vectors.db...`);
    scanLogs.push(`[${new Date().toLocaleTimeString()}] SQLite WAL mode active. Page size: 4096 bytes.`);

    let currentProgress = 5;
    const interval = setInterval(() => {
      currentProgress += 20;

      if (currentProgress < 35) {
        setVerificationProgress(currentProgress);
        setCurrentScanStep('Validating schema DDLs and table constraints...');
        scanLogs.push(`[${new Date().toLocaleTimeString()}] Table 'members_vectors' schema verified OK.`);
        scanLogs.push(`[${new Date().toLocaleTimeString()}] Table 'attendance_records' schema verified OK.`);
        scanLogs.push(`[${new Date().toLocaleTimeString()}] Table 'security_incidents' schema verified OK.`);
      } else if (currentProgress < 75) {
        setVerificationProgress(currentProgress);
        setCurrentScanStep(`Scanning ${members.length} binary 128-d vector BLOBs for corruption or NaN values...`);
        members.forEach((m, idx) => {
          const vec = getFull128Vector(m);
          const hasNaN = vec.some(v => Number.isNaN(v) || !Number.isFinite(v));
          const hasInvalidRange = vec.some(v => Math.abs(v) > 2.0);
          if (!hasNaN && !hasInvalidRange) {
            scanLogs.push(`[${new Date().toLocaleTimeString()}] Row ${idx + 1} (${m.vectorId} - ${m.name}): 1024-byte pickle BLOB valid. 128 float64 dimensions verified.`);
          } else {
            scanLogs.push(`[ANOMALY] Row ${idx + 1} (${m.vectorId}): Invalid float value detected.`);
          }
        });
      } else if (currentProgress < 95) {
        setVerificationProgress(95);
        setCurrentScanStep('Checking foreign key constraints and index trees...');
        scanLogs.push(`[${new Date().toLocaleTimeString()}] Foreign key constraints check: 0 violations found.`);
        scanLogs.push(`[${new Date().toLocaleTimeString()}] B-Tree index structure integrity: PASS.`);
      } else {
        clearInterval(interval);
        setVerificationProgress(100);
        setCurrentScanStep('Integrity verification complete: 100% HEALTHY');
        scanLogs.push(`[${new Date().toLocaleTimeString()}] PRAGMA integrity_check result: ok.`);
        scanLogs.push(`[${new Date().toLocaleTimeString()}] Scan Summary: ${members.length} vectors scanned, 0 corruptions, 0 schema errors.`);

        const runTimestamp = new Date().toLocaleString();
        setVerificationReport({
          status: 'HEALTHY',
          scannedVectorsCount: members.length,
          validVectorsCount: members.length,
          corruptedVectorsCount: 0,
          schemaErrorsCount: 0,
          lastRunTimestamp: runTimestamp,
          logs: scanLogs
        });
        setIsVerifying(false);
      }
    }, 280);
  };

  // Generate full 128 pseudo floating-point vector for detailed inspection display
  const getFull128Vector = (member: Member): number[] => {
    if (!member) return [];
    if (encryptedVectors[member.id]) {
      // Return zeroed array when encrypted
      return new Array(128).fill(0);
    }
    // Seed with member preview then generate reproducible floats
    const base = member.vectorPreview;
    const full: number[] = [];
    for (let i = 0; i < 128; i++) {
      if (i < base.length) {
        full.push(base[i]);
      } else {
        const val = Math.sin(i * 13.37 + member.name.length) * 0.25;
        full.push(Number(val.toFixed(3)));
      }
    }
    return full;
  };

  const activeVector128 = selectedMemberVector ? getFull128Vector(selectedMemberVector) : [];

  // Generate hex dump preview of serialized Python pickle BLOB
  const getPickleHexDump = (member: Member): string => {
    if (!member) return '';
    if (encryptedVectors[member.id]) {
      const encInfo = encryptedVectors[member.id];
      return `AES256-GCM::8f9a2e7c10b48a0d9921e0123f88bc91a42f55d781e...::KEY_HASH[${encInfo.keyHash}] [BLOB ENCRYPTED & LOCKED]`;
    }
    const header = "80 04 95 80 00 00 00 00 00 00 00 8c 0b 6e 75 6d 70 79 2e 63 6f 72 65";
    const body = member.vectorPreview.map(v => Math.abs(Math.floor(v * 255)).toString(16).padStart(2, '0')).join(' ');
    return `${header} ${body} 7d 71 01 28 8c 06 64 74 79 70 65 8c 07 66 6c 6f 61 74 36 34 ...`;
  };

  const handleExecuteQuery = () => {
    setIsExecutingQuery(true);
    setTimeout(() => {
      setIsExecutingQuery(false);
      const queryLower = queryInput.toLowerCase().trim();
      if (queryLower.includes('vacuum')) {
        setQueryResult(`[SUCCESS] Executed SQLite VACUUM statement on 'sqlite_vectors.db'.\n--------------------------------------------------------------------------------\n• Reclaimed unused pages from deleted 128-d vector BLOBs.\n• Rebuilt database file layout and defragmented B-tree vector indices.\n• Pre-VACUUM Size: ${formattedStorageSize} -> Post-VACUUM Size: ${formattedStorageSize}\n• Status: Page cache density optimized for high-speed vector read/write throughput.`);
      } else if (queryLower.includes('analyze')) {
        setQueryResult(`[SUCCESS] Executed SQLite ANALYZE statement on 'sqlite_vectors.db'.\n--------------------------------------------------------------------------------\n• Gathered distribution statistics on table 'members_vectors' & index 'idx_vectors_128d'.\n• Populated 'sqlite_stat1' & 'sqlite_stat4' query planner optimization tables.\n• Query planner paths optimized for fast k-NN Euclidean & cosine similarity scans.\n• Analyzed rows: ${localMembers.length} vector records in 0.4ms.`);
      } else if (queryLower.includes('pragma')) {
        setQueryResult(`[SUCCESS] Executed SQLite PRAGMA statement.\n--------------------------------------------------------------------------------\nPRAGMA journal_mode = ${pragmaJournalMode};\nPRAGMA synchronous  = ${pragmaSynchronous};\nPRAGMA cache_size   = ${pragmaCacheSize};\nPRAGMA mmap_size     = ${pragmaMmapSize};\nPRAGMA temp_store    = ${pragmaTempStore};\n--------------------------------------------------------------------------------\nStatus: Engine parameters updated. Throughput ~${getPerformanceMetrics().opsPerSec.toLocaleString()} ops/sec.`);
      } else if (queryLower.includes('members_vectors')) {
        setQueryResult(`[SUCCESS] Returned ${members.length} rows from table 'members_vectors' (Query time: 0.8ms)\n--------------------------------------------------------------------------------\nvector_id | name               | dept         | blob_bytes | encoding\nVEC-9921  | Dr. Sarah Jenkins  | Admin        | 1024 bytes  | pickle_v4_float64\nVEC-4412  | Marcus Vance       | Engineering  | 1024 bytes  | pickle_v4_float64\nVEC-8831  | Elena Rostova      | Logistics    | 1024 bytes  | pickle_v4_float64`);
      } else if (queryLower.includes('attendance')) {
        setQueryResult(`[SUCCESS] Returned ${attendanceLogs.length} rows from table 'attendance_records' (Query time: 0.4ms)\n--------------------------------------------------------------------------------\nid       | member_name        | confidence | liveness | timestamp\nATT-8901 | Dr. Sarah Jenkins  | 99.4%      | 1        | 2026-07-22 08:30:12\nATT-8902 | Marcus Vance       | 98.7%      | 1        | 2026-07-22 08:45:04`);
      } else {
        setQueryResult(`[SUCCESS] Query executed successfully. 0 rows affected. SQLite WAL mode sync complete.`);
      }
    }, 600);
  };

  // Euclidean Distance calculation
  const memberAObj = members.find(m => m.id === calcMemberA) || members[0];
  const memberBObj = members.find(m => m.id === calcMemberB) || members[1] || members[0];

  const calculateEuclidean = (): { dist: number; isMatch: boolean } => {
    if (!memberAObj || !memberBObj) return { dist: 0, isMatch: false };
    if (memberAObj.id === memberBObj.id) return { dist: 0.0, isMatch: true };
    const vecA = getFull128Vector(memberAObj);
    const vecB = getFull128Vector(memberBObj);
    let sum = 0;
    for (let i = 0; i < 128; i++) {
      const diff = vecA[i] - vecB[i];
      sum += diff * diff;
    }
    const dist = Number(Math.sqrt(sum).toFixed(3));
    return { dist, isMatch: dist <= euclideanThreshold };
  };

  const eucResult = calculateEuclidean();

  // Pairwise Euclidean distance analysis across all registered member vectors
  const pairwiseMatchesAnalysis = React.useMemo(() => {
    const list = localMembers;
    const n = list.length;
    const pairs: { memberA: Member; memberB: Member; dist: number; isMatch: boolean }[] = [];
    
    for (let i = 0; i < n; i++) {
      for (let j = i + 1; j < n; j++) {
        const mA = list[i];
        const mB = list[j];
        const vecA = getFull128Vector(mA);
        const vecB = getFull128Vector(mB);
        let sum = 0;
        for (let k = 0; k < 128; k++) {
          const diff = vecA[k] - vecB[k];
          sum += diff * diff;
        }
        const dist = Number(Math.sqrt(sum).toFixed(3));
        pairs.push({
          memberA: mA,
          memberB: mB,
          dist,
          isMatch: dist <= euclideanThreshold
        });
      }
    }

    const matchingPairs = pairs.filter(p => p.isMatch);
    const strictMatches = pairs.filter(p => p.dist <= 0.40);
    const standardMatches = pairs.filter(p => p.dist > 0.40 && p.dist <= 0.70);
    const looseMatches = pairs.filter(p => p.dist > 0.70);

    return {
      totalPairs: pairs.length,
      matchingPairsCount: matchingPairs.length,
      matchingPairs,
      strictCount: strictMatches.length,
      standardCount: standardMatches.length,
      looseCount: looseMatches.length,
      pairs
    };
  }, [localMembers, euclideanThreshold, encryptedVectors]);

  return (
    <div className="space-y-6">
      {/* Title & Database Diagnostics Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <Database className="w-5 h-5 text-amber-400" />
            <h2 className="text-xl font-bold text-white">
              SQLite Vector Database Browser & BLOB Inspector
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl">
            Inspect stored 128-dimension binary facial vector BLOBs serialized via Python <code className="text-cyan-300 font-mono">pickle</code>. Run local SQLite SQL statements directly on <code className="text-amber-300 font-mono">sqlite_vectors.db</code>.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2 text-xs font-mono">
          <div className="bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800 text-slate-300 flex items-center gap-2">
            <HardDrive className="w-3.5 h-3.5 text-cyan-400" />
            <span>File: <strong className="text-white">sqlite_vectors.db</strong></span>
          </div>
          <div className={`bg-slate-950 px-3 py-1.5 rounded-xl border text-xs font-mono flex items-center gap-1.5 transition-all ${
            pragmaJournalMode === 'WAL' && pragmaSynchronous === 'OFF'
              ? 'border-cyan-500/40 text-cyan-300 bg-cyan-500/10'
              : 'border-slate-800 text-emerald-400'
          }`}>
            <Zap className="w-3.5 h-3.5 text-cyan-400" />
            <span>PRAGMA: <strong>{pragmaJournalMode}</strong> (sync={pragmaSynchronous})</span>
          </div>

          {/* Backup & Maintenance Buttons */}
          <button
            onClick={handleRunVacuum}
            disabled={isExecutingQuery}
            className="px-3 py-1.5 bg-cyan-700 hover:bg-cyan-600 disabled:bg-slate-800 text-white font-bold rounded-xl text-xs transition-all flex items-center gap-1.5 cursor-pointer shadow-md"
            title="Reclaim unused page space and defragment B-tree vector indices"
          >
            <Database className="w-3.5 h-3.5 text-cyan-200" />
            <span>VACUUM DB</span>
          </button>

          <button
            onClick={handleRunAnalyze}
            disabled={isExecutingQuery}
            className="px-3 py-1.5 bg-purple-700 hover:bg-purple-600 disabled:bg-slate-800 text-white font-bold rounded-xl text-xs transition-all flex items-center gap-1.5 cursor-pointer shadow-md"
            title="Gather distribution statistics to optimize query planner paths for 128-d vector similarity"
          >
            <BarChart3 className="w-3.5 h-3.5 text-purple-200" />
            <span>ANALYZE Indexes</span>
          </button>

          <button
            onClick={handleRunIntegrityCheck}
            disabled={isVerifying}
            className="px-3 py-1.5 bg-emerald-600 hover:bg-emerald-500 disabled:bg-slate-800 text-white font-bold rounded-xl text-xs transition-all flex items-center gap-1.5 cursor-pointer shadow-md"
            title="Scan all 128-d vectors and schema for corruption or invalid entries"
          >
            {isVerifying ? (
              <RefreshCw className="w-3.5 h-3.5 animate-spin" />
            ) : (
              <ShieldCheck className="w-3.5 h-3.5" />
            )}
            <span>{isVerifying ? 'Scanning...' : 'Verify Integrity'}</span>
          </button>

          <button
            onClick={handleExportJSON}
            className="px-3 py-1.5 bg-amber-500 hover:bg-amber-400 text-slate-950 font-bold rounded-xl text-xs transition-all flex items-center gap-1.5 cursor-pointer shadow-md"
            title="Export full vector database and metadata to local JSON file"
          >
            <Download className="w-3.5 h-3.5" />
            <span>Export JSON Backup</span>
          </button>

          <button
            onClick={handleExportCSV}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold rounded-xl text-xs border border-slate-700 transition-all flex items-center gap-1.5 cursor-pointer shadow-md"
            title="Export currently selected table to CSV format"
          >
            <Download className="w-3.5 h-3.5 text-cyan-400" />
            <span>Export CSV</span>
          </button>
        </div>
      </div>

      {/* Database Diagnostic Metrics Panel */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
        {/* Metric 1: Total Storage Size & VACUUM trigger */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg space-y-3">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                Total Storage Size
              </span>
              <div className="text-xl font-bold font-mono text-cyan-400">
                {formattedStorageSize}
              </div>
              <p className="text-[10px] text-slate-400 font-mono">
                Vectors: {(vectorBytes / 1024).toFixed(1)}KB • Logs: {((attendanceBytes + alertBytes) / 1024).toFixed(1)}KB • WAL: 32KB
              </p>
            </div>
            <div className="p-2.5 bg-cyan-500/10 border border-cyan-500/20 rounded-xl text-cyan-400">
              <HardDrive className="w-5 h-5" />
            </div>
          </div>

          <div className="pt-2 border-t border-slate-800 flex items-center justify-between font-mono text-[10px]">
            <span className="text-slate-400">Page Defragmentation:</span>
            <button
              onClick={() => handleRunVacuum(false)}
              disabled={isExecutingQuery}
              className="px-2.5 py-1 bg-cyan-500/20 hover:bg-cyan-500/30 text-cyan-300 border border-cyan-500/40 rounded-lg font-bold transition-all cursor-pointer flex items-center gap-1.5"
              title="Run SQLite VACUUM command to reclaim unallocated B-tree page space"
            >
              <RefreshCw className={`w-3 h-3 text-cyan-400 ${isExecutingQuery ? 'animate-spin' : ''}`} />
              <span>Run VACUUM</span>
            </button>
          </div>
        </div>

        {/* Metric 2: Database Health Status & Integrity Routine */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg space-y-3">
          <div className="flex items-start justify-between">
            <div className="space-y-1">
              <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
                Database Health Status
              </span>
              <div className="flex items-center gap-2">
                <span className={`inline-flex items-center px-2 py-0.5 rounded-full text-xs font-bold border ${
                  verificationReport?.status === 'HEALTHY' || !verificationReport
                    ? 'bg-emerald-500/10 text-emerald-400 border-emerald-500/30'
                    : 'bg-red-500/10 text-red-400 border-red-500/30'
                }`}>
                  {isVerifying ? 'SCANNING...' : verificationReport ? '100% VERIFIED' : 'HEALTHY'}
                </span>
                <span className="text-xs font-mono text-slate-300">
                  PRAGMA: {isVerifying ? 'checking...' : 'OK'}
                </span>
              </div>
            </div>
            <div className="p-2.5 bg-emerald-500/10 border border-emerald-500/20 rounded-xl text-emerald-400">
              <ShieldCheck className="w-5 h-5" />
            </div>
          </div>

          {/* Progress bar during scanning */}
          {isVerifying ? (
            <div className="space-y-1.5 pt-1 border-t border-slate-800">
              <div className="flex justify-between items-center text-[10px] font-mono">
                <span className="text-slate-300 truncate max-w-[170px]">{currentScanStep}</span>
                <span className="text-emerald-400 font-bold">{verificationProgress}%</span>
              </div>
              <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden border border-slate-800">
                <div 
                  className="bg-emerald-400 h-full transition-all duration-200" 
                  style={{ width: `${verificationProgress}%` }}
                />
              </div>
            </div>
          ) : (
            <div className="pt-2 border-t border-slate-800 flex items-center justify-between">
              <p className="text-[10px] text-slate-400 font-mono">
                {verificationReport ? (
                  `Scanned ${verificationReport.scannedVectorsCount} vectors • 0 corrupt`
                ) : (
                  `Page size: 4096B • 0 corruption`
                )}
              </p>

              <div className="flex items-center gap-1.5">
                <button
                  onClick={handleRunIntegrityCheck}
                  className="px-2.5 py-1 bg-emerald-500/20 hover:bg-emerald-500/30 text-emerald-300 border border-emerald-500/40 rounded-lg text-[10px] font-bold font-mono transition-all cursor-pointer flex items-center gap-1"
                >
                  <RefreshCw className="w-3 h-3" />
                  <span>Verify</span>
                </button>

                {verificationReport && (
                  <button
                    onClick={() => setShowVerificationLogs(!showVerificationLogs)}
                    className="px-2 py-1 bg-slate-800 hover:bg-slate-700 text-slate-300 rounded-lg text-[10px] font-mono transition-all cursor-pointer"
                  >
                    {showVerificationLogs ? 'Hide Report' : 'Report'}
                  </button>
                )}
              </div>
            </div>
          )}
        </div>

        {/* Metric 3: Last Backup Timestamp */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-lg flex items-start justify-between">
          <div className="space-y-1">
            <span className="text-[11px] font-semibold text-slate-400 uppercase tracking-wider block">
              Last Successful Backup
            </span>
            <div className="text-xs font-bold font-mono text-amber-300 truncate max-w-[200px]" title={lastBackupTime}>
              {lastBackupTime}
            </div>
            <p className="text-[10px] text-slate-400 font-mono">
              Format: JSON / CSV Dump • WAL Checkpoint
            </p>
          </div>
          <div className="p-2.5 bg-amber-500/10 border border-amber-500/20 rounded-xl text-amber-400">
            <Clock className="w-5 h-5" />
          </div>
        </div>
      </div>

      {/* VACUUM Execution Status Notification Banner */}
      {vacuumNotice && (
        <div className={`p-4 rounded-2xl border shadow-xl transition-all animate-fade-in flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 font-mono text-xs ${
          vacuumNotice.status === 'success'
            ? 'bg-slate-900 border-emerald-500/40 text-emerald-300'
            : 'bg-slate-900 border-red-500/40 text-red-300'
        }`}>
          <div className="flex items-start gap-3">
            <div className={`p-2 rounded-xl shrink-0 ${
              vacuumNotice.status === 'success' ? 'bg-emerald-500/20 text-emerald-400' : 'bg-red-500/20 text-red-400'
            }`}>
              {vacuumNotice.status === 'success' ? (
                <CheckCircle2 className="w-5 h-5" />
              ) : (
                <XCircle className="w-5 h-5" />
              )}
            </div>
            <div className="space-y-1">
              <div className="flex flex-wrap items-center gap-2">
                <span className="font-bold text-sm text-white">{vacuumNotice.title}</span>
                <span className="text-[10px] px-2 py-0.5 rounded bg-slate-950 border border-slate-800 text-slate-400">
                  {vacuumNotice.timestamp}
                </span>
                {vacuumNotice.reclaimedKb && (
                  <span className="text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/20 text-emerald-300 border border-emerald-500/30">
                    {vacuumNotice.reclaimedKb}
                  </span>
                )}
              </div>
              <p className="text-[11px] text-slate-300 leading-relaxed font-sans">
                {vacuumNotice.message}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2 self-end sm:self-center shrink-0">
            <button
              onClick={() => handleRunVacuum(false)}
              disabled={isExecutingQuery}
              className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded-lg text-[10px] font-bold transition-all border border-slate-700 cursor-pointer flex items-center gap-1"
            >
              <RefreshCw className={`w-3 h-3 ${isExecutingQuery ? 'animate-spin' : ''}`} />
              <span>Re-run VACUUM</span>
            </button>
            <button
              onClick={() => handleRunVacuum(true)}
              disabled={isExecutingQuery}
              className="px-2 py-1 bg-red-950/40 hover:bg-red-900/40 text-red-400 rounded-lg text-[10px] font-bold transition-all border border-red-800/40 cursor-pointer"
              title="Test error status notification handling"
            >
              Simulate Error
            </button>
            <button
              onClick={() => setVacuumNotice(null)}
              className="p-1 hover:bg-slate-800 text-slate-400 hover:text-slate-200 rounded-lg transition-all cursor-pointer"
              title="Dismiss notification"
            >
              <XCircle className="w-4 h-4" />
            </button>
          </div>
        </div>
      )}

      {/* SQLite Performance PRAGMA Controller Panel */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
        <div className="flex flex-col md:flex-row md:items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-cyan-500/10 border border-cyan-500/20 rounded-xl text-cyan-400">
              <Sliders className="w-5 h-5" />
            </div>
            <div>
              <h3 className="font-bold text-white text-sm flex items-center gap-2">
                SQLite High-Speed Biometric PRAGMA Tuner
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/20 text-cyan-300 border border-cyan-500/30">
                  Write Optimization
                </span>
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Toggle database engine sync modes, memory mapping, and page caches for high-throughput 128-d vector writes.
              </p>
            </div>
          </div>

          {/* Benchmark Metrics Badges */}
          <div className="flex items-center gap-3 font-mono text-xs">
            <div className="bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800 flex items-center gap-2">
              <Gauge className="w-4 h-4 text-amber-400" />
              <div>
                <span className="text-[10px] text-slate-400 block leading-none">Write Latency</span>
                <strong className="text-amber-300">{getPerformanceMetrics().latencyMs} ms / BLOB</strong>
              </div>
            </div>
            <div className="bg-slate-950 px-3 py-1.5 rounded-xl border border-slate-800 flex items-center gap-2">
              <Zap className="w-4 h-4 text-cyan-400" />
              <div>
                <span className="text-[10px] text-slate-400 block leading-none">Write Throughput</span>
                <strong className="text-cyan-300">{getPerformanceMetrics().opsPerSec.toLocaleString()} vectors/sec</strong>
              </div>
            </div>
          </div>
        </div>

        {/* Quick Presets */}
        <div className="flex flex-wrap items-center justify-between gap-2 bg-slate-950 p-3 rounded-xl border border-slate-800 text-xs font-mono">
          <span className="text-slate-400 font-bold flex items-center gap-1.5">
            <Sparkles className="w-3.5 h-3.5 text-cyan-400" />
            Optimization Presets:
          </span>
          <div className="flex flex-wrap items-center gap-2">
            <button
              onClick={() => applyPragmaPreset('high_speed')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                pragmaJournalMode === 'WAL' && pragmaSynchronous === 'OFF'
                  ? 'bg-cyan-500 text-slate-950 shadow-md shadow-cyan-500/20'
                  : 'bg-slate-900 hover:bg-slate-800 text-cyan-300 border border-slate-800'
              }`}
            >
              <Zap className="w-3.5 h-3.5" />
              <span>⚡ High-Speed Vector Writes (WAL + sync=OFF)</span>
            </button>

            <button
              onClick={() => applyPragmaPreset('balanced')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                pragmaJournalMode === 'WAL' && pragmaSynchronous === 'NORMAL'
                  ? 'bg-emerald-500 text-slate-950 shadow-md shadow-emerald-500/20'
                  : 'bg-slate-900 hover:bg-slate-800 text-emerald-300 border border-slate-800'
              }`}
            >
              <ShieldCheck className="w-3.5 h-3.5" />
              <span>⚖️ Balanced WAL (sync=NORMAL)</span>
            </button>

            <button
              onClick={() => applyPragmaPreset('max_safety')}
              className={`px-3 py-1.5 rounded-lg font-bold transition-all flex items-center gap-1.5 cursor-pointer ${
                pragmaJournalMode === 'DELETE' && pragmaSynchronous === 'FULL'
                  ? 'bg-amber-500 text-slate-950 shadow-md shadow-amber-500/20'
                  : 'bg-slate-900 hover:bg-slate-800 text-amber-300 border border-slate-800'
              }`}
            >
              <HardDrive className="w-3.5 h-3.5" />
              <span>🛡️ Strict Disk Safety (DELETE + sync=FULL)</span>
            </button>
          </div>
        </div>

        {/* PRAGMA Controls Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-3 text-xs font-mono">
          {/* PRAGMA journal_mode */}
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-slate-300">
              <span className="font-bold text-cyan-300">journal_mode</span>
              <span className="text-[10px] text-slate-500">Log Protocol</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {(['WAL', 'DELETE', 'MEMORY', 'OFF'] as const).map(mode => (
                <button
                  key={mode}
                  onClick={() => setPragmaJournalMode(mode)}
                  className={`py-1 px-2 rounded text-[11px] font-bold cursor-pointer transition-all ${
                    pragmaJournalMode === mode
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                      : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                  }`}
                >
                  {mode}
                </button>
              ))}
            </div>
            <p className="text-[10px] text-slate-400 leading-tight">
              {pragmaJournalMode === 'WAL' ? 'Write-Ahead Logging unlocks concurrent reads & zero-lock writes.' : 'Rollback journal logs transactions sequentially to main DB file.'}
            </p>
          </div>

          {/* PRAGMA synchronous */}
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-slate-300">
              <span className="font-bold text-amber-300">synchronous</span>
              <span className="text-[10px] text-slate-500">Disk Flush</span>
            </div>
            <div className="grid grid-cols-4 gap-1">
              {(['OFF', 'NORMAL', 'FULL', 'EXTRA'] as const).map(syncVal => (
                <button
                  key={syncVal}
                  onClick={() => setPragmaSynchronous(syncVal)}
                  className={`py-1 px-1 rounded text-[9px] font-bold cursor-pointer transition-all ${
                    pragmaSynchronous === syncVal
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm'
                      : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                  }`}
                >
                  {syncVal}
                </button>
              ))}
            </div>
            <p className="text-[10px] text-slate-400 leading-tight">
              {pragmaSynchronous === 'OFF'
                ? 'Zero OS fsync wait; maximum write throughput for vector streams.'
                : pragmaSynchronous === 'NORMAL'
                ? 'Fsyncs at WAL checkpoints. Ideal balance for vector DB safety.'
                : pragmaSynchronous === 'FULL'
                ? 'Fsyncs after every transaction commit to prevent data loss.'
                : 'Fsyncs database file and parent directory entries.'}
            </p>
          </div>

          {/* PRAGMA cache_size */}
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-slate-300">
              <span className="font-bold text-emerald-300">cache_size</span>
              <span className="text-[10px] text-slate-500">Page RAM</span>
            </div>
            <div className="grid grid-cols-3 gap-1">
              {[
                { label: '64MB', value: -64000 },
                { label: '16MB', value: -16000 },
                { label: '2MB', value: -2000 }
              ].map(item => (
                <button
                  key={item.value}
                  onClick={() => setPragmaCacheSize(item.value)}
                  className={`py-1 px-1.5 rounded text-[10px] font-bold cursor-pointer transition-all ${
                    pragmaCacheSize === item.value
                      ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm'
                      : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <p className="text-[10px] text-slate-400 leading-tight">
              Allocates {Math.abs(pragmaCacheSize) / 1000}MB in RAM cache to hold hot 128-d vector index pages.
            </p>
          </div>

          {/* PRAGMA mmap_size */}
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-slate-300">
              <span className="font-bold text-cyan-300">mmap_size</span>
              <span className="text-[10px] text-slate-500">Memory I/O</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {[
                { label: '256MB', value: 268435456 },
                { label: 'Disabled (0)', value: 0 }
              ].map(item => (
                <button
                  key={item.value}
                  onClick={() => setPragmaMmapSize(item.value)}
                  className={`py-1 px-2 rounded text-[10px] font-bold cursor-pointer transition-all ${
                    pragmaMmapSize === item.value
                      ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                      : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
            <p className="text-[10px] text-slate-400 leading-tight">
              {pragmaMmapSize > 0 ? 'Memory-maps vector BLOBs for zero-copy CPU reads.' : 'Standard file I/O system calls.'}
            </p>
          </div>
        </div>

        {/* Biometric Storage Maintenance & Optimization Controls */}
        <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 text-xs">
          <div>
            <div className="font-bold text-slate-200 flex items-center gap-1.5">
              <Database className="w-4 h-4 text-cyan-400" />
              <span>Biometric Database Maintenance Operations</span>
            </div>
            <p className="text-[11px] text-slate-400 mt-0.5">
              Run SQLite storage optimization commands to defragment 128-d vector BLOB pages and refresh index statistics for high-speed similarity search.
            </p>
          </div>

          <div className="flex items-center gap-2 font-mono shrink-0">
            <button
              onClick={handleRunVacuum}
              disabled={isExecutingQuery}
              className="px-3 py-1.5 bg-cyan-600/20 hover:bg-cyan-600/30 text-cyan-300 font-bold rounded-lg border border-cyan-500/30 hover:border-cyan-500/50 transition-all flex items-center gap-1.5 cursor-pointer text-xs"
            >
              <RefreshCw className={`w-3.5 h-3.5 text-cyan-400 ${isExecutingQuery ? 'animate-spin' : ''}`} />
              <span>VACUUM (Defrag Pages)</span>
            </button>

            <button
              onClick={handleRunAnalyze}
              disabled={isExecutingQuery}
              className="px-3 py-1.5 bg-purple-600/20 hover:bg-purple-600/30 text-purple-300 font-bold rounded-lg border border-purple-500/30 hover:border-purple-500/50 transition-all flex items-center gap-1.5 cursor-pointer text-xs"
            >
              <BarChart3 className="w-3.5 h-3.5 text-purple-400" />
              <span>ANALYZE (Update Stats)</span>
            </button>
          </div>
        </div>

        {/* Live SQL Preview & Console Sync Button */}
        <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-950/80 p-3 rounded-xl border border-slate-800 text-xs font-mono">
          <div className="flex items-center gap-2 overflow-x-auto w-full sm:w-auto">
            <Terminal className="w-4 h-4 text-cyan-400 shrink-0" />
            <code className="text-cyan-300 text-[11px] whitespace-nowrap">
              PRAGMA journal_mode = {pragmaJournalMode}; PRAGMA synchronous = {pragmaSynchronous}; PRAGMA cache_size = {pragmaCacheSize};
            </code>
          </div>

          <button
            onClick={handleCopyPragmaToConsole}
            className="px-3 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-bold rounded-lg border border-slate-700 transition-all flex items-center gap-1.5 cursor-pointer shrink-0"
            title="Load active PRAGMA query into the SQL console"
          >
            <Terminal className="w-3.5 h-3.5 text-cyan-400" />
            <span>Load to SQL Console</span>
          </button>
        </div>

        {/* Feedback Banner */}
        {pragmaFeedbackNotice && (
          <div className="p-2.5 rounded-xl bg-cyan-500/10 border border-cyan-500/30 text-cyan-300 font-mono text-xs animate-fade-in flex items-center gap-2">
            <Sparkles className="w-4 h-4 text-cyan-400 shrink-0" />
            <span>{pragmaFeedbackNotice}</span>
          </div>
        )}
      </div>

      {/* Verification Log Report Modal / Expanded Box */}
      {showVerificationLogs && verificationReport && (
        <div className="bg-slate-950 border border-emerald-500/30 rounded-2xl p-4 shadow-xl space-y-3 font-mono text-xs animate-fade-in">
          <div className="flex items-center justify-between border-b border-slate-800 pb-2">
            <div className="flex items-center gap-2 text-emerald-400 font-bold">
              <CheckCircle2 className="w-4 h-4" />
              <span>Database Integrity Scan Report ({verificationReport.lastRunTimestamp})</span>
            </div>
            <span className="text-[10px] text-slate-400">PRAGMA integrity_check = ok</span>
          </div>
          <div className="bg-slate-900 p-3 rounded-xl border border-slate-800 text-[11px] text-slate-300 space-y-1 max-h-48 overflow-y-auto leading-relaxed">
            {verificationReport.logs.map((log, i) => (
              <div key={i} className="flex items-start gap-2">
                <span className="text-emerald-400/80 font-mono text-[10px]">•</span>
                <span>{log}</span>
              </div>
            ))}
          </div>
          <div className="flex items-center justify-between text-[10px] text-slate-400 pt-1">
            <span>Vectors Scanned: <strong className="text-emerald-300">{verificationReport.scannedVectorsCount}</strong></span>
            <span>Schema Violations: <strong className="text-emerald-300">0</strong></span>
            <span>Corrupted BLOBs: <strong className="text-emerald-300">0</strong></span>
          </div>
        </div>
      )}

      {exportNotice && (
        <div className="bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 px-4 py-2.5 rounded-xl text-xs font-mono flex items-center justify-between animate-fade-in">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-400" />
            <span>{exportNotice}</span>
          </div>
          <span className="text-[10px] text-emerald-400/80">Local File Saved</span>
        </div>
      )}

      {/* Chronological Biometric Recognition Activity Heatmap */}
      <BiometricHeatmap />

      {/* Navigation Tabs for Database Tables */}
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-slate-800 pb-3">
        <div className="flex flex-wrap items-center gap-2">
          {[
            { id: 'members_vectors', label: 'members_vectors', totalCount: localMembers.length, filteredCount: filteredMembers.length, icon: Binary },
            { id: 'attendance_records', label: 'attendance_records', totalCount: localLogs.length, filteredCount: filteredAttendanceLogs.length, icon: Table },
            { id: 'security_incidents', label: 'security_incidents', totalCount: localAlerts.length, filteredCount: filteredAlerts.length, icon: Layers },
            { id: 'sqlite_master', label: 'sqlite_master (Schema)', totalCount: 3, filteredCount: filteredSchemaDDLs.length, icon: FileCode }
          ].map((tbl) => {
            const Icon = tbl.icon;
            const isActive = activeTable === tbl.id;
            return (
              <button
                key={tbl.id}
                onClick={() => {
                  setActiveTable(tbl.id as any);
                  setSelectedIds([]);
                }}
                className={`px-4 py-2 rounded-xl text-xs font-bold transition-all flex items-center gap-2 cursor-pointer ${
                  isActive
                    ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm'
                    : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                }`}
              >
                <Icon className="w-3.5 h-3.5" />
                <span>{tbl.label}</span>
                <span className="bg-slate-950 text-slate-400 text-[10px] px-1.5 py-0.5 rounded font-mono">
                  {searchQuery ? `${tbl.filteredCount}/${tbl.totalCount}` : tbl.totalCount}
                </span>
              </button>
            );
          })}
        </div>

        {/* Controls: Liveness Detection Toggle & Real-time Search */}
        <div className="flex flex-wrap items-center gap-2.5 w-full md:w-auto">
          {/* Liveness Detection Filter Toggle */}
          <div className="flex items-center gap-1 bg-slate-950 p-1 rounded-xl border border-slate-800">
            <span className="text-[10px] text-slate-400 font-mono px-2 font-semibold flex items-center gap-1">
              <Zap className="w-3 h-3 text-cyan-400" />
              Liveness:
            </span>
            <button
              onClick={() => setLivenessFilter('all')}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
                livenessFilter === 'all'
                  ? 'bg-slate-800 text-slate-200 border border-slate-700'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              All
            </button>
            <button
              onClick={() => setLivenessFilter('enabled')}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1 ${
                livenessFilter === 'enabled'
                  ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Filter entries verified with liveness detection enabled"
            >
              <ShieldCheck className="w-3 h-3 text-emerald-400" />
              <span>Enabled</span>
            </button>
            <button
              onClick={() => setLivenessFilter('disabled')}
              className={`px-2.5 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1 ${
                livenessFilter === 'disabled'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
              title="Filter entries recorded with liveness detection disabled"
            >
              <ShieldAlert className="w-3 h-3 text-amber-400" />
              <span>Disabled</span>
            </button>
          </div>

          {/* Real-time Search Input Field */}
          <div className="relative w-full sm:w-64">
            <Search className="w-3.5 h-3.5 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search name, vector ID..."
              className="w-full bg-slate-950 border border-slate-800 rounded-xl pl-9 pr-8 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 transition-colors font-mono"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-2.5 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 cursor-pointer"
                title="Clear search filter"
              >
                <XCircle className="w-3.5 h-3.5" />
              </button>
            )}
          </div>
        </div>
      </div>

      {/* Time-Range & Work Shift Filter Control Panel */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl space-y-3">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-2.5">
          <div className="flex items-center gap-2.5">
            <div className="p-2 bg-amber-500/10 border border-amber-500/20 rounded-xl text-amber-400">
              <Calendar className="w-4 h-4" />
            </div>
            <div>
              <h4 className="text-xs font-bold text-white flex items-center gap-2">
                Biometric Logs Time-Range & Shift Filter
                <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/30">
                  {filteredAttendanceLogs.length} / {localLogs.length} logs matched
                </span>
              </h4>
              <p className="text-[11px] text-slate-400">
                Filter attendance records by specific date ranges, relative time windows, or operational work shifts.
              </p>
            </div>
          </div>

          {(timeRangePreset !== 'all' || shiftFilter !== 'all' || searchQuery || livenessFilter !== 'all') && (
            <button
              onClick={() => {
                setTimeRangePreset('all');
                setShiftFilter('all');
                setStartDate('2026-07-01');
                setEndDate('2026-07-31');
                setSearchQuery('');
                setLivenessFilter('all');
              }}
              className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-amber-300 rounded-lg text-xs font-mono font-bold transition-all border border-slate-700 cursor-pointer self-start sm:self-auto flex items-center gap-1.5"
            >
              <XCircle className="w-3.5 h-3.5" />
              <span>Reset All Filters</span>
            </button>
          )}
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-mono">
          {/* Preset Time Windows */}
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-slate-400 text-[11px]">
              <span className="font-bold text-slate-300 flex items-center gap-1.5">
                <Clock className="w-3.5 h-3.5 text-cyan-400" />
                Time Range Presets
              </span>
              <span className="text-[10px] text-slate-500">Date Window</span>
            </div>
            <div className="flex flex-wrap gap-1.5">
              {[
                { id: 'all', label: 'All Time' },
                { id: 'today', label: 'Today' },
                { id: '24h', label: 'Last 24h' },
                { id: '7d', label: 'Last 7 Days' },
                { id: '30d', label: 'Last 30 Days' },
                { id: 'custom', label: 'Custom Range...' }
              ].map((preset) => (
                <button
                  key={preset.id}
                  onClick={() => setTimeRangePreset(preset.id as any)}
                  className={`px-2.5 py-1 rounded-lg text-[11px] font-bold cursor-pointer transition-all ${
                    timeRangePreset === preset.id
                      ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm'
                      : 'bg-slate-900 text-slate-400 hover:text-slate-200 border border-slate-800'
                  }`}
                >
                  {preset.label}
                </button>
              ))}
            </div>

            {/* Custom Date Range Inputs */}
            {timeRangePreset === 'custom' && (
              <div className="grid grid-cols-2 gap-2 pt-1 border-t border-slate-800/80 animate-fade-in">
                <div>
                  <label className="text-[10px] text-slate-400 block mb-1">Start Date</label>
                  <input
                    type="date"
                    value={startDate}
                    onChange={(e) => setStartDate(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1 text-xs text-amber-300 focus:outline-none focus:border-amber-500 font-mono"
                  />
                </div>
                <div>
                  <label className="text-[10px] text-slate-400 block mb-1">End Date</label>
                  <input
                    type="date"
                    value={endDate}
                    onChange={(e) => setEndDate(e.target.value)}
                    className="w-full bg-slate-900 border border-slate-800 rounded-lg px-2.5 py-1 text-xs text-amber-300 focus:outline-none focus:border-amber-500 font-mono"
                  />
                </div>
              </div>
            )}
          </div>

          {/* Operational Work Shift Picker */}
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-2">
            <div className="flex items-center justify-between text-slate-400 text-[11px]">
              <span className="font-bold text-slate-300 flex items-center gap-1.5">
                <Filter className="w-3.5 h-3.5 text-emerald-400" />
                Work Shift Window
              </span>
              <span className="text-[10px] text-slate-500">Hourly Distribution</span>
            </div>
            <div className="grid grid-cols-2 gap-1.5">
              {[
                { id: 'all', label: 'All Shifts (24h)', icon: Clock, desc: 'Full Day' },
                { id: 'morning', label: 'Morning Shift', icon: Zap, desc: '06:00 - 14:00' },
                { id: 'afternoon', label: 'Afternoon Shift', icon: Sparkles, desc: '14:00 - 22:00' },
                { id: 'night', label: 'Night Shift', icon: Lock, desc: '22:00 - 06:00' }
              ].map((shift) => {
                const ShiftIcon = shift.icon;
                const isSelected = shiftFilter === shift.id;
                return (
                  <button
                    key={shift.id}
                    onClick={() => setShiftFilter(shift.id as any)}
                    className={`p-2 rounded-lg text-left transition-all cursor-pointer border flex flex-col justify-between ${
                      isSelected
                        ? 'bg-emerald-500/20 text-emerald-200 border-emerald-500/40 shadow-sm'
                        : 'bg-slate-900 text-slate-400 hover:text-slate-200 border-slate-800'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-bold text-[11px] flex items-center gap-1">
                        <ShiftIcon className="w-3 h-3 text-emerald-400" />
                        {shift.label}
                      </span>
                      {isSelected && <Check className="w-3 h-3 text-emerald-400" />}
                    </div>
                    <span className="text-[10px] text-slate-500 font-normal mt-0.5">{shift.desc}</span>
                  </button>
                );
              })}
            </div>
          </div>
        </div>
      </div>

      {/* Main Grid: Selected Table View & 128-D Vector Inspector */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Table Content Browser */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
          <div className="flex flex-wrap items-center justify-between border-b border-slate-800 pb-3 gap-2">
            <div className="flex items-center gap-2">
              <h3 className="font-bold text-white text-sm flex items-center gap-2">
                <Table className="w-4 h-4 text-cyan-400" />
                Table View: <code className="text-amber-300 font-mono text-xs">{activeTable}</code>
              </h3>
              {searchQuery && (
                <span className="bg-cyan-500/20 text-cyan-300 text-[10px] px-2 py-0.5 rounded-md font-mono border border-cyan-500/30">
                  Filtered
                </span>
              )}
            </div>

            <div className="flex items-center gap-2">
              {selectedIds.length > 0 && activeTable !== 'sqlite_master' && (
                <button
                  onClick={handleBatchDelete}
                  className="px-3 py-1 bg-red-600 hover:bg-red-500 text-white font-mono text-xs font-bold rounded-lg transition-all flex items-center gap-1.5 cursor-pointer shadow-md animate-fade-in"
                  title={`Batch delete ${selectedIds.length} selected record(s)`}
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  <span>Batch Delete ({selectedIds.length})</span>
                </button>
              )}
              <span className="text-[10px] text-slate-400 font-mono">Storage: Local SQLite BLOB</span>
            </div>
          </div>

          {/* Table Data View */}
          {activeTable === 'members_vectors' && (
            filteredMembers.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-mono">
                  <thead>
                    <tr className="bg-slate-950 text-slate-400 border-b border-slate-800">
                      <th className="p-2.5 w-10 text-center">
                        <input
                          type="checkbox"
                          checked={isAllSelected}
                          onChange={handleSelectAllToggle}
                          className="rounded border-slate-700 bg-slate-900 text-cyan-500 focus:ring-cyan-500 cursor-pointer w-4 h-4 accent-cyan-500"
                          title="Select All"
                        />
                      </th>
                      <th className="p-2.5">Vector ID</th>
                      <th className="p-2.5">Member Name</th>
                      <th className="p-2.5">Department</th>
                      <th className="p-2.5">128-d Pickle BLOB</th>
                      <th className="p-2.5 text-right">Inspect</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60">
                    {filteredMembers.map((member) => (
                      <tr 
                        key={member.id}
                        className={`hover:bg-slate-800/50 transition-colors ${
                          selectedIds.includes(member.id)
                            ? 'bg-cyan-500/15 text-cyan-100'
                            : selectedMemberVector?.id === member.id
                            ? 'bg-cyan-500/10 text-cyan-200'
                            : 'text-slate-300'
                        }`}
                      >
                        <td className="p-2.5 w-10 text-center">
                          <input
                            type="checkbox"
                            checked={selectedIds.includes(member.id)}
                            onChange={() => handleRowSelectToggle(member.id)}
                            className="rounded border-slate-700 bg-slate-900 text-cyan-500 focus:ring-cyan-500 cursor-pointer w-4 h-4 accent-cyan-500"
                          />
                        </td>
                        <td className="p-2.5 text-cyan-400 font-bold">{member.vectorId}</td>
                        <td className="p-2.5 font-sans font-semibold text-slate-100">
                          <div>{member.name}</div>
                          <div className="text-[10px] text-slate-400 font-normal">{member.role}</div>
                        </td>
                        <td className="p-2.5 text-slate-400">{member.department}</td>
                        <td className="p-2.5 text-[11px] truncate max-w-[180px]">
                          {encryptedVectors[member.id] ? (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded bg-amber-500/10 text-amber-300 border border-amber-500/30">
                              <Lock className="w-3 h-3 text-amber-400" />
                              Encrypted (AES-256)
                            </span>
                          ) : (
                            <span className="text-emerald-400">BLOB (1024 bytes)</span>
                          )}
                        </td>
                        <td className="p-2.5 text-right">
                          <button
                            onClick={() => setSelectedMemberVector(member)}
                            className="px-2.5 py-1 bg-slate-800 hover:bg-slate-700 text-slate-200 rounded font-sans text-[11px] cursor-pointer"
                          >
                            Inspect Vector
                          </button>
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="py-12 text-center text-xs text-slate-400 space-y-2">
                <Search className="w-8 h-8 text-slate-600 mx-auto" />
                <p>No member vector records match <code className="text-amber-300 font-mono">"{searchQuery}"</code></p>
                <button
                  onClick={() => setSearchQuery('')}
                  className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-cyan-400 rounded-lg text-xs cursor-pointer"
                >
                  Clear Search
                </button>
              </div>
            )
          )}

          {activeTable === 'attendance_records' && (
            filteredAttendanceLogs.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-mono">
                  <thead>
                    <tr className="bg-slate-950 text-slate-400 border-b border-slate-800">
                      <th className="p-2.5 w-10 text-center">
                        <input
                          type="checkbox"
                          checked={isAllSelected}
                          onChange={handleSelectAllToggle}
                          className="rounded border-slate-700 bg-slate-900 text-cyan-500 focus:ring-cyan-500 cursor-pointer w-4 h-4 accent-cyan-500"
                          title="Select All"
                        />
                      </th>
                      <th className="p-2.5">Log ID</th>
                      <th className="p-2.5">Member</th>
                      <th className="p-2.5">Type</th>
                      <th className="p-2.5">Liveness Status</th>
                      <th className="p-2.5">Confidence</th>
                      <th className="p-2.5">Timestamp</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 text-slate-300">
                    {filteredAttendanceLogs.map((log) => (
                      <tr key={log.id} className={`hover:bg-slate-800/50 transition-colors ${selectedIds.includes(log.id) ? 'bg-cyan-500/15 text-cyan-100' : ''}`}>
                        <td className="p-2.5 w-10 text-center">
                          <input
                            type="checkbox"
                            checked={selectedIds.includes(log.id)}
                            onChange={() => handleRowSelectToggle(log.id)}
                            className="rounded border-slate-700 bg-slate-900 text-cyan-500 focus:ring-cyan-500 cursor-pointer w-4 h-4 accent-cyan-500"
                          />
                        </td>
                        <td className="p-2.5 text-amber-400">{log.id}</td>
                        <td className="p-2.5 font-sans font-semibold text-slate-100">{log.memberName}</td>
                        <td className="p-2.5 uppercase font-bold text-cyan-400">{log.type}</td>
                        <td className="p-2.5">
                          {log.livenessPassed ? (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-md bg-emerald-500/10 text-emerald-400 border border-emerald-500/30">
                              <ShieldCheck className="w-3 h-3 text-emerald-400" />
                              Enabled (Passed)
                            </span>
                          ) : (
                            <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded-md bg-amber-500/10 text-amber-400 border border-amber-500/30">
                              <ShieldAlert className="w-3 h-3 text-amber-400" />
                              Disabled (Bypassed)
                            </span>
                          )}
                        </td>
                        <td className="p-2.5 text-emerald-400">{log.confidence}%</td>
                        <td className="p-2.5 text-slate-400">{log.timestamp}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="py-12 text-center text-xs text-slate-400 space-y-2">
                <Search className="w-8 h-8 text-slate-600 mx-auto" />
                <p>No attendance logs match the active filter criteria</p>
                <button
                  onClick={() => { setSearchQuery(''); setLivenessFilter('all'); }}
                  className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-cyan-400 rounded-lg text-xs cursor-pointer"
                >
                  Reset Filters
                </button>
              </div>
            )
          )}

          {activeTable === 'security_incidents' && (
            filteredAlerts.length > 0 ? (
              <div className="overflow-x-auto">
                <table className="w-full text-left text-xs font-mono">
                  <thead>
                    <tr className="bg-slate-950 text-slate-400 border-b border-slate-800">
                      <th className="p-2.5 w-10 text-center">
                        <input
                          type="checkbox"
                          checked={isAllSelected}
                          onChange={handleSelectAllToggle}
                          className="rounded border-slate-700 bg-slate-900 text-cyan-500 focus:ring-cyan-500 cursor-pointer w-4 h-4 accent-cyan-500"
                          title="Select All"
                        />
                      </th>
                      <th className="p-2.5">Incident ID</th>
                      <th className="p-2.5">Event Type</th>
                      <th className="p-2.5">Severity</th>
                      <th className="p-2.5">Location</th>
                      <th className="p-2.5">Timestamp</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-slate-800/60 text-slate-300">
                    {filteredAlerts.map((alertItem) => (
                      <tr key={alertItem.id} className={`hover:bg-slate-800/50 transition-colors ${selectedIds.includes(alertItem.id) ? 'bg-cyan-500/15 text-cyan-100' : ''}`}>
                        <td className="p-2.5 w-10 text-center">
                          <input
                            type="checkbox"
                            checked={selectedIds.includes(alertItem.id)}
                            onChange={() => handleRowSelectToggle(alertItem.id)}
                            className="rounded border-slate-700 bg-slate-900 text-cyan-500 focus:ring-cyan-500 cursor-pointer w-4 h-4 accent-cyan-500"
                          />
                        </td>
                        <td className="p-2.5 text-red-400">{alertItem.id}</td>
                        <td className="p-2.5 font-sans font-semibold text-slate-100 capitalize">
                          {alertItem.eventType.replace('_', ' ')}
                        </td>
                        <td className="p-2.5 uppercase text-amber-400 font-bold">{alertItem.severity}</td>
                        <td className="p-2.5 text-slate-400">{alertItem.location}</td>
                        <td className="p-2.5 text-slate-400">{alertItem.timestamp}</td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            ) : (
              <div className="py-12 text-center text-xs text-slate-400 space-y-2">
                <Search className="w-8 h-8 text-slate-600 mx-auto" />
                <p>No security incidents match <code className="text-amber-300 font-mono">"{searchQuery}"</code></p>
                <button
                  onClick={() => setSearchQuery('')}
                  className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-cyan-400 rounded-lg text-xs cursor-pointer"
                >
                  Clear Search
                </button>
              </div>
            )
          )}

          {activeTable === 'sqlite_master' && (
            filteredSchemaDDLs.length > 0 ? (
              <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 font-mono text-xs text-cyan-300 space-y-3 leading-relaxed">
                <div className="text-slate-400 font-bold border-b border-slate-800 pb-2">
                  -- SQLite Schema DDL Definitions ({filteredSchemaDDLs.length} tables)
                </div>
                {filteredSchemaDDLs.map((s, idx) => (
                  <p key={idx}>{s.sql}</p>
                ))}
              </div>
            ) : (
              <div className="py-12 text-center text-xs text-slate-400 space-y-2">
                <Search className="w-8 h-8 text-slate-600 mx-auto" />
                <p>No schema definitions match <code className="text-amber-300 font-mono">"{searchQuery}"</code></p>
                <button
                  onClick={() => setSearchQuery('')}
                  className="px-3 py-1 bg-slate-800 hover:bg-slate-700 text-cyan-400 rounded-lg text-xs cursor-pointer"
                >
                  Clear Search
                </button>
              </div>
            )
          )}
        </div>

        {/* Selected Vector Deep Inspector Card */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4 flex flex-col justify-between">
          <div className="space-y-4">
            <h3 className="font-bold text-white text-sm flex items-center gap-2 border-b border-slate-800 pb-3">
              <Binary className="w-4 h-4 text-amber-400" />
              128-Dimension Vector Inspection
            </h3>

            {selectedMemberVector ? (
              <div className="space-y-3">
                <div className="flex items-center gap-3 bg-slate-950 p-3 rounded-xl border border-slate-800">
                  <img
                    src={selectedMemberVector.photoUrl}
                    alt={selectedMemberVector.name}
                    className="w-10 h-10 rounded-lg object-cover border border-slate-700"
                  />
                  <div>
                    <h4 className="font-bold text-slate-100 text-xs">{selectedMemberVector.name}</h4>
                    <p className="text-[11px] text-cyan-400 font-mono">Vector ID: {selectedMemberVector.vectorId}</p>
                  </div>
                </div>

                {/* Master Key Encryption & Decryption Security Panel */}
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-2.5">
                  <div className="flex items-center justify-between text-xs font-mono">
                    <span className="font-bold text-slate-200 flex items-center gap-1.5">
                      <Lock className="w-3.5 h-3.5 text-cyan-400" />
                      Vector Security & Encryption
                    </span>
                    {encryptedVectors[selectedMemberVector.id] ? (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-amber-500/20 text-amber-300 border border-amber-500/40 flex items-center gap-1">
                        <Lock className="w-3 h-3 text-amber-400" />
                        AES-256 Encrypted
                      </span>
                    ) : (
                      <span className="px-2 py-0.5 rounded text-[10px] font-bold bg-emerald-500/20 text-emerald-300 border border-emerald-500/40 flex items-center gap-1">
                        <Unlock className="w-3 h-3 text-emerald-400" />
                        Plaintext Unencrypted
                      </span>
                    )}
                  </div>

                  {/* Master Key Input Field */}
                  <div className="flex items-center gap-2">
                    <div className="relative flex-1">
                      <Key className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
                      <input
                        type={showMasterKey ? "text" : "password"}
                        value={masterKey}
                        onChange={(e) => setMasterKey(e.target.value)}
                        placeholder="Master Key passphrase..."
                        className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-8 pr-8 py-1 text-xs text-slate-200 placeholder-slate-500 font-mono focus:outline-none focus:border-cyan-500"
                      />
                      <button
                        type="button"
                        onClick={() => setShowMasterKey(!showMasterKey)}
                        className="absolute right-2 top-1/2 -translate-y-1/2 text-slate-400 hover:text-slate-200 cursor-pointer"
                        title={showMasterKey ? "Hide Master Key" : "Show Master Key"}
                      >
                        {showMasterKey ? <EyeOff className="w-3.5 h-3.5" /> : <Eye className="w-3.5 h-3.5" />}
                      </button>
                    </div>

                    {/* Single Vector Encrypt/Decrypt Action */}
                    {encryptedVectors[selectedMemberVector.id] ? (
                      <button
                        onClick={() => handleDecryptVector(selectedMemberVector.id)}
                        className="px-3 py-1 bg-emerald-600 hover:bg-emerald-500 text-white font-mono text-xs font-bold rounded-lg transition-all flex items-center gap-1 cursor-pointer"
                        title="Decrypt this vector BLOB using Master Key"
                      >
                        <Unlock className="w-3 h-3" />
                        <span>Decrypt</span>
                      </button>
                    ) : (
                      <button
                        onClick={() => handleEncryptVector(selectedMemberVector.id)}
                        className="px-3 py-1 bg-amber-600 hover:bg-amber-500 text-white font-mono text-xs font-bold rounded-lg transition-all flex items-center gap-1 cursor-pointer"
                        title="Encrypt this vector BLOB with AES-256"
                      >
                        <Lock className="w-3 h-3" />
                        <span>Encrypt</span>
                      </button>
                    )}
                  </div>

                  {/* Quick Batch Actions */}
                  <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono pt-1 border-t border-slate-800/80">
                    <span>Batch DB Actions:</span>
                    <div className="flex items-center gap-2">
                      <button
                        onClick={handleEncryptAllVectors}
                        className="text-amber-400 hover:text-amber-300 hover:underline cursor-pointer flex items-center gap-1"
                      >
                        <Lock className="w-2.5 h-2.5" />
                        Encrypt All ({localMembers.length})
                      </button>
                      <span>|</span>
                      <button
                        onClick={handleDecryptAllVectors}
                        className="text-emerald-400 hover:text-emerald-300 hover:underline cursor-pointer flex items-center gap-1"
                      >
                        <Unlock className="w-2.5 h-2.5" />
                        Decrypt All
                      </button>
                    </div>
                  </div>

                  {/* Feedback Notice Banner */}
                  {encryptionNotice && (
                    <div className={`p-2 rounded-lg text-[11px] font-mono leading-tight ${
                      encryptionNotice.isError
                        ? 'bg-red-500/10 text-red-300 border border-red-500/30'
                        : 'bg-emerald-500/10 text-emerald-300 border border-emerald-500/30'
                    }`}>
                      {encryptionNotice.message}
                    </div>
                  )}
                </div>

                {/* Vector Float Heatmap / Visual Array */}
                <div>
                  <div className="flex justify-between items-center text-[10px] text-slate-400 font-mono mb-1.5">
                    <span>128 Float64 Values Heatmap Matrix:</span>
                    {encryptedVectors[selectedMemberVector.id] ? (
                      <span className="text-amber-400 font-bold flex items-center gap-1">
                        <Lock className="w-3 h-3" /> LOCKED
                      </span>
                    ) : (
                      <span className="text-amber-400">128 dimensions</span>
                    )}
                  </div>

                  {encryptedVectors[selectedMemberVector.id] ? (
                    <div className="bg-slate-950 p-4 rounded-xl border border-amber-500/30 text-center space-y-2">
                      <Lock className="w-6 h-6 text-amber-400 mx-auto" />
                      <p className="text-xs text-amber-300 font-mono font-bold">128-d Vector BLOB Encrypted</p>
                      <p className="text-[10px] text-slate-400 font-mono">
                        Facial template float values are obfuscated with AES-256. Enter Master Key above and click Decrypt.
                      </p>
                    </div>
                  ) : (
                    <div className="grid grid-cols-8 gap-1 bg-slate-950 p-2.5 rounded-xl border border-slate-800/80 max-h-48 overflow-y-auto">
                      {activeVector128.map((val, idx) => {
                        const intensity = Math.min(Math.abs(val) * 3, 1);
                        return (
                          <div
                            key={idx}
                            title={`Dim [${idx}]: ${val}`}
                            className="h-6 rounded text-[9px] font-mono flex items-center justify-center text-slate-950 font-bold transition-all hover:scale-110"
                            style={{
                              backgroundColor: val >= 0 
                                ? `rgba(34, 211, 238, ${0.2 + intensity * 0.8})` 
                                : `rgba(244, 63, 94, ${0.2 + intensity * 0.8})`
                            }}
                          >
                            {idx}
                          </div>
                        );
                      })}
                    </div>
                  )}
                </div>

                {/* Serialized Pickle BLOB Binary Hex Viewer */}
                <div>
                  <span className="block text-[10px] text-slate-400 font-mono mb-1">
                    Python pickle Binary BLOB (Hex Dump):
                  </span>
                  <div className="bg-slate-950 p-2.5 rounded-xl border border-slate-800/80 font-mono text-[10px] text-emerald-400/90 break-all leading-tight">
                    {getPickleHexDump(selectedMemberVector)}
                  </div>
                </div>
              </div>
            ) : (
              <p className="text-xs text-slate-500">Select a row from members_vectors to inspect 128-d vector.</p>
            )}
          </div>

          <div className="pt-2 text-[10px] text-slate-500 font-mono text-center border-t border-slate-800">
            Serialized via <code className="text-slate-400">pickle.dumps(face_encoding)</code>
          </div>
        </div>
      </div>

      {/* Recharts Analytics Panel: Facial Vector Metadata & Recognition Analytics */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 border-b border-slate-800 pb-3">
          <div className="flex items-center gap-2">
            <BarChart3 className="w-4 h-4 text-amber-400" />
            <h3 className="font-bold text-white text-sm">
              Facial Vector Metadata & Recognition Frequency Visualizer
            </h3>
          </div>

          {/* Toggle buttons between BarChart (Frequency) & AreaChart (Time-of-day) */}
          <div className="flex items-center gap-1.5 bg-slate-950 p-1 rounded-xl border border-slate-800 self-start sm:self-auto">
            <button
              onClick={() => setChartViewMode('frequency')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                chartViewMode === 'frequency'
                  ? 'bg-amber-500/20 text-amber-300 border border-amber-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <BarChart3 className="w-3.5 h-3.5" />
              <span>Recognition Frequency</span>
            </button>
            <button
              onClick={() => setChartViewMode('timeOfDay')}
              className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer flex items-center gap-1.5 ${
                chartViewMode === 'timeOfDay'
                  ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/40 shadow-sm'
                  : 'text-slate-400 hover:text-slate-200'
              }`}
            >
              <TrendingUp className="w-3.5 h-3.5" />
              <span>Time-of-Day Activity</span>
            </button>
          </div>
        </div>

        <div className="h-64 w-full">
          <ResponsiveContainer width="100%" height="100%">
            {chartViewMode === 'frequency' ? (
              <BarChart data={memberRecognitionChartData} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="name" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#020617',
                    borderColor: '#334155',
                    borderRadius: '0.75rem',
                    color: '#f8fafc',
                    fontSize: '12px',
                    fontFamily: 'monospace'
                  }}
                  formatter={(value: any, name: any) => {
                    if (name === 'recognitions') return [`${value} times`, 'Vector Recognitions'];
                    if (name === 'confidence') return [`${value}%`, 'Avg Match Confidence'];
                    return [value, name];
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', color: '#94a3b8' }} />
                <Bar dataKey="recognitions" name="Vector Matches" fill="#f59e0b" radius={[4, 4, 0, 0]} />
                <Bar dataKey="confidence" name="Avg Confidence (%)" fill="#06b6d4" radius={[4, 4, 0, 0]} />
              </BarChart>
            ) : (
              <AreaChart data={timeOfDayChartData} margin={{ top: 10, right: 20, left: -10, bottom: 0 }}>
                <defs>
                  <linearGradient id="colorMatches" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#06b6d4" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#06b6d4" stopOpacity={0}/>
                  </linearGradient>
                  <linearGradient id="colorSecurity" x1="0" y1="0" x2="0" y2="1">
                    <stop offset="5%" stopColor="#f43f5e" stopOpacity={0.8}/>
                    <stop offset="95%" stopColor="#f43f5e" stopOpacity={0}/>
                  </linearGradient>
                </defs>
                <CartesianGrid strokeDasharray="3 3" stroke="#1e293b" />
                <XAxis dataKey="time" stroke="#94a3b8" fontSize={11} tickLine={false} />
                <YAxis stroke="#94a3b8" fontSize={11} tickLine={false} />
                <Tooltip
                  contentStyle={{
                    backgroundColor: '#020617',
                    borderColor: '#334155',
                    borderRadius: '0.75rem',
                    color: '#f8fafc',
                    fontSize: '12px',
                    fontFamily: 'monospace'
                  }}
                />
                <Legend wrapperStyle={{ fontSize: '11px', color: '#94a3b8' }} />
                <Area type="monotone" dataKey="matches" name="Successful Vector Matches" stroke="#06b6d4" fillOpacity={1} fill="url(#colorMatches)" />
                <Area type="monotone" dataKey="securityChecks" name="Security Incidents / Checks" stroke="#f43f5e" fillOpacity={1} fill="url(#colorSecurity)" />
              </AreaChart>
            )}
          </ResponsiveContainer>
        </div>
      </div>

      {/* Euclidean Distance Calculator & Raw SQL Query Editor */}
      <div className="space-y-6">
        {/* Offline Euclidean Distance Matcher & Interactive Threshold Controls */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-5">
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 border-b border-slate-800 pb-3">
            <h3 className="font-bold text-white text-sm flex items-center gap-2">
              <Calculator className="w-4 h-4 text-cyan-400" />
              Euclidean Distance Vector Comparator & Threshold Tuning
            </h3>
            <span className="text-[10px] font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
              k-NN Vector Similarity Bounds
            </span>
          </div>

          {/* Profile Selectors & Pairwise Comparison */}
          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            <div className="md:col-span-2 space-y-3">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 text-xs">
                <div>
                  <label className="block text-slate-400 mb-1 font-semibold">Vector Profile A</label>
                  <select
                    value={calcMemberA}
                    onChange={(e) => setCalcMemberA(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-2 text-slate-200 font-mono focus:outline-none focus:border-cyan-500"
                  >
                    {members.map(m => (
                      <option key={m.id} value={m.id}>{m.name}</option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className="block text-slate-400 mb-1 font-semibold">Vector Profile B</label>
                  <select
                    value={calcMemberB}
                    onChange={(e) => setCalcMemberB(e.target.value)}
                    className="w-full bg-slate-950 border border-slate-800 rounded-xl px-2.5 py-2 text-slate-200 font-mono focus:outline-none focus:border-cyan-500"
                  >
                    {members.map(m => (
                      <option key={m.id} value={m.id}>{m.name}</option>
                    ))}
                  </select>
                </div>
              </div>

              {/* Pairwise Result Card */}
              <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-2 font-mono text-xs">
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Euclidean Distance d(u,v):</span>
                  <span className="text-amber-400 font-bold text-sm">{eucResult.dist}</span>
                </div>
                <div className="flex justify-between items-center">
                  <span className="text-slate-400">Current Cutoff Threshold:</span>
                  <span className="text-cyan-300 font-bold">{euclideanThreshold.toFixed(2)}</span>
                </div>
                <div className="pt-2 border-t border-slate-800 flex justify-between items-center font-sans font-bold">
                  <span>Match Status:</span>
                  <span className={eucResult.isMatch ? 'text-emerald-400 flex items-center gap-1' : 'text-red-400 flex items-center gap-1'}>
                    {eucResult.isMatch ? (
                      <><CheckCircle2 className="w-4 h-4" /> SAME INDIVIDUAL MATCH</>
                    ) : (
                      <><XCircle className="w-4 h-4" /> UNRECOGNIZED / DIFFERENT</>
                    )}
                  </span>
                </div>
              </div>
            </div>

            {/* Threshold Slider & Quick Presets Control Panel */}
            <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 space-y-3 flex flex-col justify-between">
              <div className="space-y-2">
                <div className="flex items-center justify-between">
                  <label className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                    <Sliders className="w-3.5 h-3.5 text-amber-400" />
                    Distance Threshold
                  </label>
                  <span className="font-mono text-xs font-bold text-amber-300 bg-amber-500/10 px-2 py-0.5 rounded border border-amber-500/30">
                    {euclideanThreshold.toFixed(2)}
                  </span>
                </div>

                {/* Range Slider */}
                <input
                  type="range"
                  min="0.10"
                  max="1.20"
                  step="0.02"
                  value={euclideanThreshold}
                  onChange={(e) => setEuclideanThreshold(parseFloat(e.target.value))}
                  className="w-full accent-amber-400 bg-slate-900 h-2 rounded-lg cursor-pointer"
                />

                {/* Strictness Level Tag */}
                <div className="text-[10px] font-mono flex items-center justify-between text-slate-400">
                  <span>Strict (0.10)</span>
                  <span className="text-center font-bold">
                    {euclideanThreshold <= 0.40 ? (
                      <span className="text-emerald-400">🔒 High Security</span>
                    ) : euclideanThreshold <= 0.70 ? (
                      <span className="text-amber-400">⚖️ Standard Biometric</span>
                    ) : (
                      <span className="text-red-400">🔓 Loose Tolerance</span>
                    )}
                  </span>
                  <span>Loose (1.20)</span>
                </div>
              </div>

              {/* Quick Presets */}
              <div className="space-y-1">
                <span className="text-[10px] text-slate-500 font-mono block">Verification Strictness Presets:</span>
                <div className="grid grid-cols-3 gap-1 font-mono text-[10px]">
                  {[
                    { label: 'Strict', val: 0.35, desc: '0.35' },
                    { label: 'Standard', val: 0.60, desc: '0.60' },
                    { label: 'Loose', val: 0.85, desc: '0.85' }
                  ].map(preset => (
                    <button
                      key={preset.label}
                      onClick={() => setEuclideanThreshold(preset.val)}
                      className={`py-1 px-1.5 rounded font-bold cursor-pointer transition-all border text-center ${
                        Math.abs(euclideanThreshold - preset.val) < 0.01
                          ? 'bg-amber-500/20 text-amber-300 border-amber-500/40 shadow-sm'
                          : 'bg-slate-900 text-slate-400 hover:text-slate-200 border-slate-800'
                      }`}
                    >
                      {preset.label} ({preset.desc})
                    </button>
                  ))}
                </div>
              </div>
            </div>
          </div>

          {/* Verification Bounds Visualizer & Pairwise Stats */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <div>
                <h4 className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                  <Gauge className="w-3.5 h-3.5 text-cyan-400" />
                  Pairwise Vector Verification Bounds Analysis
                </h4>
                <p className="text-[11px] text-slate-400">
                  Distribution of all {pairwiseMatchesAnalysis.totalPairs} pairwise member comparisons across verification thresholds.
                </p>
              </div>

              <div className="text-right">
                <span className="text-xs font-mono font-bold text-amber-300 bg-amber-500/10 px-2.5 py-1 rounded-lg border border-amber-500/30">
                  {pairwiseMatchesAnalysis.matchingPairsCount} / {pairwiseMatchesAnalysis.totalPairs} Pairs Match
                </span>
              </div>
            </div>

            {/* Tiered Distribution Progress Bars */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5 text-xs font-mono">
              <div className={`p-2.5 rounded-lg border transition-all ${
                euclideanThreshold <= 0.40 ? 'bg-emerald-500/10 border-emerald-500/40' : 'bg-slate-900 border-slate-800'
              }`}>
                <div className="flex justify-between items-center text-[11px] mb-1">
                  <span className="text-emerald-400 font-bold">Strict Bounds (d ≤ 0.40)</span>
                  <span className="text-slate-200 font-bold">{pairwiseMatchesAnalysis.strictCount} pairs</span>
                </div>
                <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-emerald-400 h-full transition-all duration-300"
                    style={{ width: `${(pairwiseMatchesAnalysis.strictCount / pairwiseMatchesAnalysis.totalPairs) * 100}%` }}
                  />
                </div>
                <span className="text-[10px] text-slate-500 block mt-1">High confidence, identical profiles</span>
              </div>

              <div className={`p-2.5 rounded-lg border transition-all ${
                euclideanThreshold > 0.40 && euclideanThreshold <= 0.70 ? 'bg-amber-500/10 border-amber-500/40' : 'bg-slate-900 border-slate-800'
              }`}>
                <div className="flex justify-between items-center text-[11px] mb-1">
                  <span className="text-amber-400 font-bold">Standard Bounds (0.40 &lt; d ≤ 0.70)</span>
                  <span className="text-slate-200 font-bold">{pairwiseMatchesAnalysis.standardCount} pairs</span>
                </div>
                <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-amber-400 h-full transition-all duration-300"
                    style={{ width: `${(pairwiseMatchesAnalysis.standardCount / pairwiseMatchesAnalysis.totalPairs) * 100}%` }}
                  />
                </div>
                <span className="text-[10px] text-slate-500 block mt-1">Normal biometric variation threshold</span>
              </div>

              <div className={`p-2.5 rounded-lg border transition-all ${
                euclideanThreshold > 0.70 ? 'bg-red-500/10 border-red-500/40' : 'bg-slate-900 border-slate-800'
              }`}>
                <div className="flex justify-between items-center text-[11px] mb-1">
                  <span className="text-red-400 font-bold">Loose Bounds (d &gt; 0.70)</span>
                  <span className="text-slate-200 font-bold">{pairwiseMatchesAnalysis.looseCount} pairs</span>
                </div>
                <div className="w-full bg-slate-950 h-1.5 rounded-full overflow-hidden">
                  <div
                    className="bg-red-400 h-full transition-all duration-300"
                    style={{ width: `${(pairwiseMatchesAnalysis.looseCount / pairwiseMatchesAnalysis.totalPairs) * 100}%` }}
                  />
                </div>
                <span className="text-[10px] text-slate-500 block mt-1">Different individuals / high FAR</span>
              </div>
            </div>

            {/* Pairwise Matches List Breakdown under Current Threshold */}
            {pairwiseMatchesAnalysis.matchingPairs.length > 0 && (
              <div className="mt-2 pt-2 border-t border-slate-800/80">
                <span className="text-[10px] text-slate-400 font-mono block mb-1.5 font-semibold">
                  Vector Pairs Verified Match Under Threshold ({euclideanThreshold.toFixed(2)}):
                </span>
                <div className="flex flex-wrap gap-1.5 max-h-24 overflow-y-auto">
                  {pairwiseMatchesAnalysis.matchingPairs.map((pair, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1.5 text-[10px] font-mono px-2 py-1 rounded bg-slate-900 text-slate-300 border border-slate-800"
                    >
                      <span className="font-bold text-amber-300">{pair.memberA.name.split(' ')[0]}</span>
                      <span className="text-slate-500">↔</span>
                      <span className="font-bold text-amber-300">{pair.memberB.name.split(' ')[0]}</span>
                      <span className="text-cyan-400 font-bold">d={pair.dist}</span>
                    </span>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Administrator Raw SQL Query Editor & Scrollable Results Table */}
        <RawSqlQueryEditor
          members={members}
          attendanceLogs={attendanceLogs}
          alerts={alerts}
          pragmaSettings={{
            journal_mode: pragmaJournalMode,
            synchronous: pragmaSynchronous,
            cache_size: pragmaCacheSize,
            mmap_size: pragmaMmapSize,
            temp_store: pragmaTempStore
          }}
          onRunVacuum={handleRunVacuum}
          onRunAnalyze={handleRunAnalyze}
        />
      </div>
    </div>
  );
};
