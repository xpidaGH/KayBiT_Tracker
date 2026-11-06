import React, { useState, useEffect } from 'react';
import { HardDrive, Cpu, Radio, Bell, Palette } from 'lucide-react';
import { SecurityAlert } from '../types';

interface HeaderProps {
  alertsCount: number;
  activeTabTitle: string;
  onOpenAlerts: () => void;
  onOpenThemeSettings: () => void;
  recentAlert?: SecurityAlert;
}

const WEB_HEADER_LOGO = '/src/assets/images/kbt_web_header_logo_1793931292308.jpg';
const MOBILE_BRAND_LOGO = '/src/assets/images/kbt_mobile_brand_logo_1793931291836.jpg';

export const Header: React.FC<HeaderProps> = ({
  alertsCount,
  activeTabTitle,
  onOpenAlerts,
  onOpenThemeSettings
}) => {
  const [time, setTime] = useState<string>('');

  useEffect(() => {
    const update = () => {
      const now = new Date();
      setTime(
        now.toLocaleTimeString('en-US', {
          hour12: false,
          hour: '2-digit',
          minute: '2-digit',
          second: '2-digit'
        })
      );
    };
    update();
    const timer = setInterval(update, 1000);
    return () => clearInterval(timer);
  }, []);

  return (
    <header className="theme-surface border-b theme-border px-4 py-3 flex flex-col md:flex-row md:items-center md:justify-between gap-3 sticky top-0 z-30 shadow-sm">
      {/* Title & Platform Brand Logo */}
      <div className="flex items-center gap-3 min-w-0">
        {/* Mobile App Bar Logo (< md) */}
        <div className="md:hidden w-8 h-8 bg-zinc-950 p-1 mask-squircle flex items-center justify-center shrink-0 border border-lime-400/25">
          <img
            src={MOBILE_BRAND_LOGO}
            alt="KBT Mobile App Logo"
            referrerPolicy="no-referrer"
            className="w-6 h-6 object-contain mask-squircle"
          />
        </div>

        {/* Web Header Bar Logo (>= md) */}
        <div className="hidden md:flex w-9 h-9 bg-zinc-950 p-1 mask-squircle items-center justify-center shrink-0 border border-lime-400/25">
          <img
            src={WEB_HEADER_LOGO}
            alt="KBT Web Header Logo"
            referrerPolicy="no-referrer"
            className="w-7 h-7 object-contain mask-squircle"
          />
        </div>

        <div className="min-w-0">
          <h1 className="text-base sm:text-lg font-bold tracking-wide theme-text-primary truncate">
            {activeTabTitle}
          </h1>
          <p className="text-xs theme-text-muted flex items-center gap-2 mt-0.5 truncate">
            <span className="font-medium text-emerald-500">100% Offline Engine</span>
            <span aria-hidden="true">·</span>
            <span>SQLite Vectors Active</span>
            <span aria-hidden="true">·</span>
            <span>ML Kit + TFLite</span>
          </p>
        </div>
      </div>

      {/* System Status Indicators & Quick Actions */}
      <div className="flex items-center flex-wrap gap-2 text-xs shrink-0">
        {/* Offline Engine Badge */}
        <div className="hidden xl:flex theme-surface-elevated border theme-border theme-btn px-2.5 py-1.5 items-center gap-2">
          <Cpu className="w-3.5 h-3.5 theme-accent-text" />
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-wider theme-text-muted font-semibold">
              Local ML Engine
            </span>
            <span className="font-mono theme-text-primary text-[11px]">OpenCV / FaceNet</span>
          </div>
        </div>

        {/* Database Status */}
        <div className="hidden xl:flex theme-surface-elevated border theme-border theme-btn px-2.5 py-1.5 items-center gap-2">
          <HardDrive className="w-3.5 h-3.5 text-amber-500" />
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-wider theme-text-muted font-semibold">
              SQLite Storage
            </span>
            <span className="font-mono theme-text-primary text-[11px]">128-d Binary BLOBs</span>
          </div>
        </div>

        {/* Cloud Sync Relay Status */}
        <div className="hidden 2xl:flex theme-surface-elevated border theme-border theme-btn px-2.5 py-1.5 items-center gap-2">
          <Radio className="w-3.5 h-3.5 text-emerald-500" />
          <div className="flex flex-col">
            <span className="text-[10px] uppercase tracking-wider theme-text-muted font-semibold">
              Dropbox / S3 Relay
            </span>
            <span className="font-mono text-emerald-500 text-[11px]">Auto-Upload Ready</span>
          </div>
        </div>

        {/* Live Clock */}
        <div className="theme-surface-elevated border theme-border theme-btn px-3 py-1.5 text-center font-mono tabular-nums font-bold theme-text-primary text-xs tracking-wider">
          {time || '00:00:00'}
        </div>

        {/* Theme Settings Button */}
        <button
          type="button"
          onClick={onOpenThemeSettings}
          className="theme-accent-soft border theme-btn px-3 py-2 font-semibold transition-opacity hover:opacity-85 flex items-center gap-1.5 cursor-pointer whitespace-nowrap shrink-0"
          title="Open Theme Settings"
        >
          <Palette className="w-4 h-4 shrink-0" />
          <span>Theme Settings</span>
        </button>

        {/* Alerts Bell Button */}
        <button
          type="button"
          onClick={onOpenAlerts}
          className="relative theme-surface-elevated hover:opacity-85 border theme-border theme-text-primary theme-btn p-2 transition-opacity flex items-center justify-center cursor-pointer shrink-0"
          title="Security Alerts Log"
          aria-label="Security Alerts Log"
        >
          <Bell className="w-4 h-4 theme-text-secondary" />
          {alertsCount > 0 && (
            <span className="absolute -top-1 -right-1 bg-red-500 text-white text-[10px] font-bold w-4 h-4 rounded-full flex items-center justify-center tabular-nums">
              {alertsCount}
            </span>
          )}
        </button>
      </div>
    </header>
  );
};
