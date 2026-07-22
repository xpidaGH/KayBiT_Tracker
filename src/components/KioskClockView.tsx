import React, { useState } from 'react';
import { 
  Clock, 
  CheckCircle2, 
  XCircle, 
  ShieldCheck, 
  Camera, 
  UserCheck, 
  UserX, 
  AlertCircle,
  Eye,
  RefreshCcw,
  Sparkles
} from 'lucide-react';
import { Member, AttendanceLog } from '../types';

interface KioskClockViewProps {
  members: Member[];
  attendanceLogs: AttendanceLog[];
  onClockIn: (log: Omit<AttendanceLog, 'id'>) => void;
}

export const KioskClockView: React.FC<KioskClockViewProps> = ({
  members,
  attendanceLogs,
  onClockIn
}) => {
  const [selectedMemberId, setSelectedMemberId] = useState<string>('MEM-001');
  const [clockType, setClockType] = useState<'clock_in' | 'clock_out'>('clock_in');
  const [scanning, setScanning] = useState<boolean>(false);
  const [scanResult, setScanResult] = useState<{
    success: boolean;
    memberName?: string;
    confidence?: number;
    message?: string;
  } | null>(null);

  // Anti-Buddy Punching Liveness Checks State
  const [livenessBlink, setLivenessBlink] = useState<boolean>(true);
  const [livenessPose, setLivenessPose] = useState<boolean>(true);
  const [livenessMoire, setLivenessMoire] = useState<boolean>(true);

  const selectedMember = members.find(m => m.id === selectedMemberId) || members[0];

  const handleStartFaceScan = () => {
    setScanning(true);
    setScanResult(null);

    setTimeout(() => {
      setScanning(false);
      const passedLiveness = livenessBlink && livenessPose && livenessMoire;

      if (!passedLiveness) {
        setScanResult({
          success: false,
          message: 'Liveness anti-spoofing check failed! Screen photo or static print detected.'
        });
        return;
      }

      const conf = Math.floor(Math.random() * 30) / 10 + 97.0; // 97.0 - 99.9%
      const newLog: Omit<AttendanceLog, 'id'> = {
        memberId: selectedMember.id,
        memberName: selectedMember.name,
        department: selectedMember.department,
        timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
        type: clockType,
        confidence: conf,
        livenessPassed: true,
        location: 'Biometric Kiosk Terminal 01'
      };

      onClockIn(newLog);

      setScanResult({
        success: true,
        memberName: selectedMember.name,
        confidence: conf,
        message: `Successfully verified face scan. Work hours logged for ${selectedMember.name}.`
      });
    }, 2000);
  };

  return (
    <div className="space-y-6">
      {/* Title & Architecture Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl">
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4">
          <div>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              <Clock className="w-5 h-5 text-cyan-400" />
              Biometric Clock-In & Workforce Management Kiosk
            </h2>
            <p className="text-xs text-slate-400 mt-1">
              Prevents "buddy punching" using real-time live face scans, ML Kit landmark tracking, and TFLite MiniFASNet anti-spoofing.
            </p>
          </div>
          <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs px-3 py-1.5 rounded-xl font-mono">
            <ShieldCheck className="w-4 h-4 text-emerald-400" />
            Anti-Buddy Punching Active
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Face Terminal Scan Interactive Interface */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="flex items-center justify-between border-b border-slate-800 pb-3">
              <span className="text-sm font-bold text-slate-200 uppercase tracking-wider">
                Live Verification Camera Stage
              </span>
              <div className="flex items-center gap-2">
                <button
                  onClick={() => setClockType('clock_in')}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    clockType === 'clock_in'
                      ? 'bg-emerald-500 text-slate-950 shadow-md font-bold'
                      : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Clock In
                </button>
                <button
                  onClick={() => setClockType('clock_out')}
                  className={`px-3 py-1 rounded-lg text-xs font-semibold transition-all cursor-pointer ${
                    clockType === 'clock_out'
                      ? 'bg-amber-500 text-slate-950 shadow-md font-bold'
                      : 'bg-slate-800 text-slate-400 hover:text-slate-200'
                  }`}
                >
                  Clock Out
                </button>
              </div>
            </div>

            {/* Simulated Live Viewfinder Frame */}
            <div className="relative bg-slate-950 border-2 border-dashed border-slate-800 rounded-2xl aspect-video overflow-hidden flex items-center justify-center group">
              <img
                src={selectedMember.photoUrl}
                alt={selectedMember.name}
                className="w-full h-full object-cover filter contrast-105 opacity-90"
              />

              {/* Dynamic Scanning Reticle Overlay */}
              <div className="absolute inset-0 bg-slate-950/30 backdrop-blur-[1px] flex items-center justify-center">
                <div className={`relative w-56 h-64 border-2 rounded-2xl transition-all duration-300 flex flex-col justify-between p-3 ${
                  scanning 
                    ? 'border-cyan-400 bg-cyan-500/10 shadow-2xl shadow-cyan-500/30' 
                    : scanResult?.success 
                    ? 'border-emerald-400 bg-emerald-500/10' 
                    : scanResult?.success === false 
                    ? 'border-red-500 bg-red-500/20'
                    : 'border-slate-600 bg-slate-900/40'
                }`}>
                  {/* Laser Scan Animation Bar */}
                  {scanning && (
                    <div className="absolute top-0 left-0 right-0 h-1 bg-cyan-400 shadow-[0_0_15px_#22d3ee] animate-pulse"></div>
                  )}

                  <div className="flex justify-between items-center text-[10px] font-mono text-cyan-300">
                    <span>ML KIT MESH</span>
                    <span>128-D VECTOR</span>
                  </div>

                  {/* Facial Mesh Dots */}
                  <div className="grid grid-cols-3 gap-3 my-auto opacity-70">
                    {Array.from({ length: 6 }).map((_, i) => (
                      <div key={i} className="w-2 h-2 rounded-full bg-cyan-400 mx-auto animate-ping"></div>
                    ))}
                  </div>

                  <div className="bg-slate-950/90 text-center py-1.5 px-2 rounded border border-slate-800 text-xs font-bold text-white font-mono truncate">
                    {scanning ? 'VERIFYING VECTOR...' : selectedMember.name}
                  </div>
                </div>
              </div>

              {/* Status Message Display */}
              {scanResult && (
                <div className={`absolute bottom-4 left-4 right-4 p-3 rounded-xl border text-xs font-semibold backdrop-blur-md flex items-center gap-2 ${
                  scanResult.success 
                    ? 'bg-emerald-950/90 border-emerald-500 text-emerald-200' 
                    : 'bg-red-950/90 border-red-500 text-red-200'
                }`}>
                  {scanResult.success ? (
                    <CheckCircle2 className="w-5 h-5 text-emerald-400 shrink-0" />
                  ) : (
                    <XCircle className="w-5 h-5 text-red-400 shrink-0" />
                  )}
                  <span>{scanResult.message}</span>
                </div>
              )}
            </div>

            {/* Scan Action Controls */}
            <div className="flex flex-col sm:flex-row items-center gap-4 pt-2">
              <div className="w-full sm:w-1/2">
                <label className="block text-xs font-semibold text-slate-400 mb-1">
                  Select Member for Verification:
                </label>
                <select
                  value={selectedMemberId}
                  onChange={(e) => {
                    setSelectedMemberId(e.target.value);
                    setScanResult(null);
                  }}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-cyan-500"
                >
                  {members.map(m => (
                    <option key={m.id} value={m.id}>
                      {m.name} — {m.role}
                    </option>
                  ))}
                </select>
              </div>

              <button
                onClick={handleStartFaceScan}
                disabled={scanning}
                className="w-full sm:w-1/2 mt-auto py-2.5 px-4 bg-gradient-to-r from-cyan-600 to-emerald-600 hover:from-cyan-500 hover:to-emerald-500 text-white font-bold text-sm rounded-xl transition-all shadow-lg shadow-cyan-950 flex items-center justify-center gap-2 cursor-pointer"
              >
                {scanning ? (
                  <>
                    <RefreshCcw className="w-4 h-4 animate-spin" />
                    Extracting 128-d Vector...
                  </>
                ) : (
                  <>
                    <UserCheck className="w-4 h-4" />
                    Perform Live Face Clock-{clockType === 'clock_in' ? 'In' : 'Out'}
                  </>
                )}
              </button>
            </div>
          </div>

          {/* Anti-Spoofing Heuristics Toggles */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
            <h4 className="text-xs font-bold text-slate-300 uppercase tracking-wider flex items-center gap-2">
              <Eye className="w-4 h-4 text-cyan-400" />
              Liveness Heuristics & Anti-Spoofing Verification Parameters
            </h4>

            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <label className="flex items-center gap-2 bg-slate-900 p-2.5 rounded-lg border border-slate-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={livenessBlink}
                  onChange={(e) => setLivenessBlink(e.target.checked)}
                  className="rounded bg-slate-950 border-slate-700 text-cyan-500 focus:ring-0"
                />
                <span className="text-slate-300 font-medium">Eye Blink Detection</span>
              </label>

              <label className="flex items-center gap-2 bg-slate-900 p-2.5 rounded-lg border border-slate-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={livenessPose}
                  onChange={(e) => setLivenessPose(e.target.checked)}
                  className="rounded bg-slate-950 border-slate-700 text-cyan-500 focus:ring-0"
                />
                <span className="text-slate-300 font-medium">Head Pose Yaw/Pitch</span>
              </label>

              <label className="flex items-center gap-2 bg-slate-900 p-2.5 rounded-lg border border-slate-800 cursor-pointer">
                <input
                  type="checkbox"
                  checked={livenessMoire}
                  onChange={(e) => setLivenessMoire(e.target.checked)}
                  className="rounded bg-slate-950 border-slate-700 text-cyan-500 focus:ring-0"
                />
                <span className="text-slate-300 font-medium">MiniFASNet Moiré Check</span>
              </label>
            </div>
          </div>
        </div>

        {/* Real-time Verified Attendance Logs Feed */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col justify-between">
          <div>
            <h3 className="text-base font-bold text-white border-b border-slate-800 pb-3 mb-4 flex items-center justify-between">
              <span>Verified Clock Logs</span>
              <span className="text-xs font-normal text-slate-400">{attendanceLogs.length} Records</span>
            </h3>

            <div className="space-y-3 max-h-[480px] overflow-y-auto pr-1">
              {attendanceLogs.map((log) => (
                <div key={log.id} className="bg-slate-950 p-3 rounded-xl border border-slate-800/80 text-xs space-y-1.5">
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-slate-200">{log.memberName}</span>
                    <span className={`px-2 py-0.5 rounded text-[10px] font-bold uppercase ${
                      log.type === 'clock_in' 
                        ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30' 
                        : 'bg-amber-500/20 text-amber-300 border border-amber-500/30'
                    }`}>
                      {log.type.replace('_', ' ')}
                    </span>
                  </div>

                  <div className="text-slate-400 text-[11px] flex items-center justify-between font-mono">
                    <span>{log.timestamp}</span>
                    <span className="text-cyan-400">{log.confidence}% Match</span>
                  </div>

                  <div className="flex items-center justify-between pt-1 border-t border-slate-800/60 text-[10px] text-slate-500">
                    <span>{log.location}</span>
                    <span className="text-emerald-400 font-medium">Liveness Verified</span>
                  </div>
                </div>
              ))}
            </div>
          </div>

          <div className="mt-4 pt-3 border-t border-slate-800 text-center text-slate-500 text-[11px]">
            Log records preserved in local SQLite database (<code className="text-slate-400">attendance_records</code>).
          </div>
        </div>
      </div>
    </div>
  );
};
