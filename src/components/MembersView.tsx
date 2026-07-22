import React, { useState } from 'react';
import { 
  Users, 
  UserPlus, 
  FolderPlus, 
  Database, 
  CheckCircle, 
  Trash2, 
  Shield, 
  FileCode,
  HardDrive,
  RefreshCw,
  Search
} from 'lucide-react';
import { Member } from '../types';

interface MembersViewProps {
  members: Member[];
  onAddMember: (member: Member) => void;
  onDeleteMember: (id: string) => void;
}

export const MembersView: React.FC<MembersViewProps> = ({
  members,
  onAddMember,
  onDeleteMember
}) => {
  const [searchTerm, setSearchTerm] = useState<string>('');
  const [isAddingModalOpen, setIsAddingModalOpen] = useState<boolean>(false);
  const [isBatchIngesting, setIsBatchIngesting] = useState<boolean>(false);

  // Form State
  const [newName, setNewName] = useState('');
  const [newRole, setNewRole] = useState('');
  const [newDept, setNewDept] = useState('Engineering');
  const [newPhotoUrl, setNewPhotoUrl] = useState('https://images.unsplash.com/photo-1534528741775-53994a69daeb?auto=format&fit=crop&w=300&q=80');

  const filteredMembers = members.filter(m => 
    m.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
    m.role.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleCreateMember = (e: React.FormEvent) => {
    e.preventDefault();
    if (!newName.trim() || !newRole.trim()) return;

    // Generate pseudo 128-d vector slice
    const mockVector = Array.from({ length: 8 }, () => Number((Math.random() * 0.6 - 0.3).toFixed(3)));

    const member: Member = {
      id: `MEM-${Math.floor(100 + Math.random() * 900)}`,
      name: newName,
      role: newRole,
      department: newDept,
      photoUrl: newPhotoUrl,
      enrolledAt: new Date().toISOString().replace('T', ' ').substring(0, 16),
      vectorId: `VEC-${Math.floor(1000 + Math.random() * 9000)}`,
      vectorPreview: mockVector,
      status: 'active',
      appLockPermissions: ['Financial Portal', 'System Logs']
    };

    onAddMember(member);
    setIsAddingModalOpen(false);
    setNewName('');
    setNewRole('');
  };

  const handleAutoIngestFolder = () => {
    setIsBatchIngesting(true);
    setTimeout(() => {
      setIsBatchIngesting(false);
      alert('Folder auto-ingest script complete! Processed profile photos (John_Doe.png, Sarah_Jenkins.jpg), converted to 128-d vectors via OpenCV/dlib, and serialized pickle BLOBs into local SQLite database.');
    }, 1800);
  };

  return (
    <div className="space-y-6">
      {/* Title & Action Banner */}
      <div className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col sm:flex-row sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-xl font-bold text-white flex items-center gap-2">
            <Users className="w-5 h-5 text-cyan-400" />
            Institutional Member Roster & Vector Database
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            SQLite database storing serialized 128-dimension mathematical facial vectors (pickle binary BLOBs).
          </p>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          <button
            onClick={handleAutoIngestFolder}
            disabled={isBatchIngesting}
            className="px-3.5 py-2 rounded-xl bg-slate-800 hover:bg-slate-700 text-slate-200 border border-slate-700 font-semibold text-xs transition-all flex items-center gap-2 cursor-pointer"
          >
            {isBatchIngesting ? (
              <RefreshCw className="w-3.5 h-3.5 animate-spin text-cyan-400" />
            ) : (
              <FolderPlus className="w-3.5 h-3.5 text-amber-400" />
            )}
            Auto-Ingest Photo Folder
          </button>

          <button
            onClick={() => setIsAddingModalOpen(true)}
            className="px-3.5 py-2 rounded-xl bg-gradient-to-r from-cyan-600 to-emerald-600 text-white font-bold text-xs shadow-md transition-all flex items-center gap-2 cursor-pointer"
          >
            <UserPlus className="w-3.5 h-3.5" />
            Enroll New Member
          </button>
        </div>
      </div>

      {/* Search & Statistics */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-slate-500 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            placeholder="Search by name, role, department..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="w-full bg-slate-900 border border-slate-800 rounded-xl pl-9 pr-3 py-2 text-xs text-slate-200 focus:outline-none focus:border-cyan-500"
          />
        </div>

        <div className="flex items-center gap-3 text-xs text-slate-400 font-mono">
          <span>Active Profiles: <strong className="text-white">{members.length}</strong></span>
          <span>•</span>
          <span>SQLite Vectors: <strong className="text-cyan-400">{members.length * 128} float64s</strong></span>
        </div>
      </div>

      {/* Members Grid Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredMembers.map((member) => (
          <div key={member.id} className="bg-slate-900 border border-slate-800 rounded-2xl p-5 shadow-xl flex flex-col justify-between space-y-4 hover:border-slate-700 transition-colors">
            <div className="space-y-3">
              <div className="flex items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <img
                    src={member.photoUrl}
                    alt={member.name}
                    className="w-12 h-12 rounded-xl object-cover border border-slate-700"
                  />
                  <div>
                    <h3 className="font-bold text-white text-sm">{member.name}</h3>
                    <p className="text-xs text-slate-400">{member.role}</p>
                    <p className="text-[11px] text-cyan-400 font-medium">{member.department}</p>
                  </div>
                </div>

                <button
                  onClick={() => onDeleteMember(member.id)}
                  className="text-slate-500 hover:text-red-400 p-1 rounded transition-colors cursor-pointer"
                  title="Remove Member Profile"
                >
                  <Trash2 className="w-4 h-4" />
                </button>
              </div>

              {/* Vector Preview Box */}
              <div className="bg-slate-950 p-3 rounded-xl border border-slate-800/80 space-y-1">
                <div className="flex items-center justify-between text-[10px] text-slate-400 font-mono">
                  <span>SQLite Vector ID:</span>
                  <span className="text-emerald-400">{member.vectorId}</span>
                </div>
                <div className="font-mono text-[10px] text-cyan-300/80 break-all bg-slate-900/80 p-1.5 rounded border border-slate-800">
                  [{member.vectorPreview.join(', ')}, ...]
                </div>
              </div>

              {/* App Lock Rights */}
              <div className="space-y-1">
                <span className="text-[10px] text-slate-500 uppercase tracking-wider font-semibold">
                  Authorized App-Locks:
                </span>
                <div className="flex flex-wrap gap-1">
                  {member.appLockPermissions.map((perm, idx) => (
                    <span key={idx} className="bg-slate-800 text-slate-300 text-[10px] px-2 py-0.5 rounded border border-slate-700">
                      {perm}
                    </span>
                  ))}
                </div>
              </div>
            </div>

            <div className="pt-3 border-t border-slate-800 flex items-center justify-between text-[11px] text-slate-500 font-mono">
              <span>Enrolled: {member.enrolledAt}</span>
              <span className="text-emerald-400 font-semibold">Status: Active</span>
            </div>
          </div>
        ))}
      </div>

      {/* Manual Registration Modal */}
      {isAddingModalOpen && (
        <div className="fixed inset-0 bg-slate-950/80 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-slate-900 border border-slate-800 rounded-2xl p-6 w-full max-w-md shadow-2xl space-y-5">
            <h3 className="text-base font-bold text-white border-b border-slate-800 pb-3">
              Enroll New Member Facial Profile
            </h3>

            <form onSubmit={handleCreateMember} className="space-y-4 text-xs">
              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Full Name</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Alex Mercer"
                  value={newName}
                  onChange={(e) => setNewName(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-200 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Role / Position</label>
                <input
                  type="text"
                  required
                  placeholder="e.g. Senior Network Specialist"
                  value={newRole}
                  onChange={(e) => setNewRole(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-200 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Department</label>
                <select
                  value={newDept}
                  onChange={(e) => setNewDept(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-200 focus:outline-none focus:border-cyan-500"
                >
                  <option value="Engineering">Engineering</option>
                  <option value="Administration">Administration</option>
                  <option value="Logistics">Logistics</option>
                  <option value="Security">Security</option>
                </select>
              </div>

              <div>
                <label className="block text-slate-400 mb-1 font-semibold">Profile Photo URL</label>
                <input
                  type="text"
                  value={newPhotoUrl}
                  onChange={(e) => setNewPhotoUrl(e.target.value)}
                  className="w-full bg-slate-950 border border-slate-800 rounded-xl p-2.5 text-slate-200 focus:outline-none focus:border-cyan-500"
                />
              </div>

              <div className="pt-2 flex justify-end gap-2">
                <button
                  type="button"
                  onClick={() => setIsAddingModalOpen(false)}
                  className="px-4 py-2 bg-slate-800 text-slate-300 rounded-xl font-semibold hover:bg-slate-700 cursor-pointer"
                >
                  Cancel
                </button>
                <button
                  type="submit"
                  className="px-4 py-2 bg-cyan-600 hover:bg-cyan-500 text-white rounded-xl font-bold cursor-pointer"
                >
                  Save & Extract Vector
                </button>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};
