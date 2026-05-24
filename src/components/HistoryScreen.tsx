import React, { useState } from "react";
import { Product } from "../types";
import { Search, Trash2, ShieldAlert, CheckCircle, HelpCircle, ChevronRight, Activity } from "lucide-react";

interface HistoryScreenProps {
  historyList: Product[];
  onSelectProduct: (product: Product) => void;
  onClearHistory: () => void;
}

export default function HistoryScreen({ historyList, onSelectProduct, onClearHistory }: HistoryScreenProps) {
  const [searchQuery, setSearchQuery] = useState("");
  const [filter, setFilter] = useState<"all" | "HALAL" | "HARAM" | "DOUBTFUL">("all");

  const filteredItems = historyList.filter((p) => {
    const matchesSearch = p.productName.toLowerCase().includes(searchQuery.toLowerCase());
    const matchesFilter = filter === "all" ? true : p.status === filter;
    return matchesSearch && matchesFilter;
  });

  return (
    <div className="bg-[#f9f9ff] text-[#151c27] min-h-screen pb-28 pt-16 font-sans">
      {/* Top AppBar */}
      <header className="fixed top-0 w-full z-40 shadow-sm bg-[#f9f9ff] flex items-center justify-between px-5 h-16 border-b border-gray-100">
        <h1 className="text-xl font-bold text-[#003527] tracking-tight">Scan History</h1>
        {historyList.length > 0 && (
          <button
            onClick={() => {
              if (confirm("Are you sure you want to clear your scanning history?")) {
                onClearHistory();
              }
            }}
            className="text-red-700 hover:bg-neutral-100 flex items-center gap-1 p-2 rounded-lg text-xs font-semibold cursor-pointer transition-colors"
          >
            <Trash2 className="w-4 h-4" />
            <span>Clear</span>
          </button>
        )}
      </header>

      <main className="px-5 max-w-lg mx-auto py-5 space-y-6">
        
        {/* Search and Filters */}
        <div className="space-y-3">
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400">
              <Search className="w-4.5 h-4.5" />
            </span>
            <input
              type="text"
              placeholder="Search history products..."
              className="w-full bg-white border border-[#bfc9c3] rounded-xl py-2.5 pl-10 pr-4 text-xs focus:border-[#003527] focus:outline-none placeholder:text-neutral-400 text-[#151c27]"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>

          {/* Quick Filters */}
          <div className="flex gap-1 overflow-x-auto pb-1 select-none">
            {(["all", "HALAL", "HARAM", "DOUBTFUL"] as const).map((opt) => (
              <button
                key={opt}
                onClick={() => setFilter(opt)}
                className={`px-3 py-1.5 rounded-full text-[11px] font-bold tracking-wide uppercase cursor-pointer border transition-all ${
                  filter === opt
                    ? "bg-[#064e3b] text-white border-[#064e3b]"
                    : "bg-white text-neutral-500 border-[#bfc9c3]"
                }`}
              >
                {opt}
              </button>
            ))}
          </div>
        </div>

        {/* List of scanned history items */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 space-y-3 bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
            <Activity className="w-10 h-10 text-neutral-300 mx-auto" />
            <div>
              <p className="text-sm font-bold text-neutral-500">No Scanned Items Found</p>
              <p className="text-xs text-neutral-400 max-w-[220px] mx-auto mt-1">
                Scanned items or custom ingredient inputs will automatically appear record-kept here.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredItems.map((item, id) => (
              <div
                key={id}
                onClick={() => onSelectProduct(item)}
                className="bg-white rounded-xl p-4 shadow-sm border border-neutral-100 flex items-center justify-between hover:bg-neutral-50 active:scale-[0.99] transition-all cursor-pointer"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-10 h-10 rounded-full flex items-center justify-center ${
                      item.status === "HALAL"
                        ? "bg-[#b0f0d6]/50 text-[#003527]"
                        : item.status === "HARAM"
                        ? "bg-red-50 text-red-700"
                        : "bg-[#ffe088]/20 text-[#574500]"
                    }`}
                  >
                    {item.status === "HALAL" ? (
                      <CheckCircle className="w-5 h-5" />
                    ) : item.status === "HARAM" ? (
                      <ShieldAlert className="w-5 h-5" />
                    ) : (
                      <HelpCircle className="w-5 h-5" />
                    )}
                  </div>

                  <div>
                    <h4 className="text-sm font-bold text-neutral-800">{item.productName}</h4>
                    <p className="text-xs text-neutral-400">{item.category}</p>
                  </div>
                </div>

                <div className="flex items-center gap-2">
                  <span
                    className={`text-[9px] font-bold tracking-wider px-2 py-0.5 rounded-full uppercase ${
                      item.status === "HALAL"
                        ? "bg-[#064e3b]/10 text-[#0b513d]"
                        : item.status === "HARAM"
                        ? "bg-red-50 text-red-700"
                        : "bg-amber-100 text-amber-800"
                    }`}
                  >
                    {item.status}
                  </span>
                  <ChevronRight className="w-4 h-4 text-neutral-300" />
                </div>
              </div>
            ))}
          </div>
        )}
      </main>
    </div>
  );
}
