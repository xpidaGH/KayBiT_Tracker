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
  Shield,
  Activity,
  Lock,
  Camera
} from 'lucide-react';
import { NavigationTab } from '../types';

interface SidebarProps {
  activeTab: NavigationTab;
  onTabChange: (tab: NavigationTab) => void;
  unresolvedAlertsCount: number;
}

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
    <aside className="w-full lg:w-72 bg-slate-900 border-r border-slate-800 flex flex-col shrink-0 text-slate-300 min-h-screen">
      {/* Brand & App Title Header */}
      <div className="p-4 border-b border-slate-800 flex items-center gap-3">
        <div className="w-10 h-10 rounded-xl bg-gradient-to-tr from-cyan-600 to-emerald-500 p-0.5 shadow-lg shadow-cyan-950 flex items-center justify-center shrink-0">
          <div className="w-full h-full bg-slate-950 rounded-[10px] flex items-center justify-center">
            <Shield className="w-5 h-5 text-cyan-400" />
          </div>
        </div>
        <div>
          <div className="flex items-center gap-1.5">
            <h2 className="font-extrabold text-white text-base tracking-wide">KayBiT_Tracker</h2>
            <span className="text-[10px] bg-cyan-500/20 text-cyan-300 px-1.5 py-0.5 rounded border border-cyan-500/30 font-semibold uppercase">
              v2.4
            </span>
          </div>
          <p className="text-xs text-slate-400 leading-tight">Biometric Surveillance & Clock</p>
        </div>
      </div>

      {/* Navigation Links */}
      <nav className="flex-1 p-3 space-y-1 overflow-y-auto">
        <div className="px-3 py-1.5 text-[10px] font-bold tracking-wider text-slate-500 uppercase">
          Core Operations
        </div>

        {navItems.map((item) => {
          const Icon = item.icon;
          const isActive = activeTab === item.id;
          return (
            <button
              key={item.id}
              onClick={() => onTabChange(item.id)}
              className={`w-full flex items-start gap-3 px-3 py-2.5 rounded-xl transition-all text-left cursor-pointer group ${
                isActive
                  ? 'bg-cyan-500/10 text-cyan-300 border border-cyan-500/30 font-medium shadow-sm'
                  : 'text-slate-400 hover:text-slate-200 hover:bg-slate-800/60 border border-transparent'
              }`}
            >
              <Icon
                className={`w-5 h-5 mt-0.5 shrink-0 transition-colors ${
                  isActive ? 'text-cyan-400' : 'text-slate-400 group-hover:text-slate-200'
                }`}
              />
              <div className="flex-1 min-w-0">
                <div className="flex items-center justify-between">
                  <span className={`text-sm font-semibold truncate ${isActive ? 'text-cyan-200' : 'text-slate-200'}`}>
                    {item.label}
                  </span>
                  {item.badge && (
                    <span className="ml-2 bg-red-500/90 text-white text-[10px] font-bold px-2 py-0.5 rounded-full">
                      {item.badge}
                    </span>
                  )}
                </div>
                <p className="text-[11px] text-slate-400 truncate mt-0.5">{item.description}</p>
              </div>
            </button>
          );
        })}
      </nav>

      {/* Hardware & Offline Engine Status Card */}
      <div className="p-3 border-t border-slate-800/80 bg-slate-950/60">
        <div className="bg-slate-900/90 rounded-xl p-3 border border-slate-800 text-xs space-y-2">
          <div className="flex items-center justify-between text-slate-300">
            <span className="font-semibold text-slate-200 flex items-center gap-1.5">
              <Camera className="w-3.5 h-3.5 text-emerald-400" />
              Covert Service
            </span>
            <span className="text-[10px] bg-emerald-500/20 text-emerald-300 px-1.5 py-0.5 rounded font-mono">
              ARM / x86
            </span>
          </div>
          <p className="text-[11px] text-slate-400 leading-normal">
            Direct camera hardware hook enabled without visual viewfinder.
          </p>
          <div className="pt-1 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-400 font-mono">
            <span>RAM Lock: <strong className="text-emerald-400">Locked</strong></span>
            <span>SMS Alert: <strong className="text-cyan-400">Ready</strong></span>
          </div>
        </div>
      </div>
    </aside>
  );
};
