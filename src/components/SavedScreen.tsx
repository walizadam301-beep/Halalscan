import React, { useState } from "react";
import { Product } from "../types";
import { Search, Bookmark, CheckCircle, ShieldAlert, HelpCircle, ChevronRight } from "lucide-react";

interface SavedScreenProps {
  savedList: Product[];
  onSelectProduct: (product: Product) => void;
  onRemoveFromSaved: (product: Product) => void;
}

export default function SavedScreen({ savedList, onSelectProduct, onRemoveFromSaved }: SavedScreenProps) {
  const [searchQuery, setSearchQuery] = useState("");

  const filteredItems = savedList.filter((p) =>
    p.productName.toLowerCase().includes(searchQuery.toLowerCase())
  );

  return (
    <div className="bg-[#f9f9ff] text-[#151c27] min-h-screen pb-28 pt-16 font-sans">
      {/* Top AppBar */}
      <header className="fixed top-0 w-full z-40 shadow-sm bg-[#f9f9ff] flex items-center justify-between px-5 h-16 border-b border-gray-100">
        <h1 className="text-xl font-bold text-[#003527] tracking-tight">Favorites List</h1>
        <div className="bg-[#064e3b]/10 text-[#0b513d] px-3 py-1 rounded-full text-xs font-bold font-mono">
          {savedList.length} Saved
        </div>
      </header>

      <main className="px-5 max-w-lg mx-auto py-5 space-y-6">
        
        {/* Search Input */}
        <div>
          <div className="relative">
            <span className="absolute left-3.5 top-1/2 -translate-y-1/2 text-neutral-400">
              <Search className="w-4.5 h-4.5" />
            </span>
            <input
              type="text"
              placeholder="Search your saved list..."
              className="w-full bg-white border border-[#bfc9c3] rounded-xl py-2.5 pl-10 pr-4 text-xs focus:border-[#003527] focus:outline-none placeholder:text-neutral-400 text-[#151c27]"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
            />
          </div>
        </div>

        {/* Saved List Cards */}
        {filteredItems.length === 0 ? (
          <div className="text-center py-16 space-y-3 bg-white rounded-xl p-6 border border-gray-100 shadow-sm">
            <Bookmark className="w-10 h-10 text-neutral-300 mx-auto" />
            <div>
              <p className="text-sm font-bold text-neutral-500">Your Halal Saved List is Empty</p>
              <p className="text-xs text-neutral-400 max-w-[220px] mx-auto mt-1">
                Go to a successfully scanned Halal product and click 'Save to My Halal List' to pin it here.
              </p>
            </div>
          </div>
        ) : (
          <div className="space-y-3">
            {filteredItems.map((item, id) => (
              <div
                key={id}
                className="bg-white rounded-xl p-4 shadow-sm border border-neutral-100 flex items-center justify-between hover:border-emerald-300 active:scale-[0.99] transition-all cursor-pointer"
                onClick={() => onSelectProduct(item)}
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
                      <CheckCircle className="w-5 h-5 animate-pulse" />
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
                        ? "bg-[#064e3b]/15 text-[#0b513d]"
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
