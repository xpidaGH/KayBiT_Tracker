import React, { useState, useRef, useEffect } from 'react';
import { 
  Video, 
  Camera, 
  ShieldAlert, 
  CloudUpload, 
  Cpu, 
  Eye, 
  CheckCircle2, 
  XCircle, 
  RefreshCw,
  Zap,
  Play,
  Square,
  Volume2
} from 'lucide-react';
import { Member, SecurityAlert } from '../types';

interface LiveMatrixViewProps {
  members: Member[];
  onTriggerIntruderAlert: (alert: Omit<SecurityAlert, 'id'>) => void;
}

export const LiveMatrixView: React.FC<LiveMatrixViewProps> = ({
  members,
  onTriggerIntruderAlert
}) => {
  const [isStreaming, setIsStreaming] = useState<boolean>(true);
  const [selectedMemberId, setSelectedMemberId] = useState<string>('MEM-001');
  const [isSimulatingMotionStop, setIsSimulatingMotionStop] = useState<boolean>(false);
  const [lastDetectionTime, setLastDetectionTime] = useState<string>('Just now');
  const [recognitionConfidence, setRecognitionConfidence] = useState<number>(98.6);
  const [cameraMode, setCameraMode] = useState<'recognized' | 'intruder'>('recognized');
  const [flaskStreamUrl, setFlaskStreamUrl] = useState<string>('http://127.0.0.1:5000/video_feed');

  // Selected member object
  const activeMember = members.find(m => m.id === selectedMemberId) || members[0];

  const handleSimulateIntruderDetection = () => {
    setCameraMode('intruder');
    setRecognitionConfidence(31.2);
    
    // Trigger security intruder alert with covert photo capture
    onTriggerIntruderAlert({
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      eventType: 'intruder_detected',
      severity: 'high',
      snapshotUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
      location: 'Local Web Host Feed (0.0.0.0:5000)',
      details: 'Unrecognized profile: Euclidean distance check failed (> 0.6 threshold). Covert background image captured.',
      notified: true,
      uploadedToCloud: false
    });
  };

  const handleMotionStopAutoUpload = () => {
    setIsSimulatingMotionStop(true);
    setTimeout(() => {
      setIsSimulatingMotionStop(false);
      alert('Motion stop signal detected! Local video session stored as intruder_20260722_0644.avi and automatically uploaded to Dropbox / AWS S3 bucket script.');
    }, 1500);
  };

  return (
    <div className="space-y-6">
      {/* Top Banner & Control Bar */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col lg:flex-row lg:items-center justify-between gap-4">
        <div>
          <div className="flex items-center gap-2">
            <span className="w-2.5 h-2.5 rounded-full bg-emerald-500 animate-ping"></span>
            <h2 className="text-xl font-bold text-white flex items-center gap-2">
              Flask Local Webcam Matrix & Real-time Stream
            </h2>
          </div>
          <p className="text-xs text-slate-400 mt-1 max-w-2xl">
            Streams local camera via OpenCV (<code className="text-cyan-300 font-mono">cv2.VideoCapture(0)</code>) to a Flask matrix endpoint. Matches 128-d SQLite vector encodings via Euclidean distance checks completely offline.
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={() => setIsStreaming(!isStreaming)}
            className={`px-3.5 py-2 rounded-xl font-semibold text-xs flex items-center gap-2 transition-all cursor-pointer ${
              isStreaming 
                ? 'bg-amber-500/20 text-amber-300 border border-amber-500/30 hover:bg-amber-500/30' 
                : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30 hover:bg-emerald-500/30'
            }`}
          >
            {isStreaming ? <Square className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 fill-current" />}
            {isStreaming ? 'Pause Flask Stream' : 'Start Flask Feed'}
          </button>

          <button
            onClick={handleSimulateIntruderDetection}
            className="px-3.5 py-2 rounded-xl bg-red-500/20 text-red-300 border border-red-500/30 font-semibold text-xs hover:bg-red-500/30 transition-all flex items-center gap-2 cursor-pointer"
          >
            <ShieldAlert className="w-3.5 h-3.5" />
            Simulate Unrecognized Intruder
          </button>

          <button
            onClick={() => {
              setCameraMode('recognized');
              setRecognitionConfidence(98.8);
            }}
            className="px-3.5 py-2 rounded-xl bg-cyan-500/20 text-cyan-300 border border-cyan-500/30 font-semibold text-xs hover:bg-cyan-500/30 transition-all flex items-center gap-2 cursor-pointer"
          >
            <CheckCircle2 className="w-3.5 h-3.5" />
            Reset Member View
          </button>
        </div>
      </div>

      {/* Main Grid: Stream & Controls */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Webcam Live Canvas Container */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-4 flex flex-col justify-between min-h-[420px] relative overflow-hidden shadow-2xl">
          {/* Stream Overlay Status */}
          <div className="flex items-center justify-between z-10 bg-slate-950/80 backdrop-blur-md px-3.5 py-2 rounded-xl border border-slate-800">
            <div className="flex items-center gap-2 font-mono text-xs text-slate-300">
              <span className="w-2 h-2 rounded-full bg-emerald-400"></span>
              <span>URL: {flaskStreamUrl}</span>
            </div>
            <div className="flex items-center gap-3 text-xs font-mono">
              <span className="text-slate-400">FPS: <strong className="text-cyan-400">30.0</strong></span>
              <span className="text-slate-400">Resolution: <strong className="text-slate-200">1280x720</strong></span>
            </div>
          </div>

          {/* Video Feed Simulation Viewport */}
          <div className="my-4 relative rounded-xl overflow-hidden bg-slate-950 border border-slate-800/80 aspect-video flex items-center justify-center group">
            {isStreaming ? (
              <div className="relative w-full h-full">
                {/* Background image reflecting recognized member or intruder */}
                <img
                  src={cameraMode === 'recognized' ? activeMember.photoUrl : 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=800&q=80'}
                  alt="Live Webcam Feed"
                  className={`w-full h-full object-cover transition-opacity duration-300 ${cameraMode === 'intruder' ? 'filter contrast-125 saturate-50' : ''}`}
                />

                {/* Bounding Box Overlay for Face Recognition */}
                <div 
                  className={`absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-48 h-56 border-2 rounded-lg transition-all duration-300 flex flex-col justify-between p-2 shadow-2xl ${
                    cameraMode === 'recognized' 
                      ? 'border-emerald-400 bg-emerald-500/10 shadow-emerald-500/20' 
                      : 'border-red-500 bg-red-500/20 animate-pulse shadow-red-500/30'
                  }`}
                >
                  <div className="flex justify-between items-start">
                    <span className={`text-[10px] font-mono px-1.5 py-0.5 rounded font-bold uppercase tracking-wider ${
                      cameraMode === 'recognized' ? 'bg-emerald-500 text-slate-950' : 'bg-red-600 text-white'
                    }`}>
                      {cameraMode === 'recognized' ? 'MATCH CONFIRMED' : 'UNRECOGNIZED INTRUDER'}
                    </span>
                    <span className="text-[10px] font-mono text-white bg-slate-950/80 px-1 py-0.5 rounded">
                      Dist: {cameraMode === 'recognized' ? '0.18' : '0.74'}
                    </span>
                  </div>

                  {/* ML Kit Mesh Dots Overlay Visual Effect */}
                  <div className="grid grid-cols-4 gap-2 opacity-60 my-auto">
                    {Array.from({ length: 8 }).map((_, idx) => (
                      <div key={idx} className={`w-1.5 h-1.5 rounded-full mx-auto ${cameraMode === 'recognized' ? 'bg-cyan-300' : 'bg-red-400'}`}></div>
                    ))}
                  </div>

                  <div className="bg-slate-950/90 backdrop-blur-sm p-1.5 rounded border border-slate-800 text-[11px] font-mono leading-tight">
                    <p className="text-white font-bold truncate">
                      {cameraMode === 'recognized' ? activeMember.name : 'UNKNOWN SUBJECT'}
                    </p>
                    <p className={cameraMode === 'recognized' ? 'text-emerald-400' : 'text-red-400 font-bold'}>
                      {cameraMode === 'recognized' ? `Confidence: ${recognitionConfidence}%` : 'INTRUDER ALERT TRIGGERED'}
                    </p>
                  </div>
                </div>

                {/* Covert Photo Capture Floating Indicator */}
                {cameraMode === 'intruder' && (
                  <div className="absolute top-4 left-4 bg-red-600 text-white font-mono text-[10px] px-3 py-1.5 rounded-lg font-bold flex items-center gap-2 shadow-lg animate-bounce">
                    <Camera className="w-3.5 h-3.5" />
                    COVERT SNAPSHOT CAPTURED (NO FLASH)
                  </div>
                )}
              </div>
            ) : (
              <div className="text-center p-8 text-slate-500 space-y-2">
                <Video className="w-12 h-12 mx-auto text-slate-700" />
                <p className="text-sm font-semibold">Flask Live Stream Paused</p>
                <p className="text-xs">Click "Start Flask Feed" to re-initialize python camera loop.</p>
              </div>
            )}
          </div>

          {/* Motion Stop & S3 Recording Relay Bar */}
          <div className="bg-slate-950 p-3.5 rounded-xl border border-slate-800 flex flex-col sm:flex-row sm:items-center justify-between gap-3 text-xs">
            <div className="flex items-center gap-3">
              <div className="p-2 bg-cyan-500/10 text-cyan-400 rounded-lg">
                <CloudUpload className="w-4 h-4" />
              </div>
              <div>
                <p className="font-semibold text-slate-200">Auto .avi Cloud Sync (.avi Encoder)</p>
                <p className="text-[11px] text-slate-400">Uploads to Dropbox / AWS S3 as soon as intruder motion stops.</p>
              </div>
            </div>

            <button
              onClick={handleMotionStopAutoUpload}
              disabled={isSimulatingMotionStop}
              className="px-3.5 py-1.5 rounded-lg bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-medium text-xs transition-colors flex items-center gap-2 cursor-pointer self-start sm:self-auto"
            >
              {isSimulatingMotionStop ? (
                <>
                  <RefreshCw className="w-3.5 h-3.5 animate-spin text-cyan-400" />
                  Uploading .avi...
                </>
              ) : (
                'Trigger Motion Stop Sync'
              )}
            </button>
          </div>
        </div>

        {/* Member Selector & Recognition Details */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 space-y-5 flex flex-col justify-between shadow-xl">
          <div className="space-y-4">
            <h3 className="text-base font-bold text-white flex items-center gap-2 border-b border-slate-800 pb-3">
              <Cpu className="w-4 h-4 text-cyan-400" />
              Active Target & Vector Match
            </h3>

            {/* Select Target Profile */}
            <div>
              <label className="block text-xs font-semibold text-slate-400 mb-1.5">
                Simulate Recognized Member Profile
              </label>
              <select
                value={selectedMemberId}
                onChange={(e) => {
                  setSelectedMemberId(e.target.value);
                  setCameraMode('recognized');
                  setRecognitionConfidence(99.1);
                }}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl px-3 py-2 text-sm text-slate-200 focus:outline-none focus:border-cyan-500"
              >
                {members.map(m => (
                  <option key={m.id} value={m.id}>
                    {m.name} ({m.department})
                  </option>
                ))}
              </select>
            </div>

            {/* Active Member Bio Details */}
            <div className="bg-slate-950 rounded-xl p-3.5 border border-slate-800/80 space-y-3">
              <div className="flex items-center gap-3">
                <img
                  src={activeMember.photoUrl}
                  alt={activeMember.name}
                  className="w-12 h-12 rounded-xl object-cover border border-slate-700"
                />
                <div>
                  <h4 className="font-bold text-slate-100 text-sm">{activeMember.name}</h4>
                  <p className="text-xs text-slate-400">{activeMember.role}</p>
                  <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded font-mono mt-1 inline-block">
                    Vector ID: {activeMember.vectorId}
                  </span>
                </div>
              </div>

              {/* 128-Dimension SQLite Vector Preview */}
              <div>
                <div className="flex justify-between text-[11px] text-slate-400 mb-1">
                  <span>SQLite 128-d Vector (pickle BLOB):</span>
                  <span className="text-cyan-400 font-mono">Matched 0.18</span>
                </div>
                <div className="bg-slate-900 rounded-lg p-2 font-mono text-[10px] text-cyan-300/80 break-all leading-relaxed border border-slate-800/60">
                  [{activeMember.vectorPreview.join(', ')}, ...]
                </div>
              </div>
            </div>

            {/* Anti-Spoofing Status */}
            <div className="bg-slate-950/60 rounded-xl p-3 border border-slate-800 space-y-2">
              <div className="flex items-center justify-between text-xs font-semibold text-slate-300">
                <span>Anti-Spoofing Liveness:</span>
                <span className="text-emerald-400 flex items-center gap-1 font-mono text-[11px]">
                  <CheckCircle2 className="w-3.5 h-3.5" /> Passed
                </span>
              </div>
              <p className="text-[11px] text-slate-400 leading-snug">
                ML Kit Eye Blink & Head Pose + MiniFASNet TFLite texture verification active.
              </p>
            </div>
          </div>

          {/* Quick Script Execution Info */}
          <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-[11px] text-slate-400 space-y-1 font-mono">
            <div className="text-slate-300 font-bold">Python Engine Command:</div>
            <div className="text-cyan-300/90 bg-slate-900 p-2 rounded border border-slate-800 overflow-x-auto">
              python kaybit_matrix_stream.py --db sqlite_vectors.db --camera 0
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
