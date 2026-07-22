import React, { useState, useEffect } from 'react';
import { ShieldCheck, HardDrive, Cpu, Radio, Bell, AlertTriangle } from 'lucide-react';
import { SecurityAlert } from '../types';

interface HeaderProps {
  alertsCount: number;
  activeTabTitle: string;
  onOpenAlerts: () => void;
  recentAlert?: SecurityAlert;
}

export const Header: React.FC<HeaderProps> = ({
  alertsCount,
  activeTabTitle,
  onOpenAlerts,
  recentAlert
}) => {
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(now.toLocaleTimeString('en-US', { hour12: false, hour: '2-digit', minute: '2-digit', second: '2-digit' }));
    };
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="bg-slate-900 border-b border-slate-800 px-4 py-3 text-slate-100 flex flex-col md:flex-row md:items-center md:justify-between gap-3 sticky top-0 z-30 shadow-md">
      {/* Title & Status Badges */}
      <div className="flex items-center gap-3">
        <div>
          <h1 className="text-lg font-bold tracking-wide text-white flex items-center gap-2">
            <span>{activeTabTitle}</span>
          </h1>
          <p className="text-xs text-slate-400 flex items-center gap-2 mt-0.5">
            <span className="inline-flex items-center gap-1 text-emerald-400 font-medium">
              <span className="w-2 h-2 rounded-full bg-emerald-500 animate-pulse"></span>
              100% Offline Engine
            </span>
            <span className="text-slate-600">•</span>
            <span>SQLite Vectors Active</span>
            <span className="text-slate-600">•</span>
            <span>ML Kit + TFLite</span>
          </p>
        </div>
      </div>

      {/* System Status Indicators & Quick Actions */}
      <div className="flex items-center flex-wrap gap-2 text-xs">
        {/* Offline Engine Badge */}
        <div className="bg-slate-800/80 border border-slate-700/60 rounded-lg px-2.5 py-1.5 flex items-center gap-2">
          <Cpu className="w-3.5 h-3.5 text-cyan-400" />
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Local ML Engine</span>
            <span className="font-mono text-slate-200 text-[11px]">OpenCV / FaceNet</span>
          </div>
        </div>

        {/* Database Status */}
        <div className="bg-slate-800/80 border border-slate-700/60 rounded-lg px-2.5 py-1.5 flex items-center gap-2">
          <HardDrive className="w-3.5 h-3.5 text-amber-400" />
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">SQLite Storage</span>
            <span className="font-mono text-slate-200 text-[11px]">128-d Binary BLOBs</span>
          </div>
        </div>

        {/* Cloud Sync Relay Status */}
        <div className="bg-slate-800/80 border border-slate-700/60 rounded-lg px-2.5 py-1.5 flex items-center gap-2">
          <Radio className="w-3.5 h-3.5 text-emerald-400" />
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-wider text-slate-400 font-semibold">Dropbox / S3 Relay</span>
            <span className="font-mono text-emerald-300 text-[11px]">Auto-Upload Ready</span>
          </div>
        </div>

        {/* Live Clock */}
        <div className="bg-slate-800 border border-slate-700 rounded-lg px-3 py-1.5 text-center font-mono font-bold text-slate-200 text-xs tracking-wider">
          {time || '00:00:00'}
        </div>

        {/* Alerts Bell Button */}
        <button
          onClick={onOpenAlerts}
          className="relative bg-slate-800 hover:bg-slate-700 border border-slate-700 text-slate-200 rounded-lg p-2 transition-colors flex items-center justify-center cursor-pointer"
          title="Security Alerts Log"
        >
          <Bell className="w-4 h-4 text-slate-300" />
          {alertsCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center animate-bounce">
              {alertsCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
};
