import React, { useState, useEffect } from 'react';
import {
  NavigationTab,
  ThemeId,
  Member,
  AttendanceLog,
  SecurityAlert,
  DeviceStatus,
  ExpenseRequest
} from './types';
import {
  INITIAL_MEMBERS,
  INITIAL_ATTENDANCE_LOGS,
  INITIAL_SECURITY_ALERTS,
  INITIAL_DEVICES,
  INITIAL_EXPENSES
} from './data/mockData';
import { Sidebar } from './components/Sidebar';
import { Header } from './components/Header';
import { LiveMatrixView } from './components/LiveMatrixView';
import { BiometricHealthView } from './components/BiometricHealthView';
import { KioskClockView } from './components/KioskClockView';
import { MembersView } from './components/MembersView';
import { SqliteDbView } from './components/SqliteDbView';
import { SecurityAlertsView } from './components/SecurityAlertsView';
import { DevicesView } from './components/DevicesView';
import { ExpenseView } from './components/ExpenseView';
import { SettingsView } from './components/SettingsView';
import { ThemeSettingsModal } from './components/ThemeSettingsModal';

const THEME_STORAGE_KEY = 'kaybit_theme';

export default function App() {
  const [activeTab, setActiveTab] = useState<NavigationTab>('live-matrix');
  const [theme, setTheme] = useState<ThemeId>(() => {
    try {
      const saved = localStorage.getItem(THEME_STORAGE_KEY) as ThemeId | null;
      return saved || 'elegant-dark';
    } catch {
      return 'elegant-dark';
    }
  });
  const [isThemeModalOpen, setIsThemeModalOpen] = useState<boolean>(false);

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
    try {
      localStorage.setItem(THEME_STORAGE_KEY, theme);
    } catch {
      // Ignore storage quota errors
    }
  }, [theme]);

  const handleSelectTheme = (nextTheme: ThemeId) => {
    setTheme(nextTheme);
    setIsThemeModalOpen(false);
  };

  // Application Global State
  const [members, setMembers] = useState<Member[]>(INITIAL_MEMBERS);
  const [attendanceLogs, setAttendanceLogs] = useState<AttendanceLog[]>(INITIAL_ATTENDANCE_LOGS);
  const [alerts, setAlerts] = useState<SecurityAlert[]>(INITIAL_SECURITY_ALERTS);
  const [devices, setDevices] = useState<DeviceStatus[]>(INITIAL_DEVICES);
  const [expenses, setExpenses] = useState<ExpenseRequest[]>(INITIAL_EXPENSES);

  // Tab Title Mapper
  const tabTitles: Record<NavigationTab, string> = {
    'live-matrix': 'Flask Webcam Matrix Stream & Real-time Matching',
    'biometric-health': 'Biometric Health & Long-Term Drift Analytics',
    'kiosk': 'Biometric Work Hours Clock-In Kiosk',
    'members': 'Institutional Members & 128-d Vector Database',
    'sqlite-db': 'SQLite Vector Database Browser & BLOB Inspector',
    'security': 'Security Incident Logs & Covert Photo Evidence',
    'devices': 'Device Status, RAM Lock & Biometric App Lock',
    'expenses': 'Corporate Expense Biometric Verification',
    'settings': 'System Settings, Twilio SMS & Cloud S3 Pipeline'
  };

  // Handlers
  const handleTriggerIntruderAlert = (newAlertData: Omit<SecurityAlert, 'id'>) => {
    const alertItem: SecurityAlert = {
      ...newAlertData,
      id: `ALT-${Math.floor(1000 + Math.random() * 9000)}`
    };
    setAlerts((prev) => [alertItem, ...prev]);
  };

  const handleClockIn = (newLogData: Omit<AttendanceLog, 'id'>) => {
    const logItem: AttendanceLog = {
      ...newLogData,
      id: `ATT-${Math.floor(1000 + Math.random() * 9000)}`
    };
    setAttendanceLogs((prev) => [logItem, ...prev]);
  };

  const handleAddMember = (newMember: Member) => {
    setMembers((prev) => [newMember, ...prev]);
  };

  const handleDeleteMember = (memberId: string) => {
    setMembers((prev) => prev.filter((m) => m.id !== memberId));
  };

  const handleClearAlerts = () => {
    setAlerts([]);
  };

  const handleSendTwilioTestSMS = () => {
    const alertItem: SecurityAlert = {
      id: `ALT-${Math.floor(1000 + Math.random() * 9000)}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      eventType: 'motion_stop',
      severity: 'high',
      location: 'Perimeter West Workstation',
      details:
        'Twilio SMS Notification sent: motion_detected == True. Text dispatched to +1 (555) 019-2831.',
      notified: true,
      uploadedToCloud: true
    };
    setAlerts((prev) => [alertItem, ...prev]);
  };

  const handleTriggerEmailPhoto = () => {
    const alertItem: SecurityAlert = {
      id: `ALT-${Math.floor(1000 + Math.random() * 9000)}`,
      timestamp: new Date().toISOString().replace('T', ' ').substring(0, 19),
      eventType: 'unauthorized_app_access',
      severity: 'critical',
      snapshotUrl:
        'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
      location: 'Windows Field Workstation Alpha',
      details:
        'Covert Windows webcam snapshot taken (no camera light) and automatically emailed to institutional admins.',
      notified: true,
      uploadedToCloud: true
    };
    setAlerts((prev) => [alertItem, ...prev]);
  };

  const handleToggleBatteryLock = (deviceId: string) => {
    setDevices((prev) =>
      prev.map((d) => {
        if (d.id === deviceId) {
          return { ...d, batteryOptimizationLocked: !d.batteryOptimizationLocked };
        }
        return d;
      })
    );
  };

  const handleVerifyExpense = (expenseId: string, confidence: number) => {
    setExpenses((prev) =>
      prev.map((exp) => {
        if (exp.id === expenseId) {
          return {
            ...exp,
            status: 'verified',
            biometricMatchConfidence: confidence
          };
        }
        return exp;
      })
    );
  };

  return (
    <div className="min-h-screen theme-canvas flex flex-col lg:flex-row antialiased selection:bg-[var(--accent-primary)] selection:text-white">
      {/* Sidebar Navigation */}
      <Sidebar
        activeTab={activeTab}
        onTabChange={(tab) => setActiveTab(tab)}
        unresolvedAlertsCount={alerts.length}
      />

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col min-w-0">
        <Header
          alertsCount={alerts.length}
          activeTabTitle={tabTitles[activeTab]}
          onOpenAlerts={() => setActiveTab('security')}
          onOpenThemeSettings={() => setIsThemeModalOpen(true)}
          recentAlert={alerts[0]}
        />

        <main className="flex-1 p-4 sm:p-6 lg:p-8 max-w-7xl w-full mx-auto space-y-6">
          {activeTab === 'live-matrix' && (
            <LiveMatrixView
              members={members}
              onTriggerIntruderAlert={handleTriggerIntruderAlert}
            />
          )}

          {activeTab === 'biometric-health' && <BiometricHealthView members={members} />}

          {activeTab === 'kiosk' && (
            <KioskClockView
              members={members}
              attendanceLogs={attendanceLogs}
              onClockIn={handleClockIn}
            />
          )}

          {activeTab === 'members' && (
            <MembersView
              members={members}
              onAddMember={handleAddMember}
              onDeleteMember={handleDeleteMember}
            />
          )}

          {activeTab === 'sqlite-db' && (
            <SqliteDbView
              members={members}
              attendanceLogs={attendanceLogs}
              alerts={alerts}
            />
          )}

          {activeTab === 'security' && (
            <SecurityAlertsView
              alerts={alerts}
              onClearAlerts={handleClearAlerts}
              onSendTwilioTestSMS={handleSendTwilioTestSMS}
              onTriggerEmailPhoto={handleTriggerEmailPhoto}
            />
          )}

          {activeTab === 'devices' && (
            <DevicesView
              devices={devices}
              onToggleBatteryLock={handleToggleBatteryLock}
            />
          )}

          {activeTab === 'expenses' && (
            <ExpenseView
              expenses={expenses}
              onVerifyExpense={handleVerifyExpense}
            />
          )}

          {activeTab === 'settings' && <SettingsView />}
        </main>
      </div>

      {/* Theme Settings Modal */}
      <ThemeSettingsModal
        isOpen={isThemeModalOpen}
        currentTheme={theme}
        onSelectTheme={handleSelectTheme}
        onClose={() => setIsThemeModalOpen(false)}
      />
    </div>
  );
}
