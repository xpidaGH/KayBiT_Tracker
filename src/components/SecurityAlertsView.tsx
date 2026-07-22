import React, { useState } from 'react';
import { 
  ShieldAlert, 
  Camera, 
  Send, 
  CloudUpload, 
  Bell, 
  MapPin, 
  AlertTriangle, 
  Mail, 
  CheckCircle2, 
  RefreshCw,
  ExternalLink,
  ShieldCheck,
  Lock,
  Unlock,
  ShieldX,
  Search,
  Plus,
  Eye,
  Clock,
  Smartphone,
  XCircle,
  Sparkles,
  X,
  Scan,
  UserCheck,
  UserX
} from 'lucide-react';
import { SecurityAlert, AppUnlockAttempt } from '../types';

interface SecurityAlertsViewProps {
  alerts: SecurityAlert[];
  onClearAlerts: () => void;
  onSendTwilioTestSMS: () => void;
  onTriggerEmailPhoto: () => void;
}

// Initial Mock App Unlock Attempts
const INITIAL_UNLOCK_ATTEMPTS: AppUnlockAttempt[] = [
  {
    id: 'UNLOCK-901',
    appName: 'Institutional Banking Vault',
    memberName: 'Dr. Sarah Jenkins',
    memberId: 'MEM-101',
    timestamp: '2026-07-22 08:14:02',
    status: 'success',
    confidence: 99.2,
    livenessPassed: true,
    snapshotUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=80',
    snapshotRef: 'SNAP_20260722_081402_SARAH.JPG',
    deviceId: 'WIN-LAPTOP-01',
    notes: '128-d vector matched with 99.2% similarity. Liveness micro-blink test passed.'
  },
  {
    id: 'UNLOCK-902',
    appName: 'HR Payroll & Compensation',
    memberName: 'Unknown Intruder',
    timestamp: '2026-07-22 07:55:18',
    status: 'failed',
    confidence: 34.1,
    livenessPassed: false,
    snapshotUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80',
    snapshotRef: 'SNAP_20260722_075518_UNKNOWN.JPG',
    deviceId: 'ANDROID-TAB-02',
    notes: 'Facial vector mismatch (distance > 0.68). Anti-spoofing depth scan failed.'
  },
  {
    id: 'UNLOCK-903',
    appName: 'Executive Email Client',
    memberName: 'Marcus Vance',
    memberId: 'MEM-102',
    timestamp: '2026-07-22 07:30:45',
    status: 'success',
    confidence: 98.6,
    livenessPassed: true,
    snapshotUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400&auto=format&fit=crop&q=80',
    snapshotRef: 'SNAP_20260722_073045_MARCUS.JPG',
    deviceId: 'WIN-DESKTOP-04',
    notes: 'Biometric profile confirmed. Unlocked email client container.'
  },
  {
    id: 'UNLOCK-904',
    appName: 'Admin System Console',
    memberName: 'Unverified Subject',
    timestamp: '2026-07-22 06:12:00',
    status: 'failed',
    confidence: 48.3,
    livenessPassed: false,
    snapshotUrl: 'https://images.unsplash.com/photo-1492562080023-ab3db95bfbce?w=400&auto=format&fit=crop&q=80',
    snapshotRef: 'SNAP_20260722_061200_INTRUDER.JPG',
    deviceId: 'ANDROID-KAYBIT-01',
    notes: '2D static image detected. Liveness test rejected request.'
  },
  {
    id: 'UNLOCK-905',
    appName: 'SQLite Master Key Ring',
    memberName: 'Elena Rostova',
    memberId: 'MEM-103',
    timestamp: '2026-07-22 05:40:11',
    status: 'success',
    confidence: 97.9,
    livenessPassed: true,
    snapshotUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400&auto=format&fit=crop&q=80',
    snapshotRef: 'SNAP_20260722_054011_ELENA.JPG',
    deviceId: 'WIN-LAPTOP-01',
    notes: 'Authorized biometric release of encrypted SQLite master passphrase.'
  }
];

// App Unlock Facial Recognition Tracking Sub-component
export const AppUnlockTracker: React.FC = () => {
  const [attempts, setAttempts] = useState<AppUnlockAttempt[]>(INITIAL_UNLOCK_ATTEMPTS);
  const [filterStatus, setFilterStatus] = useState<'all' | 'success' | 'failed'>('all');
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [inspectingAttempt, setInspectingAttempt] = useState<AppUnlockAttempt | null>(null);
  const [isSimulatingScan, setIsSimulatingScan] = useState<boolean>(false);

  const handleSimulateUnlock = () => {
    setIsSimulatingScan(true);
    setTimeout(() => {
      setIsSimulatingScan(false);

      const isSuccess = Math.random() > 0.4;
      const apps = ['Institutional Banking Vault', 'HR Payroll Portal', 'Admin Terminal', 'Executive Mail', 'Biometric Password Vault'];
      const app = apps[Math.floor(Math.random() * apps.length)];
      const nowStr = new Date().toISOString().replace('T', ' ').substring(0, 19);

      const newAttempt: AppUnlockAttempt = isSuccess
        ? {
            id: `UNLOCK-${Math.floor(100 + Math.random() * 900)}`,
            appName: app,
            memberName: 'Dr. Sarah Jenkins',
            memberId: 'MEM-101',
            timestamp: nowStr,
            status: 'success',
            confidence: Number((96 + Math.random() * 3.8).toFixed(1)),
            livenessPassed: true,
            snapshotUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400&auto=format&fit=crop&q=80',
            snapshotRef: `SNAP_${nowStr.replace(/[- :]/g, '')}_SARAH.JPG`,
            deviceId: 'WIN-LAPTOP-01',
            notes: 'Live biometric scan verified. 128-d cosine vector matched.'
          }
        : {
            id: `UNLOCK-${Math.floor(100 + Math.random() * 900)}`,
            appName: app,
            memberName: 'Unknown Subject',
            timestamp: nowStr,
            status: 'failed',
            confidence: Number((25 + Math.random() * 25).toFixed(1)),
            livenessPassed: false,
            snapshotUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400&auto=format&fit=crop&q=80',
            snapshotRef: `SNAP_${nowStr.replace(/[- :]/g, '')}_UNKNOWN.JPG`,
            deviceId: 'ANDROID-TAB-02',
            notes: 'Facial recognition failed. Subject not found in SQLite vector database.'
          };

      setAttempts(prev => [newAttempt, ...prev]);
    }, 1200);
  };

  const filteredAttempts = attempts.filter(attempt => {
    const matchesStatus = 
      filterStatus === 'all' ? true :
      filterStatus === 'success' ? attempt.status === 'success' :
      attempt.status === 'failed';

    const matchesSearch = 
      attempt.appName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      attempt.memberName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      attempt.snapshotRef.toLowerCase().includes(searchQuery.toLowerCase()) ||
      attempt.id.toLowerCase().includes(searchQuery.toLowerCase());

    return matchesStatus && matchesSearch;
  });

  const totalAttempts = attempts.length;
  const successCount = attempts.filter(a => a.status === 'success').length;
  const failedCount = attempts.filter(a => a.status === 'failed').length;
  const successRate = totalAttempts > 0 ? Math.round((successCount / totalAttempts) * 100) : 0;

  return (
    <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5">
      {/* Sub-component Header */}
      <div className="flex flex-col lg:flex-row lg:items-center justify-between gap-4 border-b border-slate-800 pb-4">
        <div>
          <h3 className="text-lg font-bold text-white flex items-center gap-2">
            <Lock className="w-5 h-5 text-cyan-400" />
            Facial Recognition App Unlock Tracker
            <span className="text-xs font-mono px-2 py-0.5 rounded bg-cyan-500/10 text-cyan-300 border border-cyan-500/30">
              {totalAttempts} Logs
            </span>
          </h3>
          <p className="text-xs text-slate-400 mt-1">
            Tracks real-time successful & failed facial recognition unlock attempts on sensitive locked apps with timestamped snapshot evidence.
          </p>
        </div>

        <button
          onClick={handleSimulateUnlock}
          disabled={isSimulatingScan}
          className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white font-bold text-xs rounded-xl shadow-lg shadow-cyan-600/20 transition-all flex items-center gap-2 cursor-pointer self-start lg:self-auto shrink-0"
        >
          {isSimulatingScan ? (
            <>
              <RefreshCw className="w-4 h-4 animate-spin text-white" />
              <span>Scanning Face & Vector...</span>
            </>
          ) : (
            <>
              <Scan className="w-4 h-4 text-white" />
              <span>Simulate App Unlock Attempt</span>
            </>
          )}
        </button>
      </div>

      {/* Metric Badges */}
      <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 text-xs font-mono">
        <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 flex items-center gap-3">
          <div className="p-2 bg-cyan-500/10 rounded-lg text-cyan-400">
            <Smartphone className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 block">Total Requests</span>
            <strong className="text-slate-100 text-sm">{totalAttempts}</strong>
          </div>
        </div>

        <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 flex items-center gap-3">
          <div className="p-2 bg-emerald-500/10 rounded-lg text-emerald-400">
            <UserCheck className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 block">Success Rate</span>
            <strong className="text-emerald-400 text-sm">{successRate}% ({successCount})</strong>
          </div>
        </div>

        <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 flex items-center gap-3">
          <div className="p-2 bg-red-500/10 rounded-lg text-red-400">
            <UserX className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 block">Intruder Blocks</span>
            <strong className="text-red-400 text-sm">{failedCount} Failed</strong>
          </div>
        </div>

        <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 flex items-center gap-3">
          <div className="p-2 bg-amber-500/10 rounded-lg text-amber-400">
            <Sparkles className="w-4 h-4" />
          </div>
          <div>
            <span className="text-[10px] text-slate-400 block">Biometric Speed</span>
            <strong className="text-amber-300 text-sm">18ms / Scan</strong>
          </div>
        </div>
      </div>

      {/* Controls Bar: Search & Filters */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-slate-950 p-3 rounded-xl border border-slate-800">
        <div className="relative w-full sm:w-72">
          <Search className="w-4 h-4 absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="Search app, member, or SNAP_Ref..."
            className="w-full bg-slate-900 border border-slate-800 rounded-lg pl-9 pr-3 py-1.5 text-xs text-slate-200 placeholder-slate-500 focus:outline-none focus:border-cyan-500 font-mono"
          />
        </div>

        {/* Filter Pills */}
        <div className="flex items-center gap-1.5 w-full sm:w-auto font-mono text-xs overflow-x-auto">
          <button
            onClick={() => setFilterStatus('all')}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer ${
              filterStatus === 'all'
                ? 'bg-slate-800 text-slate-100 border border-slate-700'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            All ({attempts.length})
          </button>
          <button
            onClick={() => setFilterStatus('success')}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1 ${
              filterStatus === 'success'
                ? 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/40'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <CheckCircle2 className="w-3 h-3 text-emerald-400" />
            <span>Success ({successCount})</span>
          </button>
          <button
            onClick={() => setFilterStatus('failed')}
            className={`px-3 py-1 rounded-lg text-xs font-bold transition-all cursor-pointer flex items-center gap-1 ${
              filterStatus === 'failed'
                ? 'bg-red-500/20 text-red-300 border border-red-500/40'
                : 'text-slate-400 hover:text-slate-200'
            }`}
          >
            <XCircle className="w-3 h-3 text-red-400" />
            <span>Failed ({failedCount})</span>
          </button>
        </div>
      </div>

      {/* Attempts List / Cards */}
      <div className="space-y-3">
        {filteredAttempts.length === 0 ? (
          <div className="text-center py-10 bg-slate-950 rounded-xl border border-slate-800 text-slate-500 space-y-1">
            <Lock className="w-8 h-8 mx-auto text-slate-700" />
            <p className="text-xs font-semibold">No unlock attempts found</p>
            <p className="text-[11px]">Try adjusting search filter query or simulate a new scan.</p>
          </div>
        ) : (
          filteredAttempts.map((attempt) => (
            <div
              key={attempt.id}
              className={`p-4 rounded-xl border text-xs transition-all flex flex-col md:flex-row md:items-center justify-between gap-4 ${
                attempt.status === 'success'
                  ? 'bg-slate-950/90 border-slate-800 hover:border-emerald-500/40'
                  : 'bg-red-950/10 border-red-500/20 hover:border-red-500/40'
              }`}
            >
              {/* Snapshot Thumbnail & Subject Details */}
              <div className="flex items-center gap-3.5">
                <div className="relative w-12 h-12 rounded-xl overflow-hidden bg-slate-900 border border-slate-800 shrink-0">
                  <img
                    src={attempt.snapshotUrl}
                    alt={attempt.memberName}
                    className="w-full h-full object-cover filter contrast-105"
                  />
                  <div className={`absolute bottom-0 inset-x-0 h-1.5 ${
                    attempt.status === 'success' ? 'bg-emerald-500' : 'bg-red-500'
                  }`} />
                </div>

                <div className="space-y-1">
                  <div className="flex items-center gap-2">
                    <span className="font-bold text-slate-100 text-sm">{attempt.appName}</span>
                    {attempt.status === 'success' ? (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded bg-emerald-500/15 text-emerald-300 border border-emerald-500/30 font-mono">
                        <CheckCircle2 className="w-3 h-3 text-emerald-400" />
                        Unlocked
                      </span>
                    ) : (
                      <span className="inline-flex items-center gap-1 text-[10px] font-bold px-2 py-0.5 rounded bg-red-500/15 text-red-300 border border-red-500/30 font-mono">
                        <XCircle className="w-3 h-3 text-red-400" />
                        Blocked
                      </span>
                    )}
                  </div>

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-slate-400 text-[11px]">
                    <span className="text-slate-200 font-medium">{attempt.memberName}</span>
                    <span>•</span>
                    <span className="font-mono text-[10px] text-cyan-400">{attempt.deviceId}</span>
                    <span>•</span>
                    <span className="font-mono text-[10px] text-slate-400 flex items-center gap-1">
                      <Clock className="w-3 h-3" />
                      {attempt.timestamp}
                    </span>
                  </div>
                </div>
              </div>

              {/* Match Score & Snapshot Reference Button */}
              <div className="flex items-center justify-between md:justify-end gap-4 border-t md:border-t-0 border-slate-800/80 pt-2 md:pt-0 font-mono">
                <div className="text-left md:text-right">
                  <div className="text-[10px] text-slate-400">Match Confidence</div>
                  <div className="flex items-center gap-1.5">
                    <span className={`font-bold ${
                      attempt.confidence >= 90 ? 'text-emerald-400' : 'text-red-400'
                    }`}>
                      {attempt.confidence}%
                    </span>
                    <div className="w-16 bg-slate-900 rounded-full h-1.5 overflow-hidden border border-slate-800 hidden sm:block">
                      <div
                        className={`h-full rounded-full ${
                          attempt.confidence >= 90 ? 'bg-emerald-400' : 'bg-red-500'
                        }`}
                        style={{ width: `${Math.min(attempt.confidence, 100)}%` }}
                      />
                    </div>
                  </div>
                </div>

                <div className="text-right">
                  <button
                    onClick={() => setInspectingAttempt(attempt)}
                    className="px-3 py-1.5 bg-slate-900 hover:bg-slate-800 text-slate-200 font-mono text-[11px] rounded-lg border border-slate-800 hover:border-slate-700 transition-all flex items-center gap-1.5 cursor-pointer"
                  >
                    <Camera className="w-3.5 h-3.5 text-cyan-400" />
                    <span>Snapshot Ref</span>
                  </button>
                  <div className="text-[9px] text-slate-500 mt-0.5 truncate max-w-[120px]">
                    {attempt.snapshotRef}
                  </div>
                </div>
              </div>
            </div>
          ))
        )}
      </div>

      {/* Snapshot Inspector Modal */}
      {inspectingAttempt && (
        <div className="fixed inset-0 z-50 bg-slate-950/80 backdrop-blur-sm flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl max-w-xl w-full p-6 shadow-2xl space-y-5 animate-fade-in relative">
            <button
              onClick={() => setInspectingAttempt(null)}
              className="absolute top-4 right-4 p-1 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-400 hover:text-white cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-2 border-b border-slate-800 pb-3">
              <Camera className="w-5 h-5 text-cyan-400" />
              <div>
                <h4 className="font-bold text-white text-base">Facial Recognition Unlock Snapshot</h4>
                <p className="text-xs text-slate-400 font-mono">{inspectingAttempt.snapshotRef}</p>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              {/* Snapshot Image with Bounding Box Effect */}
              <div className="relative bg-slate-950 rounded-xl overflow-hidden border border-slate-800 aspect-square flex items-center justify-center">
                <img
                  src={inspectingAttempt.snapshotUrl}
                  alt={inspectingAttempt.memberName}
                  className="w-full h-full object-cover filter contrast-110"
                />

                {/* Simulated Bounding Box */}
                <div className={`absolute inset-8 border-2 rounded-lg pointer-events-none flex items-start justify-between p-1.5 ${
                  inspectingAttempt.status === 'success' ? 'border-emerald-400/80' : 'border-red-500/80'
                }`}>
                  <span className={`text-[9px] font-mono font-bold px-1 rounded ${
                    inspectingAttempt.status === 'success' ? 'bg-emerald-500 text-slate-950' : 'bg-red-600 text-white'
                  }`}>
                    {inspectingAttempt.confidence}% MATCH
                  </span>
                  <Scan className={`w-4 h-4 ${
                    inspectingAttempt.status === 'success' ? 'text-emerald-400' : 'text-red-400'
                  }`} />
                </div>
              </div>

              {/* Inspection Metadata */}
              <div className="space-y-3 text-xs font-mono">
                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1.5">
                  <span className="text-[10px] text-slate-500 uppercase font-bold block">Target App</span>
                  <p className="font-bold text-slate-100 text-sm">{inspectingAttempt.appName}</p>
                  <p className="text-slate-400 text-[11px]">{inspectingAttempt.notes}</p>
                </div>

                <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 space-y-1.5 text-[11px]">
                  <div className="flex justify-between">
                    <span className="text-slate-400">Subject:</span>
                    <span className="text-slate-200 font-bold">{inspectingAttempt.memberName}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Result:</span>
                    <span className={inspectingAttempt.status === 'success' ? 'text-emerald-400 font-bold' : 'text-red-400 font-bold'}>
                      {inspectingAttempt.status.toUpperCase()}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Timestamp:</span>
                    <span className="text-slate-200">{inspectingAttempt.timestamp}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Device Terminal:</span>
                    <span className="text-cyan-400">{inspectingAttempt.deviceId}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Liveness Test:</span>
                    <span className={inspectingAttempt.livenessPassed ? 'text-emerald-400' : 'text-red-400'}>
                      {inspectingAttempt.livenessPassed ? 'PASSED (Micro-movement)' : 'FAILED (Static / Spoof)'}
                    </span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-400">Snapshot File:</span>
                    <span className="text-amber-300 truncate max-w-[130px]">{inspectingAttempt.snapshotRef}</span>
                  </div>
                </div>
              </div>
            </div>

            <div className="flex justify-end pt-2 border-t border-slate-800">
              <button
                onClick={() => setInspectingAttempt(null)}
                className="px-4 py-1.5 bg-slate-800 hover:bg-slate-700 text-slate-200 font-mono text-xs rounded-lg cursor-pointer"
              >
                Close Inspector
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export const SecurityAlertsView: React.FC<SecurityAlertsViewProps> = ({
  alerts,
  onClearAlerts,
  onSendTwilioTestSMS,
  onTriggerEmailPhoto
}) => {
  const [selectedAlert, setSelectedAlert] = useState<SecurityAlert | null>(alerts[0] || null);
  const [isSendingTwilio, setIsSendingTwilio] = useState<boolean>(false);
  const [isEmailing, setIsEmailing] = useState<boolean>(false);
  const [isSyncingS3, setIsSyncingS3] = useState<boolean>(false);

  const handleTwilioClick = () => {
    setIsSendingTwilio(true);
    setTimeout(() => {
      setIsSendingTwilio(false);
      onSendTwilioTestSMS();
      alert('Twilio SMS sent! Notification delivered: "KayBiT_Tracker Alert: Intruder detected at East Corridor Laptop Terminal. Motion_detected == True."');
    }, 1200);
  };

  const handleEmailClick = () => {
    setIsEmailing(true);
    setTimeout(() => {
      setIsEmailing(false);
      onTriggerEmailPhoto();
      alert('Windows Covert Photo Email Sent! Automatically emailed covert intruder snapshot directly to pre-selected institutional members.');
    }, 1400);
  };

  const handleS3SyncClick = () => {
    setIsSyncingS3(true);
    setTimeout(() => {
      setIsSyncingS3(false);
      alert('Dropbox / S3 Relay Sync Complete! All .avi video clips and covert PNG logs backed up to cloud bucket.');
    }, 1600);
  };

  return (
    <div className="space-y-6">
      {/* Title & Emergency Dispatch Actions */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-red-500 animate-pulse" />
            Security Incident Logs, Covert Captures & Alert Relay
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Captures photos without triggering camera light. Dispatches instant Twilio SMS and emails photos to institutional members.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleTwilioClick}
            disabled={isSendingTwilio}
            className="px-3.5 py-2 rounded-xl bg-amber-500/20 text-amber-300 border border-amber-500/30 font-semibold text-xs hover:bg-amber-500/30 transition-all flex items-center gap-2 cursor-pointer"
          >
            {isSendingTwilio ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Send className="w-3.5 h-3.5" />}
            Trigger Twilio SMS Alert
          </button>

          <button
            onClick={handleEmailClick}
            disabled={isEmailing}
            className="px-3.5 py-2 rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-semibold text-xs hover:bg-cyan-500/30 transition-all flex items-center gap-2 cursor-pointer"
          >
            {isEmailing ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <Mail className="w-3.5 h-3.5" />}
            Email Windows Photos
          </button>

          <button
            onClick={handleS3SyncClick}
            disabled={isSyncingS3}
            className="px-3.5 py-2 rounded-xl bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 font-semibold text-xs hover:bg-emerald-500/30 transition-all flex items-center gap-2 cursor-pointer"
          >
            {isSyncingS3 ? <RefreshCw className="w-3.5 h-3.5 animate-spin" /> : <CloudUpload className="w-3.5 h-3.5" />}
            Sync S3 / Dropbox
          </button>
        </div>
      </div>

      {/* NEW SUB-COMPONENT: Facial Recognition App Lock Access Tracker */}
      <AppUnlockTracker />

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Incident Alerts List */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col justify-between">
          <div>
            <div className="flex items-center justify-between border-b border-slate-800 pb-3 mb-4">
              <h3 className="font-bold text-white text-base">Alert History</h3>
              {alerts.length > 0 && (
                <button
                  onClick={onClearAlerts}
                  className="text-xs text-slate-400 hover:text-slate-200 cursor-pointer"
                >
                  Clear All
                </button>
              )}
            </div>

            <div className="space-y-3 max-h-[500px] overflow-y-auto pr-1">
              {alerts.length === 0 ? (
                <div className="text-center py-12 text-slate-500 space-y-2">
                  <ShieldCheck className="w-10 h-10 mx-auto text-emerald-500/60" />
                  <p className="text-sm font-semibold">No active intruder incidents</p>
                  <p className="text-xs">Perimeter security monitoring nominal.</p>
                </div>
              ) : (
                alerts.map((alertItem) => (
                  <div
                    key={alertItem.id}
                    onClick={() => setSelectedAlert(alertItem)}
                    className={`p-3.5 rounded-xl border text-xs cursor-pointer transition-all ${
                      selectedAlert?.id === alertItem.id
                        ? 'bg-red-500/10 border-red-500/40 text-red-200 shadow-md'
                        : 'bg-slate-950 border-slate-800 text-slate-300 hover:border-slate-700'
                    }`}
                  >
                    <div className="flex items-center justify-between font-bold mb-1">
                      <span className="capitalize flex items-center gap-1.5 text-slate-100">
                        <AlertTriangle className="w-3.5 h-3.5 text-red-400" />
                        {alertItem.eventType.replace('_', ' ')}
                      </span>
                      <span className="text-[10px] bg-red-500/20 text-red-300 px-1.5 py-0.5 rounded uppercase font-mono">
                        {alertItem.severity}
                      </span>
                    </div>

                    <p className="text-[11px] text-slate-400 line-clamp-2">{alertItem.details}</p>

                    <div className="flex items-center justify-between pt-2 border-t border-slate-800/60 mt-2 text-[10px] text-slate-500 font-mono">
                      <span>{alertItem.timestamp}</span>
                      <span>{alertItem.uploadedToCloud ? 'S3 Uploaded' : 'Local Storage'}</span>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        </div>

        {/* Selected Alert Details & Covert Snapshot Viewer */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-5">
          {selectedAlert ? (
            <>
              <div className="flex items-center justify-between border-b border-slate-800 pb-3">
                <div className="flex items-center gap-2">
                  <Camera className="w-5 h-5 text-cyan-400" />
                  <h3 className="font-bold text-white text-base">
                    Covert Photo Evidence & Incident Diagnostics
                  </h3>
                </div>
                <span className="font-mono text-xs text-slate-400">{selectedAlert.id}</span>
              </div>

              {/* Snapshot Image Container */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
                <div className="relative bg-slate-950 rounded-2xl border border-slate-800 overflow-hidden aspect-video md:aspect-square flex items-center justify-center">
                  {selectedAlert.snapshotUrl ? (
                    <img
                      src={selectedAlert.snapshotUrl}
                      alt="Intruder Snapshot"
                      className="w-full h-full object-cover filter contrast-110"
                    />
                  ) : (
                    <div className="text-center p-6 text-slate-500">
                      <Camera className="w-10 h-10 mx-auto text-slate-700 mb-2" />
                      <p className="text-xs">No Covert Photo Attachment</p>
                    </div>
                  )}

                  <div className="absolute top-3 left-3 bg-red-600/90 text-white font-mono text-[10px] px-2.5 py-1 rounded-md font-bold shadow-lg">
                    COVERT CAPTURE (NO LIGHT)
                  </div>
                </div>

                {/* Metadata & Dispatch Breakdown */}
                <div className="space-y-4 text-xs">
                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2">
                    <span className="text-[10px] uppercase font-bold tracking-wider text-slate-500">
                      Event Summary
                    </span>
                    <p className="font-bold text-slate-100 text-sm capitalize">
                      {selectedAlert.eventType.replace('_', ' ')}
                    </p>
                    <p className="text-slate-300 leading-relaxed">{selectedAlert.details}</p>
                  </div>

                  <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-2 font-mono">
                    <div className="flex justify-between">
                      <span className="text-slate-400">Timestamp:</span>
                      <span className="text-slate-200">{selectedAlert.timestamp}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Location:</span>
                      <span className="text-cyan-400">{selectedAlert.location}</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Twilio SMS Delivered:</span>
                      <span className="text-emerald-400">Yes (motion_detected == True)</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Windows Auto-Email:</span>
                      <span className="text-emerald-400">Sent to Admin</span>
                    </div>
                    <div className="flex justify-between">
                      <span className="text-slate-400">Dropbox / S3 Script:</span>
                      <span className={selectedAlert.uploadedToCloud ? 'text-emerald-400' : 'text-amber-400'}>
                        {selectedAlert.uploadedToCloud ? 'Uploaded (.avi)' : 'Pending Motion Stop'}
                      </span>
                    </div>
                  </div>
                </div>
              </div>
            </>
          ) : (
            <div className="text-center py-20 text-slate-500">
              <p>Select an incident alert from the left column to view covert snapshot evidence.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

