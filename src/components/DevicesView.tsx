import React, { useState } from 'react';
import { 
  Smartphone, 
  Lock, 
  MapPin, 
  Battery, 
  ShieldCheck, 
  Eye, 
  Cpu, 
  Activity, 
  RefreshCw,
  Sliders,
  CheckCircle2,
  AlertOctagon
} from 'lucide-react';
import { DeviceStatus } from '../types';

interface DevicesViewProps {
  devices: DeviceStatus[];
  onToggleBatteryLock: (id: string) => void;
}

export const DevicesView: React.FC<DevicesViewProps> = ({
  devices,
  onToggleBatteryLock
}) => {
  const [selectedDeviceId, setSelectedDeviceId] = useState<string>('DEV-02');
  const [lockedApps, setLockedApps] = useState<{ [key: string]: boolean }>({
    WhatsApp: true,
    Facebook: true,
    Snapchat: true,
    Gallery: true,
    BrowserHistory: true
  });

  const activeDevice = devices.find(d => d.id === selectedDeviceId) || devices[0];

  const handleToggleAppLock = (appName: string) => {
    setLockedApps(prev => ({
      ...prev,
      [appName]: !prev[appName]
    }));
  };

  return (
    <div className="space-y-6">
      {/* Title & Knox/OS Memory Lock Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Smartphone className="w-5 h-5 text-cyan-400" />
            Institutional Devices, Battery Memory Lock & App Lock Controls
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Locks background services into memory to counter aggressive OS battery savers (Samsung, Xiaomi, OnePlus). Enables biometric facial app locking.
          </p>
        </div>

        <div className="inline-flex items-center gap-2 bg-emerald-500/10 border border-emerald-500/30 text-emerald-300 text-xs px-3 py-1.5 rounded-xl font-mono">
          <ShieldCheck className="w-4 h-4 text-emerald-400" />
          Foreground Service Memory Locked
        </div>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Device Selection & Hardware Diagnostics */}
        <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl space-y-4">
          <h3 className="font-bold text-white text-base border-b border-slate-800 pb-3">
            Monitored Device Hardware
          </h3>

          <div className="space-y-3">
            {devices.map((device) => (
              <div
                key={device.id}
                onClick={() => setSelectedDeviceId(device.id)}
                className={`p-3.5 rounded-xl border text-xs cursor-pointer transition-all ${
                  selectedDeviceId === device.id
                    ? 'bg-cyan-500/10 border-cyan-500/40 text-cyan-200'
                    : 'bg-slate-950 border-slate-800 text-slate-400 hover:border-slate-700'
                }`}
              >
                <div className="flex items-center justify-between font-bold text-slate-100 mb-1">
                  <span>{device.deviceName}</span>
                  <span className="text-[10px] bg-slate-800 text-cyan-300 px-2 py-0.5 rounded font-mono">
                    {device.os}
                  </span>
                </div>

                <p className="text-slate-400 text-[11px]">Assigned: {device.assignedMember}</p>

                <div className="flex items-center justify-between pt-2 border-t border-slate-800/60 mt-2 text-[10px] font-mono">
                  <span className="text-emerald-400">{device.batteryStatus}</span>
                  <span className="text-slate-400">Geofence: {device.geofenceStatus}</span>
                </div>
              </div>
            ))}
          </div>

          {/* Memory Protection Toggle */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
            <div className="flex items-center justify-between">
              <span className="text-xs font-bold text-slate-200 flex items-center gap-1.5">
                <Battery className="w-4 h-4 text-amber-400" />
                Aggressive Battery Lock:
              </span>
              <button
                onClick={() => onToggleBatteryLock(activeDevice.id)}
                className={`px-2.5 py-1 rounded-lg text-xs font-bold cursor-pointer transition-colors ${
                  activeDevice.batteryOptimizationLocked
                    ? 'bg-emerald-500 text-slate-950'
                    : 'bg-slate-800 text-slate-400'
                }`}
              >
                {activeDevice.batteryOptimizationLocked ? 'LOCKED IN RAM' : 'UNLOCKED'}
              </button>
            </div>
            <p className="text-[11px] text-slate-400 leading-normal">
              Bypasses Doze Mode & battery optimizations on Samsung/Xiaomi/OnePlus devices to preserve camera services.
            </p>
          </div>
        </div>

        {/* Biometric App Locking & App Protection Matrix */}
        <div className="lg:col-span-2 bg-slate-900 border border-slate-800 rounded-2xl p-6 shadow-xl space-y-6">
          <div className="flex items-center justify-between border-b border-slate-800 pb-3">
            <div>
              <h3 className="font-bold text-white text-base flex items-center gap-2">
                <Lock className="w-4 h-4 text-cyan-400" />
                Biometric App-Lock & Privacy Protection Matrix
              </h3>
              <p className="text-xs text-slate-400 mt-0.5">
                Requires face scan verification or fallback PIN to open sensitive social apps or gallery photos.
              </p>
            </div>
          </div>

          {/* App Locks List */}
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
            {[
              { id: 'WhatsApp', label: 'WhatsApp Messenger', category: 'Social & Chat' },
              { id: 'Facebook', label: 'Facebook / Messenger', category: 'Social' },
              { id: 'Snapchat', label: 'Snapchat', category: 'Social Media' },
              { id: 'Gallery', label: 'Internal Photo Gallery', category: 'Media Storage' },
              { id: 'BrowserHistory', label: 'Browser History & Cookies', category: 'Web Activity' }
            ].map((app) => {
              const isLocked = lockedApps[app.id];
              return (
                <div
                  key={app.id}
                  className="bg-slate-950 border border-slate-800/80 rounded-xl p-3.5 flex items-center justify-between gap-3 hover:border-slate-700 transition-colors"
                >
                  <div>
                    <h4 className="font-bold text-slate-200 text-xs">{app.label}</h4>
                    <p className="text-[10px] text-slate-500">{app.category}</p>
                  </div>

                  <button
                    onClick={() => handleToggleAppLock(app.id)}
                    className={`px-3 py-1.5 rounded-lg font-bold text-xs flex items-center gap-1.5 transition-all cursor-pointer ${
                      isLocked
                        ? 'bg-cyan-500/20 text-cyan-300 border border-cyan-500/30'
                        : 'bg-slate-800 text-slate-400 border border-slate-700'
                    }`}
                  >
                    <Lock className="w-3 h-3" />
                    {isLocked ? 'Face Locked' : 'Unlocked'}
                  </button>
                </div>
              );
            })}
          </div>

          {/* GPS Tracking & Geofence Coordinates */}
          <div className="bg-slate-950 p-4 rounded-xl border border-slate-800 space-y-3">
            <h4 className="text-xs font-bold text-slate-200 uppercase tracking-wider flex items-center gap-2">
              <MapPin className="w-4 h-4 text-emerald-400" />
              Real-time GPS Tracking & Institutional Geofence
            </h4>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-xs font-mono">
              <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
                <span className="text-slate-500 text-[10px]">CURRENT COORDINATES:</span>
                <p className="text-slate-200 font-bold mt-1">
                  Lat: {activeDevice.gpsCoordinates.lat}, Lng: {activeDevice.gpsCoordinates.lng}
                </p>
                <p className="text-cyan-400 text-[11px] mt-0.5">{activeDevice.gpsCoordinates.address}</p>
              </div>

              <div className="bg-slate-900 p-3 rounded-lg border border-slate-800">
                <span className="text-slate-500 text-[10px]">GEOFENCE BOUNDARY STATUS:</span>
                <p className="text-emerald-400 font-bold mt-1 flex items-center gap-1.5">
                  <CheckCircle2 className="w-4 h-4" /> INSIDE PERIMETER (Radius 500m)
                </p>
                <p className="text-slate-400 text-[11px] mt-0.5">Last sync: {activeDevice.lastActivity}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};
