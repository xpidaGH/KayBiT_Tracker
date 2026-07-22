import { Member, AttendanceLog, SecurityAlert, DeviceStatus, ExpenseRequest } from '../types';

export const INITIAL_MEMBERS: Member[] = [
  {
    id: 'MEM-001',
    name: 'Dr. Sarah Jenkins',
    role: 'Chief Security Officer',
    department: 'Administration',
    photoUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=300&q=80',
    enrolledAt: '2026-01-15 09:00',
    vectorId: 'VEC-9921',
    vectorPreview: [-0.042, 0.118, 0.231, -0.098, 0.054, -0.112, 0.301, 0.009],
    status: 'active',
    appLockPermissions: ['Financial Portal', 'Admin Console', 'Security Feeds']
  },
  {
    id: 'MEM-002',
    name: 'Marcus Vance',
    role: 'Lead Systems Architect',
    department: 'Engineering',
    photoUrl: 'https://images.unsplash.com/photo-1560250097-0b93528c311a?auto=format&fit=crop&w=300&q=80',
    enrolledAt: '2026-02-01 10:30',
    vectorId: 'VEC-4412',
    vectorPreview: [0.121, -0.056, 0.189, 0.043, -0.210, 0.088, -0.012, 0.155],
    status: 'active',
    appLockPermissions: ['Server Logs', 'Code Repositories']
  },
  {
    id: 'MEM-003',
    name: 'Elena Rostova',
    role: 'Operations Director',
    department: 'Logistics',
    photoUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=300&q=80',
    enrolledAt: '2026-03-10 14:15',
    vectorId: 'VEC-8831',
    vectorPreview: [-0.150, 0.090, -0.045, 0.220, 0.015, -0.190, 0.110, -0.030],
    status: 'active',
    appLockPermissions: ['Inventory Vault', 'Corporate Cards']
  }
];

export const INITIAL_ATTENDANCE_LOGS: AttendanceLog[] = [
  {
    id: 'ATT-8901',
    memberId: 'MEM-001',
    memberName: 'Dr. Sarah Jenkins',
    department: 'Administration',
    timestamp: '2026-07-22 08:30:12',
    type: 'clock_in',
    confidence: 99.4,
    livenessPassed: true,
    location: 'Main Gate Terminal 1'
  },
  {
    id: 'ATT-8902',
    memberId: 'MEM-002',
    memberName: 'Marcus Vance',
    department: 'Engineering',
    timestamp: '2026-07-22 08:45:04',
    type: 'clock_in',
    confidence: 98.7,
    livenessPassed: true,
    location: 'Research Wing Kiosk'
  },
  {
    id: 'ATT-8903',
    memberId: 'MEM-003',
    memberName: 'Elena Rostova',
    department: 'Logistics',
    timestamp: '2026-07-22 09:02:41',
    type: 'clock_in',
    confidence: 99.1,
    livenessPassed: true,
    location: 'Logistics Center Hub'
  }
];

export const INITIAL_SECURITY_ALERTS: SecurityAlert[] = [
  {
    id: 'ALT-1092',
    timestamp: '2026-07-22 06:12:00',
    eventType: 'intruder_detected',
    severity: 'high',
    snapshotUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=300&q=80',
    location: 'East Corridor Laptop Terminal',
    details: 'Unrecognized facial vector detected. Covert image captured in background service.',
    notified: true,
    uploadedToCloud: true
  },
  {
    id: 'ALT-1093',
    timestamp: '2026-07-22 05:45:10',
    eventType: 'geofence_breach',
    severity: 'medium',
    location: 'Device #3 (Samsung Galaxy Tab)',
    details: 'Device moved 250m beyond perimeter boundary.',
    notified: true,
    uploadedToCloud: true
  }
];

export const INITIAL_DEVICES: DeviceStatus[] = [
  {
    id: 'DEV-01',
    deviceName: 'Security Field Workstation Alpha',
    assignedMember: 'Dr. Sarah Jenkins',
    os: 'Windows',
    batteryStatus: 'AC Power (100%)',
    batteryOptimizationLocked: true,
    gpsCoordinates: { lat: 37.7749, lng: -122.4194, address: 'Institutional HQ - Bldg A' },
    geofenceStatus: 'inside',
    lastActivity: '2 mins ago',
    activeAppLocks: 3,
    recentLogs: [
      { type: 'System', timestamp: '08:30', note: 'Face Recognition Service initialized' },
      { type: 'Webcam', timestamp: '08:32', note: 'Local Flask stream bound to port 5000' }
    ]
  },
  {
    id: 'DEV-02',
    deviceName: 'Samsung Knox Field Tab',
    assignedMember: 'Elena Rostova',
    os: 'Android',
    batteryStatus: '88% (Memory Locked)',
    batteryOptimizationLocked: true,
    gpsCoordinates: { lat: 37.7752, lng: -122.4180, address: 'Institutional HQ - Perimeter West' },
    geofenceStatus: 'inside',
    lastActivity: 'Just now',
    activeAppLocks: 4,
    recentLogs: [
      { type: 'Background Service', timestamp: '08:00', note: 'Background Camera Service active without viewfinder' },
      { type: 'AppLock', timestamp: '08:15', note: 'Biometric challenge passed for Financial Portal' }
    ]
  }
];

export const INITIAL_EXPENSES: ExpenseRequest[] = [
  {
    id: 'EXP-501',
    employeeName: 'Elena Rostova',
    amount: 1450.00,
    merchant: 'TechSupply Corp',
    category: 'Hardware Logistics',
    timestamp: '2026-07-22 09:15',
    status: 'pending_biometric'
  },
  {
    id: 'EXP-502',
    employeeName: 'Marcus Vance',
    amount: 320.50,
    merchant: 'Cloud Hosting Services',
    category: 'Infrastructure',
    timestamp: '2026-07-21 16:30',
    status: 'verified',
    biometricMatchConfidence: 99.6
  }
];
