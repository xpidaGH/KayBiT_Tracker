# KayBiT_Tracker — Comprehensive User Guide (v2.4)

Welcome to the **KayBiT_Tracker** User Guide. KayBiT_Tracker is an enterprise-grade biometric surveillance, workforce time-clock, and vector database management system. It provides real-time facial feature vector comparison, anti-buddy punching liveness detection, covert intruder logging, device lock management, and SQLite database diagnostics.

---

## Table of Contents

1. [System Overview & Architecture](#1-system-overview--architecture)
2. [Navigation & Core Modules](#2-navigation--core-modules)
   - [Live Matrix Feed](#21-live-matrix-feed)
   - [Biometric Clock Kiosk](#22-biometric-clock-kiosk)
   - [Members & Vector DB](#23-members--vector-db)
   - [SQLite Database Browser](#24-sqlite-database-browser)
   - [Security & Alerts](#25-security--alerts)
   - [Device & App Lock](#26-device--app-lock)
   - [Biometric Verification & Expenses](#27-biometric-verification--expenses)
   - [System & ML Config](#28-system--ml-config)
3. [Key Operational Workflows](#3-key-operational-workflows)
   - [Biometric Clock-in & Liveness Verification](#31-biometric-clock-in--liveness-verification)
   - [128-d Vector Similarity & Euclidean Matcher](#32-128-d-vector-similarity--euclidean-matcher)
   - [SQLite Storage Optimization (VACUUM Command)](#33-sqlite-storage-optimization-vacuum-command)
   - [Filtering Biometric Logs by Date, Range, and Shift](#34-filtering-biometric-logs-by-date-range-and-shift)
   - [Configuring Automated Encrypted Database Backups](#35-configuring-automated-encrypted-database-backups)
4. [Diagnostics & System Health](#4-diagnostics--system-health)
5. [Troubleshooting & FAQ](#5-troubleshooting--faq)

---

## 1. System Overview & Architecture

**KayBiT_Tracker** combines edge AI biometric verification with local offline-first SQLite storage. Key platform highlights include:

- **128-Dimensional Facial Vector Matching**: Facial embeddings are extracted into 128-element numerical floating-point vectors stored directly inside the SQLite database (`sqlite_vectors.db`).
- **Euclidean & Cosine Similarity Engines**: Performs ultra-fast pairwise vector distance calculations with adjustable strictness thresholds ($d < 0.42$).
- **Anti-Buddy Punching Liveness Loop**: Prevents spoofing using multi-stage liveness challenge checks (eye blink detection, head tilt analysis, randomized challenge prompts).
- **SQLite Database Diagnostics**: Deep visibility into page size, WAL (Write-Ahead Logging) status, B-tree page density, and inline PRAGMA performance tuning.
- **Covert Intruder Security**: Captures unverified access attempts silently, logs intruder snapshots, and triggers automated SMS alerts via Twilio and cloud uploads to Amazon S3 or Dropbox.

---

## 2. Navigation & Core Modules

### 2.1 Live Matrix Feed
- **Purpose**: Real-time video stream monitoring and live vector overlay loop.
- **Key Features**:
  - Displays camera feed with real-time bounding box tracking and vector extraction stats.
  - Live FPS counter, inference latency stats (ms), and frame queue status.
  - Manual triggers for snapshot capture and real-time biometric verification.

### 2.2 Biometric Clock Kiosk
- **Purpose**: Interactive check-in/check-out station for workforce members.
- **Key Features**:
  - Multi-stage liveness check (randomized visual challenge: "Blink twice" or "Tilt head right").
  - Automatic member identification via local 128-d vector similarity matching.
  - Direct attendance record logging with precise timestamps, confidence score, and shift assignment.

### 2.3 Members & Vector DB
- **Purpose**: Workforce profile directory and 128-dimensional facial embedding registry.
- **Key Features**:
  - Manage member roster, department, role, shift assignments, and enrolled face profiles.
  - Inspect raw 128-d vector arrays and test pairwise Euclidean vector distances between members.
  - Add or update biometric vector profiles and set individual match confidence tolerances.

### 2.4 SQLite Database Browser (`SqliteDbView`)
- **Purpose**: Complete database inspection, vector storage management, and SQL query console.
- **Key Features**:
  - **Diagnostic Metrics**: View total database storage size, page allocation breakdown (Vectors, Logs, WAL), and B-tree page layout density.
  - **Storage Defragmentation (VACUUM)**: Execute the `VACUUM` command to reclaim unallocated B-tree page space from deleted vector BLOBs and optimize database size. Real-time status notifications indicate exact space reclaimed or potential disk locks.
  - **Pragma Tuning Panel**: Toggle `WAL` mode, `synchronous = NORMAL`, `cache_size`, and page cache allocations.
  - **Interactive SQL Console**: Run custom `SELECT`, `UPDATE`, `PRAGMA`, or raw SQL queries with formatted output tables.
  - **Biometric Logs & Time-Range Filtering**: Search and filter attendance logs and security events by date range, shift (Morning, Afternoon, Night, Overtime), or verification status.

### 2.5 Security & Alerts
- **Purpose**: Covert intrusion logs, alert management, and incident forensics.
- **Key Features**:
  - Incident queue showing unresolved security alerts (failed liveness, unauthorized entry attempt, spoof detection).
  - Snapshot viewer with match distance breakdown.
  - One-click cloud dispatch (S3 / Dropbox export) and Twilio SMS alert dispatch.

### 2.6 Device & App Lock
- **Purpose**: Mobile device security, Samsung Knox integration, geofencing, and lockdown control.
- **Key Features**:
  - Monitor edge device battery, network connectivity, and RAM lock state.
  - Configure GPS geofencing radius (e.g., 100m facility perimeter).
  - Remotely trigger Device Lockdown or clear application cache.

### 2.7 Biometric Verification & Expenses
- **Purpose**: Secondary authorization layer for high-value enterprise transactions or corporate expense card deployment.
- **Key Features**:
  - Requires biometric face scan before approving high-value expense requests or sensitive physical access.
  - Audit trail linking facial vector approval ID to financial transaction records.

### 2.8 System & ML Config
- **Purpose**: Global application configuration, automated backup engine, and hardware integration.
- **Key Features**:
  - **Automated Backup Cron Engine**: Configure recurring background export schedules (e.g., Every 5 Minutes, Every Hour, Daily at Midnight) to auto-export encrypted SQLite database backups.
  - **API Credentials**: Manage Twilio SMS credentials, Amazon S3 bucket paths, and Dropbox sync tokens.
  - **ML Weights & Thresholds**: Fine-tune TFLite vector embedding model parameters and similarity cutoffs.

---

## 3. Key Operational Workflows

### 3.1 Biometric Clock-in & Liveness Verification
1. Navigate to **Biometric Clock Kiosk** from the sidebar.
2. Step in front of the camera feed or tap **Start Verification**.
3. Follow the on-screen liveness prompt (e.g., *Blink both eyes* or *Tilt head*).
4. Upon successful vector match ($d < 0.42$), the system logs your clock-in time and displays a green confirmation badge.

### 3.2 128-d Vector Similarity & Euclidean Matcher
1. Navigate to **Members & Vector DB** or **SQLite Database Browser**.
2. Select a target member profile to view their 128-element embedding array.
3. Use the **Vector Distance Comparator** tool:
   - Select Candidate A and Candidate B.
   - The engine calculates Euclidean Distance $d = \sqrt{\sum (a_i - b_i)^2}$.
   - Results below $0.42$ indicate an authentic match; results above $0.60$ indicate distinct individuals.

### 3.3 SQLite Storage Optimization (VACUUM Command)
1. Open **SQLite Database Browser**.
2. Locate the **Total Storage Size** diagnostic metric card at the top.
3. Click the **Run VACUUM** button.
4. The system issues a `VACUUM;` query to `sqlite_vectors.db`:
   - Defragments B-tree index nodes.
   - Reclaims unused space left by deleted vector BLOBs and expired log entries.
   - Displays a success or failure notification banner with the exact kilobytes reclaimed (e.g., *18.4 KB Reclaimed*) and updated file layout status.

### 3.4 Filtering Biometric Logs by Date, Range, and Shift
1. In the **SQLite Database Browser**, scroll to the **Biometric Attendance Logs** section.
2. Use the **Time-Range Picker**:
   - Select predefined presets (**Today**, **Last 7 Days**, **This Month**, or **Custom Range**).
   - Filter by specific **Shift** (*Morning 08:00-16:00*, *Afternoon 16:00-00:00*, *Night 00:00-08:00*).
   - Filter by verification status (*Verified*, *Flagged*, *Liveness Failed*).
3. The data table instantly updates to display matching records, total log count, and average matching confidence.

### 3.5 Configuring Automated Encrypted Database Backups
1. Navigate to **System & ML Config** (`SettingsView`).
2. Scroll to the **Automated Cron-Job Database Export** section.
3. Enable **Automated Scheduled Backups**.
4. Select the desired schedule interval (e.g., *Every 5 Minutes*, *Hourly*, *Daily*).
5. Specify the local target export folder and toggle **AES-256 Encryption**.
6. Click **Save Cron Schedule**.
7. View the **Last Successful Backup Timestamp** banner directly inside the **SQLite Database Browser** diagnostic header to monitor backup status in real time.

---

## 4. Diagnostics & System Health

The system provides continuous diagnostic indicators across the top header and sidebar:

| Diagnostic Metric | Normal Range | Action / Description |
| :--- | :--- | :--- |
| **Storage Size** | 100 KB – 50 MB | Run `VACUUM` if storage size grows unexpectedly after record deletions. |
| **Journal Mode** | `WAL` (Write-Ahead) | Ensures concurrent read/write throughput without blocking camera frame ingestion. |
| **Vector Match Speed** | $< 12 \text{ ms}$ | High-speed in-memory vector indexing latency. |
| **RAM Lock State** | `Locked` | Ensures vector embeddings remain encrypted in RAM during active execution. |
| **Last Backup Time** | Updated periodically | Confirms automated backup cron job is executing successfully. |

---

## 5. Troubleshooting & FAQ

#### Q1: What should I do if `VACUUM` returns a database disk lock error?
**Answer**: A disk lock error indicates another process or thread is actively writing to `sqlite_vectors.db` (e.g., high-frequency camera frame logging). Ensure the camera matrix feed is paused briefly or wait for the WAL queue to flush before re-running `VACUUM`.

#### Q2: How do I adjust the facial match strictness?
**Answer**: Go to **System & ML Config** $\rightarrow$ **Biometric Thresholds**. Lower the Euclidean distance threshold from `0.42` to `0.38` for stricter security, or raise it to `0.48` if environmental lighting causes false rejections.

#### Q3: Where are automated database backups stored?
**Answer**: Backups are stored in the designated local encrypted folder (`/backups/sqlite_vectors_encrypted/`) and synced optionally to Amazon S3 or Dropbox if cloud credentials are configured in Settings.

---

*KayBiT_Tracker v2.4 — Enterprise Biometric & SQLite Vector Management System.*
