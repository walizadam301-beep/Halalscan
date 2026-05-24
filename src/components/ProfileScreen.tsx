import { User } from "../types";
import { ShieldAlert, CheckCircle, HelpCircle, Lock, Database, Trash2, Key, Scale } from "lucide-react";

interface ProfileScreenProps {
  currentUser: User | null;
  onLogout: () => void;
  onResetApp: () => void;
  scansCount: number;
  favoritesCount: number;
}

export default function ProfileScreen({
  currentUser,
  onLogout,
  onResetApp,
  scansCount,
  favoritesCount,
}: ProfileScreenProps) {
  return (
    <div className="bg-[#f9f9ff] text-[#151c27] min-h-screen pb-28 pt-16 font-sans">
      {/* Top AppBar */}
      <header className="fixed top-0 w-full z-40 shadow-sm bg-[#f9f9ff] flex items-center justify-between px-5 h-16 border-b border-gray-100">
        <h1 className="text-xl font-bold text-[#003527] tracking-tight">Consumer Profile</h1>
        <button
          onClick={onLogout}
          className="text-xs font-bold text-red-600 hover:bg-neutral-50 px-2.5 py-1.5 rounded-lg border border-red-200 cursor-pointer transition-colors"
        >
          Logout
        </button>
      </header>

      <main className="px-5 max-w-lg mx-auto py-6 space-y-6 select-none">
        {/* User Card */}
        <div className="bg-gradient-to-br from-[#003527] to-[#014130] rounded-xl p-5 text-white shadow-md relative overflow-hidden">
          <div className="relative z-10 flex items-center gap-4">
            <div className="w-14 h-14 rounded-full bg-[#95d3ba] overflow-hidden border-2 border-white">
              <img
                alt="Profile Avatar"
                className="w-full h-full object-cover"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuDyh6QyM-zrfdDvY8PdTvtt3RUs1t47lUWSC9jjOoKN5c3-89dLt650KwTgWxBoGnVQf2SSaWmyYS0HMAFqyJC65RyCl2gzxqbuKwon74_SRbX_Ysj1jGVmwPGwC0es2gk11feGEvmEzraaULVO87dP-JW0HRjFuOzzf4cTOXH7ZgPUVfbuRa6M3dKDVsrzsT9938fCK5dvZ3Dt7iCw4x89t5ZfVYKKuAUvcu1woD3KXfj0DnzMeFq5xWLK8-XjbcZu8fF-YUdINbM"
              />
            </div>
            <div>
              <h3 className="text-lg font-bold tracking-tight">{currentUser?.fullName || "Aisha Fatima"}</h3>
              <p className="text-xs text-[#80bea6]">{currentUser?.email || "aisha@example.com"}</p>
            </div>
          </div>

          <div className="absolute -right-10 -bottom-10 w-28 h-28 bg-[#fed65b] opacity-10 rounded-full blur-2xl"></div>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 gap-3">
          <div className="bg-white p-4 rounded-xl border border-neutral-100 shadow-xs text-center">
            <p className="text-2xl font-black text-[#003527]">{scansCount}</p>
            <p className="text-[10px] font-bold text-[#707974] uppercase tracking-wider mt-1">Total Scans</p>
          </div>
          <div className="bg-white p-4 rounded-xl border border-neutral-100 shadow-xs text-center">
            <p className="text-2xl font-black text-[#003527]">{favoritesCount}</p>
            <p className="text-[10px] font-bold text-[#707974] uppercase tracking-wider mt-1">Pinned Favorites</p>
          </div>
        </div>

        {/* Madhab / Jurisprudence Preferences */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-neutral-100 space-y-3.5">
          <h3 className="text-xs font-bold text-[#707974] uppercase tracking-widest flex items-center gap-1.5 border-b pb-2 border-neutral-100">
            <Scale className="w-4.5 h-4.5 text-[#003527]" />
            <span>Islamic Dietary Presets</span>
          </h3>
          <div className="space-y-2">
            <label className="flex items-center justify-between p-2.5 rounded-lg bg-[#f0f3ff] text-xs font-bold text-[#0b513d] border border-[#b0f0d6] cursor-pointer">
              <span>Standard Halal Consensus</span>
              <input type="radio" name="jurisprudence" defaultChecked className="text-[#003527]" />
            </label>
            <label className="flex items-center justify-between p-2.5 rounded-lg bg-neutral-50 text-xs font-medium text-neutral-600 hover:bg-[#f0f3ff]/50 transition-colors cursor-pointer">
              <span>Strict Hanafi (No non-fish seafood)</span>
              <input type="radio" name="jurisprudence" className="text-[#003527]" />
            </label>
            <label className="flex items-center justify-between p-2.5 rounded-lg bg-neutral-50 text-xs font-medium text-neutral-600 hover:bg-[#f0f3ff]/50 transition-colors cursor-pointer">
              <span>Ja'fari Prescription (Strict scale-only seafood)</span>
              <input type="radio" name="jurisprudence" className="text-[#003527]" />
            </label>
          </div>
        </div>

        {/* Integration Credentials Documentation */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-neutral-100 space-y-4">
          <h3 className="text-xs font-bold text-[#707974] uppercase tracking-widest flex items-center gap-1.5 border-b pb-2 border-neutral-100">
            <Key className="w-4.5 h-4.5 text-[#003527]" />
            <span>Gemini AI Connection</span>
          </h3>

          <div className="p-3 bg-neutral-50 rounded-lg text-xs flex items-start gap-2 border border-neutral-200">
            <Lock className="w-4 h-4 text-neutral-500 mt-0.5 flex-shrink-0" />
            <div className="text-[#404944] leading-relaxed">
              <span className="font-bold text-[#151c27] block mb-1">Secrets Configuration Status</span>
              The application connects server-side via <code className="bg-neutral-200 px-1 py-0.5 rounded text-[10px]">process.env.GEMINI_API_KEY</code>. 
              The secret is injected from your dashboard secrets panel. To utilize live AI scans on any custom text inputs, ensure you've configured your key.
            </div>
          </div>
        </div>

        {/* Diagnostic Actions */}
        <div className="bg-white rounded-xl p-5 shadow-sm border border-neutral-100 space-y-3">
          <h3 className="text-xs font-bold text-[#707974] uppercase tracking-widest flex items-center gap-1.5 border-b pb-2 border-neutral-200">
            <Database className="w-4.5 h-4.5 text-red-700" />
            <span>Developer Diagnostics</span>
          </h3>

          <button
            onClick={() => {
              if (confirm("Resetting the application will clear your simulated favorites and scan history from local storage. Proceed?")) {
                onResetApp();
              }
            }}
            className="w-full py-3 border border-red-200 bg-red-50/20 hover:bg-red-50 text-red-700 text-xs font-bold rounded-xl flex items-center justify-center gap-2 transition-transform active:scale-95 duration-100 cursor-pointer"
          >
            <Trash2 className="w-4 h-4" />
            <span>Reset Local Preferences &amp; Lists</span>
          </button>
        </div>
      </main>
    </div>
  );
}
