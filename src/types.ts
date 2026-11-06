export type NavigationTab = 
  | 'live-matrix'
  | 'biometric-health'
  | 'kiosk'
  | 'members'
  | 'sqlite-db'
  | 'security'
  | 'devices'
  | 'expenses'
  | 'settings';

export type ThemeId =
  | 'editorial'
  | 'technical'
  | 'warm'
  | 'elegant-dark'
  | 'vibrant';

export interface Member {
  id: string;
  name: string;
  role: string;
  department: string;
  photoUrl: string;
  enrolledAt: string;
  vectorId: string;
  vectorPreview: number[]; // 128-dimensional vector slice representation
  status: 'active' | 'suspended' | 'on_leave';
  appLockPermissions: string[];
}

export interface AttendanceLog {
  id: string;
  memberId: string;
  memberName: string;
  department: string;
  timestamp: string;
  type: 'clock_in' | 'clock_out';
  confidence: number;
  livenessPassed: boolean;
  location: string;
}

export interface AppUnlockAttempt {
  id: string;
  appName: string;
  appIcon?: string;
  memberName: string;
  memberId?: string;
  timestamp: string;
  status: 'success' | 'failed';
  confidence: number;
  livenessPassed: boolean;
  snapshotUrl: string;
  snapshotRef: string;
  deviceId: string;
  notes: string;
}

export interface SecurityAlert {
  id: string;
  timestamp: string;
  eventType: 'intruder_detected' | 'unauthorized_app_access' | 'geofence_breach' | 'motion_stop';
  severity: 'low' | 'medium' | 'high' | 'critical';
  snapshotUrl?: string;
  location: string;
  details: string;
  notified: boolean;
  uploadedToCloud: boolean;
}

export interface DeviceStatus {
  id: string;
  deviceName: string;
  assignedMember: string;
  os: 'Android' | 'Windows';
  batteryStatus: string;
  batteryOptimizationLocked: boolean;
  gpsCoordinates: { lat: number; lng: number; address: string };
  geofenceStatus: 'inside' | 'outside';
  lastActivity: string;
  activeAppLocks: number;
  recentLogs: { type: string; timestamp: string; note: string }[];
}

export interface ExpenseRequest {
  id: string;
  employeeName: string;
  amount: number;
  merchant: string;
  category: string;
  timestamp: string;
  status: 'pending_biometric' | 'verified' | 'rejected';
  biometricMatchConfidence?: number;
}
