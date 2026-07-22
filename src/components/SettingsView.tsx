import React, { useState } from 'react';
import { 
  Settings, 
  Send, 
  CloudUpload, 
  Database, 
  Cpu, 
  Bell, 
  Terminal, 
  CheckCircle2, 
  RefreshCw,
  FileCode,
  ShieldCheck
} from 'lucide-react';

export const SettingsView: React.FC = () => {
  const [twilioPhone, setTwilioPhone] = useState<string>('+1 (555) 019-2831');
  const [twilioSid, setTwilioSid] = useState<string>('AC891029310239120391');
  const [s3BucketName, setS3BucketName] = useState<string>('kaybit-intruder-recordings-s3');
  const [dropboxKey, setDropboxKey] = useState<string>('dbid:AAAH1923091023910');
  const [eucThreshold, setEucThreshold] = useState<number>(0.6);
  const [savedSuccess, setSavedSuccess] = useState<boolean>(false);

  const handleSaveConfig = (e: React.FormEvent) => {
    e.preventDefault();
    setSavedSuccess(true);
    setTimeout(() => setSavedSuccess(false), 2500);
  };

  return (
    <div className="space-y-6">
      {/* Title Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Settings className="w-5 h-5 text-cyan-400" />
            System, Twilio SMS & Cloud S3 Pipeline Settings
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Configure Twilio Python SDK SMS dispatch credentials, Dropbox/S3 auto-upload scripts, and SQLite thresholds.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs px-3 py-1.5 rounded-xl font-mono">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          Offline Vector Core Loaded
        </div>
      </div>

      <form onSubmit={handleSaveConfig} className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Twilio SMS Dispatch Config */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <h3 className="font-bold text-white text-base border-b border-slate-800 pb-3 flex items-center gap-2">
            <Send className="w-4 h-4 text-amber-400" />
            Twilio Python SDK Alert Integration
          </h3>

          <div className="space-y-3 text-xs">
            <div>
              <label className="block text-slate-400 mb-1 font-semibold">Institutional Phone Number</label>
              <input
                type="text"
                value={twilioPhone}
                onChange={(e) => setTwilioPhone(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-200 focus:outline-none focus:border-cyan-500 font-mono"
              />
            </div>

            <div>
              <label className="block text-slate-400 mb-1 font-semibold">Twilio Account SID</label>
              <input
                type="text"
                value={twilioSid}
                onChange={(e) => setTwilioSid(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-200 focus:outline-none focus:border-cyan-500 font-mono"
              />
            </div>

            <div className="bg-slate-950 p-3 rounded-xl border border-slate-800 text-[11px] text-slate-400 font-mono space-y-1">
              <span className="text-slate-300 font-bold">Python Trigger Hook:</span>
              <p className="text-amber-300/90">
                if motion_detected == True:<br />
                &nbsp;&nbsp;twilio_client.messages.create(body="Intruder Motion Detected!", to=ADMIN_PHONE)
              </p>
            </div>
          </div>
        </div>

        {/* Dropbox / AWS S3 Relay Script Config */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-4">
          <h3 className="font-bold text-white text-base border-b border-slate-800 pb-3 flex items-center gap-2">
            <CloudUpload className="w-4 h-4 text-cyan-400" />
            Dropbox & AWS S3 Motion-Stop Upload Script
          </h3>

          <div className="space-y-3 text-xs">
            <div>
              <label className="block text-slate-400 mb-1 font-semibold">AWS S3 Target Bucket Name</label>
              <input
                type="text"
                value={s3BucketName}
                onChange={(e) => setS3BucketName(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-200 focus:outline-none focus:border-cyan-500 font-mono"
              />
            </div>

            <div>
              <label className="block text-slate-400 mb-1 font-semibold">Dropbox OAuth API Token</label>
              <input
                type="password"
                value={dropboxKey}
                onChange={(e) => setDropboxKey(e.target.value)}
                className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-200 focus:outline-none focus:border-cyan-500 font-mono"
              />
            </div>

            <div>
              <label className="block text-slate-400 mb-1 font-semibold">
                Euclidean Vector Match Threshold: <span className="text-cyan-400 font-mono">{eucThreshold}</span>
              </label>
              <input
                type="range"
                min="0.3"
                max="0.8"
                step="0.05"
                value={eucThreshold}
                onChange={(e) => setEucThreshold(parseFloat(e.target.value))}
                className="w-full accent-cyan-500 cursor-pointer"
              />
              <span className="text-[10px] text-slate-500">Lower values require tighter facial vector alignment.</span>
            </div>
          </div>
        </div>

        {/* Submit Button Bar */}
        <div className="lg:col-span-2 flex items-center justify-between bg-slate-900 border border-slate-800 rounded-2xl p-4 shadow-xl">
          <div className="text-xs text-slate-400">
            All parameters stored locally in <code className="text-cyan-300 font-mono">kaybit_config.json</code>
          </div>

          <div className="flex items-center gap-3">
            {savedSuccess && (
              <span className="text-emerald-400 font-bold text-xs flex items-center gap-1">
                <CheckCircle2 className="w-4 h-4" /> Settings Saved!
              </span>
            )}
            <button
              type="submit"
              className="px-5 py-2.5 bg-gradient-to-r from-cyan-600 to-emerald-600 hover:from-cyan-500 hover:to-emerald-500 text-white font-bold text-xs rounded-xl shadow-lg cursor-pointer transition-all"
            >
              Save Configuration
            </button>
          </div>
        </div>
      </form>
    </div>
  );
};
