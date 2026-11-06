import React from 'react';
import {
  Video,
  Clock,
  Users,
  Database,
  ShieldAlert,
  Smartphone,
  CreditCard,
  Settings,
  Activity,
  Camera
} from 'lucide-react';
import { NavigationTab } from '../types';

interface SidebarProps {
  activeTab: NavigationTab;
  onTabChange: (tab: NavigationTab) => void;
  unresolvedAlertsCount: number;
}

const DESKTOP_APP_ICON = '/src/assets/images/kbt_desktop_app_icon_1793931291362.jpg';

export const Sidebar: React.FC<SidebarProps> = ({
  activeTab,
  onTabChange,
  unresolvedAlertsCount
}) => {
  const navItems = [
    {
      id: 'live-matrix' as NavigationTab,
      label: 'Live Matrix Feed',
      icon: Video,
      description: 'Flask local video & recognition loop'
    },
    {
      id: 'biometric-health' as NavigationTab,
      label: 'Biometric Health',
      icon: Activity,
      description: 'D3 match confidence & drift analytics'
    },
    {
      id: 'kiosk' as NavigationTab,
      label: 'Biometric Clock Kiosk',
      icon: Clock,
      description: 'Liveness anti-buddy punching'
    },
    {
      id: 'members' as NavigationTab,
      label: 'Members & Vector DB',
      icon: Users,
      description: '128-d SQLite vector profiles'
    },
    {
      id: 'sqlite-db' as NavigationTab,
      label: 'SQLite Database Browser',
      icon: Database,
      description: 'Binary BLOBs, vectors & SQL console'
    },
    {
      id: 'security' as NavigationTab,
      label: 'Security & Alerts',
      icon: ShieldAlert,
      badge: unresolvedAlertsCount > 0 ? unresolvedAlertsCount : null,
      description: 'Covert intruder logs & S3 auto-upload'
    },
    {
      id: 'devices' as NavigationTab,
      label: 'Device & App Lock',
      icon: Smartphone,
      description: 'Knox lock, geofence & logs'
    },
    {
      id: 'expenses' as NavigationTab,
      label: 'Biometric Verification',
      icon: CreditCard,
      description: 'Expense card deployment checks'
    },
    {
      id: 'settings' as NavigationTab,
      label: 'System & ML Config',
      icon: Settings,
      description: 'Twilio, Dropbox/S3, TFLite weights'
    }
  ];

  return (
    <aside className="w-full lg:w-72 theme-surface border-r theme-border flex flex-col shrink-0 lg:min-h-screen">
      {/* Brand & Desktop App Icon Header */}
      <div className="p-4 border-b theme-border flex items-center gap-3">
        <div className="w-10 h-10 bg-zinc-950 p-1.5 mask-squircle flex items-center justify-center shrink-0 border border-lime-400/25">
          <img
            src={DESKTOP_APP_ICON}
            alt="KayBiT_Tracker Desktop Application Icon"
            referrerPolicy="no-referrer"
            className="w-7 h-7 object-contain rounded"
          />
        </div>
        <div className="min-w-0">
          <div className="flex items-center gap-2">
            <h2 className="font-extrabold theme-text-primary text-base tracking-wide truncate">
              KayBiT_Tracker
            </h2>
          </div>
          <p className="text-xs theme-text-muted leading-tight truncate">
            Biometric Surveillance &amp; Clock
          </p>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        <div className="px-3 py-1.5 text-[11px] font-semibold tracking-wider theme-text-muted">
          Core Operations
        </div>

        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onTabChange(item.id)}
              className={`w-full flex items-start gap-3 px-3 py-2.5 theme-btn transition-all text-left cursor-pointer group border ${
                isActive
                  ? 'theme-accent-soft font-medium shadow-sm'
                  : 'theme-text-secondary border-transparent hover:bg-[var(--bg-surface-elevated)]'
              }`}
            >
              <Icon
                className={`w-5 h-5 mt-0.5 shrink-0 transition-colors ${
                  isActive ? 'theme-accent-text' : 'theme-text-muted group-hover:theme-text-primary'
                }`}
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between gap-2">
                  <span
                    className={`text-sm font-semibold truncate ${
                      isActive ? 'theme-accent-text' : 'theme-text-primary'
                    }`}
                  >
                    {item.label}
                  </span>
                  {item.badge && (
                    <span className="ml-1 bg-red-500 text-white text-[10px] font-bold px-2 py-0.5 rounded-full tabular-nums">
                      {item.badge}
                    </span>
                  )}
                </div>
                <p className="text-[11px] theme-text-muted truncate mt-0.5">{item.description}</p>
              </div>
            </button>
          );
        })}
      </nav>

      {/* Hardware & Offline Engine Status Card */}
      <div className="p-3 border-t theme-border">
        <div className="theme-surface-elevated theme-btn p-3 border theme-border text-xs space-y-2">
          <div className="flex items-center justify-between theme-text-primary">
            <span className="font-semibold flex items-center gap-1.5">
              <Camera className="w-3.5 h-3.5 text-emerald-500" />
              Covert Service
            </span>
            <span className="text-[11px] font-mono theme-accent-text">ARM / x86</span>
          </div>
          <p className="text-[11px] theme-text-muted leading-normal">
            Direct camera hardware hook enabled without visual viewfinder.
          </p>
          <div className="pt-1.5 border-t theme-border flex items-center justify-between text-[11px] theme-text-muted font-mono">
            <span>
              RAM Lock: <strong className="text-emerald-500">Locked</strong>
            </span>
            <span>
              SMS Alert: <strong className="theme-accent-text">Ready</strong>
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
};
