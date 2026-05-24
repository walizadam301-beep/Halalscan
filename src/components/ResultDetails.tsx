import React, { useState } from "react";
import { Product, Ingredient } from "../types";
import {
  X,
  AlertTriangle,
  CheckCircle,
  Bookmark,
  ShieldAlert,
  ArrowLeft,
  ChevronRight,
  Info,
  Scale,
  Sparkles,
  HelpCircle,
  FileText,
} from "lucide-react";

interface ResultDetailsProps {
  product: Product;
  onBack: () => void;
  onSaveProduct: (product: Product) => void;
  savedList: Product[];
}

export default function ResultDetails({ product, onBack, onSaveProduct, savedList }: ResultDetailsProps) {
  const [loadingAction, setLoadingAction] = useState<string | null>(null);
  const [successToast, setSuccessToast] = useState("");

  const isSaved = savedList.some((p) => p.id === product.id);

  const triggerAction = (actionName: string) => {
    setLoadingAction(actionName);
    setTimeout(() => {
      setLoadingAction(null);
      if (actionName === "save") {
        onSaveProduct(product);
        setSuccessToast(!isSaved ? "Saved to your Halal list!" : "Removed from your Halal list!");
      } else if (actionName === "review") {
        setSuccessToast("Manual review requested! Email alert sent to HalalCert Global.");
      } else if (actionName === "alternatives") {
        setSuccessToast(`Searching Halal alternative snacks similar to ${product.productName}...`);
      } else if (actionName === "report") {
        alert(`Downloaded Full Laboratory Analysis PDF Report for verified UPC code.`);
      }
      setTimeout(() => setSuccessToast(""), 3000);
    }, 1000);
  };

  const getStatusPrimaryColor = () => {
    if (product.status === "HALAL") return "#024130";
    if (product.status === "HARAM") return "#b91c1c";
    return "#b45309"; // DOUBTFUL
  };

  return (
    <div className="bg-[#fcfcff] text-[#131c25] min-h-screen pb-32 pt-20 relative font-sans">
      {/* Top App Bar */}
      <header className="fixed top-0 w-full z-50 bg-white/90 backdrop-blur-md border-b border-gray-100 shadow-xs">
        <div className="flex items-center justify-between px-5 h-16 w-full max-w-screen-xl mx-auto">
          <button
            onClick={onBack}
            className="text-[#024130] hover:bg-neutral-50 transition-colors p-2 rounded-xl cursor-pointer flex items-center justify-center border border-gray-100"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          
          <div className="flex flex-col items-center">
            <span className="text-[10px] font-extrabold text-gray-400 uppercase tracking-widest leading-none">Analysis Profile</span>
            <h1 className="text-sm font-extrabold text-[#024130] tracking-tight mt-1">HS-UPC Verification</h1>
          </div>

          <button
            onClick={() => triggerAction("save")}
            className="text-[#024130] hover:bg-neutral-50 transition-colors p-2 rounded-xl cursor-pointer flex items-center justify-center border border-gray-100"
          >
            <Bookmark className={`w-5 h-5 ${isSaved ? "fill-[#024130] text-[#024130]" : "text-neutral-400"}`} />
          </button>
        </div>
        {/* Subtle decorative gold line */}
        <div className="h-0.5 bg-gradient-to-r from-emerald-600 via-yellow-500 to-emerald-700 opacity-80 w-full"></div>
      </header>

      {/* Floating success toast notification */}
      {successToast && (
        <div className="fixed top-20 left-1/2 -translate-x-1/2 bg-neutral-900 border border-white/10 text-white rounded-full text-xs font-semibold px-4 py-2.5 text-center shadow-lg transition-all z-50 animate-bounce">
          {successToast}
        </div>
      )}

      {/* Main Container */}
      <main className="px-5 max-w-lg mx-auto">
        
        {/* ================= STATUS HEADER ================= */}
        <div className="mt-8 mb-8 flex flex-col items-center text-center">
          {product.status === "HALAL" && (
            <div className="relative inline-block mb-4">
              <div className="w-24 h-24 rounded-full bg-[#31c98f]/10 flex items-center justify-center success-pulse border border-[#31c98f]/30">
                <CheckCircle className="w-14 h-14 text-[#024130] fill-[#31c98f]" />
              </div>
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-[#024130] text-[#ffe088] px-4 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider border-2 border-[#fcfcff] shadow-sm">
                HALAL
              </div>
            </div>
          )}

          {product.status === "HARAM" && (
            <div className="relative inline-block mb-4">
              <div className="w-24 h-24 rounded-full bg-red-50 flex items-center justify-center border border-red-200">
                <X className="w-14 h-14 text-red-600 font-extrabold" />
              </div>
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-red-600 text-white px-4 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider border-2 border-[#fcfcff] shadow-sm">
                HARAM
              </div>
            </div>
          )}

          {product.status === "DOUBTFUL" && (
            <div className="relative inline-block mb-4">
              <div className="w-24 h-24 rounded-full bg-[#fcd34d]/10 flex items-center justify-center border border-[#ffe088]">
                <AlertTriangle className="w-14 h-14 text-[#b45309] fill-[#ffe088]" />
              </div>
              <div className="absolute -bottom-2 left-1/2 -translate-x-1/2 bg-[#b45309] text-white px-4 py-0.5 rounded-full text-[10px] font-extrabold uppercase tracking-wider border-2 border-[#fcfcff] shadow-sm">
                DOUBTFUL
              </div>
            </div>
          )}

          <h2
            className="text-2xl font-black mt-4 tracking-tight"
            style={{ color: getStatusPrimaryColor() }}
          >
            {product.productName}
          </h2>
          {product.productArabicName && (
            <p className="text-lg font-bold text-gray-400 tracking-wide mt-1" dir="rtl">
              {product.productArabicName}
            </p>
          )}
        </div>


        {/* ================= PRODUCT INFO GRID ================= */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 mb-8">
          
          {/* Main Info Card */}
          <div className="sm:col-span-2 bg-white rounded-2xl p-5 shadow-sm border border-gray-100">
            <div className="flex flex-col sm:flex-row gap-4 items-center sm:items-start">
              {product.imageUrl ? (
                <div className="w-20 h-20 flex-shrink-0 bg-gray-50 rounded-xl overflow-hidden flex items-center justify-center border border-gray-100">
                  <img
                    alt={product.productName}
                    className="w-full h-full object-contain p-2 select-none"
                    src={product.imageUrl}
                  />
                </div>
              ) : (
                <div className="w-20 h-20 flex-shrink-0 bg-slate-100 rounded-xl flex items-center justify-center text-[#024130] border border-gray-100 font-bold text-[10px] text-center p-2">
                  No Photo
                </div>
              )}
              
              <div className="flex-1 text-center sm:text-left space-y-2">
                <div className="flex flex-wrap items-center justify-center sm:justify-start gap-1.5">
                  {product.isVerifiedSource ? (
                    <span className="bg-emerald-50 text-emerald-800 border border-emerald-100 px-2.5 py-0.5 rounded-full text-[9px] font-extrabold tracking-wider uppercase">
                      Verified SKU
                    </span>
                  ) : (
                    <span className="bg-gray-100 text-neutral-500 px-2.5 py-0.5 rounded-full text-[9px] font-extrabold tracking-wider uppercase">
                      User Sourced
                    </span>
                  )}
                  {product.isVegetarian && (
                    <span className="bg-[#fed65b]/20 text-[#68521a] border border-[#fed65b]/40 px-2.5 py-0.5 rounded-full text-[9px] font-extrabold tracking-wider uppercase">
                      Vegetarian
                    </span>
                  )}
                </div>
                <p className="text-xs text-gray-500 leading-relaxed text-justify">
                  {product.message}
                </p>
              </div>
            </div>
          </div>

          {/* Trust score gauge card */}
          <div className="bg-[#024130] text-white rounded-2xl p-5 shadow-sm text-center flex flex-col justify-center items-center relative overflow-hidden">
            <div className="absolute inset-0 opacity-[0.02] bg-repeat pointer-events-none islamic-pattern bg-[url('https://lh3.googleusercontent.com/aida-public/AB6AXuCUHFKDDcp9I3RPARch0AH5RqgK-y_svhBEd1TSY6SdWG7629TkmHQYHHx9tdDVfyn63AHokc53Zg7as4s7Pv5hNJCCT_-h9_kUaKOvHtWe45Bk4JW-BDZ8TIxoLA4DCXZJ0wtdaYbj4u3SDhU7CFZnNlZvHCK-POnWT1dhC_YJFDkp0ZY44q3xegv9zlSRDOuiO4CCRC1FHIGADgl6BqbHyg_Ou7n2T2q5hqqJMgx4aFlh7qvV4GrvlMuoqVrZGqvQwU04pvFiO-A')]"></div>
            <span className="text-[#31c98f] text-[9px] font-extrabold uppercase tracking-widest mb-1 relative z-10">
              Trust Vector
            </span>
            <div className="text-[#31c98f] text-3xl font-black tracking-tight mb-1 relative z-10 font-mono">
              {product.trustScore}%
            </div>
            
            {/* Horizontal progress bar */}
            <div className="w-full bg-[#01251b] h-1.5 rounded-full overflow-hidden mt-1.5 border border-emerald-950 relative z-10">
              <div className="bg-[#31c98f] h-full" style={{ width: `${product.trustScore}%` }}></div>
            </div>
            
            <p className="text-[#ffe088] text-[9px] font-extrabold tracking-wider uppercase mt-3 relative z-10">
              {product.trustScore > 75 ? "High Certainty" : product.trustScore > 40 ? "Medium Risk" : "Unverified SKU"}
            </p>
          </div>
        </div>


        {/* ================= WARNING BLOCK FOR DEEP DETECTED HARAM ================= */}
        {product.status === "HARAM" && (
          <div className="bg-red-50 border border-red-100 rounded-xl p-4 mb-6 relative overflow-hidden">
            <div className="flex gap-2.5 items-start">
              <ShieldAlert className="w-5 h-5 text-red-600 flex-shrink-0 mt-0.5" />
              <div>
                <h4 className="text-xs font-bold text-red-950 uppercase tracking-widest mb-1 font-sans">Contaminant Alert</h4>
                <p className="text-xs text-red-700 leading-relaxed">
                  Ingredient analysis has flagged non-halal swine animal proteins or unnotified slaughter processing. Do not consume.
                </p>
              </div>
            </div>
          </div>
        )}


        {/* ================= DETAILED INGREDIENT LIST ================= */}
        <div className="bg-white rounded-2xl p-5 shadow-sm border border-gray-100 mb-8">
          <h3 className="text-xs font-extrabold text-gray-400 uppercase tracking-widest mb-4 flex items-center justify-between border-b pb-3 border-gray-100">
            <span>Ingredient Chemical Map</span>
            <span className="text-[10px] bg-slate-50 border border-slate-100 px-2 py-0.5 rounded text-neutral-500 font-mono font-semibold">
              E-NUMBER LABS
            </span>
          </h3>

          <div className="space-y-3">
            {product.ingredients.map((ing, k) => (
              <div
                key={k}
                className="flex items-center justify-between p-3 rounded-xl bg-gray-50/50 hover:bg-gray-50 transition-colors border border-gray-100"
              >
                <div className="flex items-center gap-3">
                  <div
                    className={`w-9 h-9 rounded-xl flex items-center justify-center shrink-0 ${
                      ing.category === "Haram"
                        ? "bg-red-50 text-red-600"
                        : ing.category === "Doubtful"
                        ? "bg-amber-55/20 text-amber-700"
                        : "bg-[#bdf0db]/50 text-[#024130]"
                    }`}
                  >
                    {ing.category === "Haram" ? (
                      <X className="w-4 h-4 font-bold" />
                    ) : ing.category === "Doubtful" ? (
                      <HelpCircle className="w-4 h-4" />
                    ) : (
                      <CheckCircle className="w-4 h-4" />
                    )}
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-neutral-800 truncate">{ing.name}</p>
                    <p className="text-xs font-bold text-gray-400 leading-normal" dir="rtl">
                      {ing.arabicName}
                    </p>
                  </div>
                </div>

                <div className="text-right flex flex-col items-end gap-1">
                  <span
                    className={`text-[8.5px] font-bold uppercase tracking-wider px-2 py-0.5 rounded-full border ${
                      ing.category === "Haram"
                        ? "bg-red-50/50 text-red-700 border-red-200"
                        : ing.category === "Doubtful"
                        ? "bg-amber-50/50 text-amber-700 border-amber-200"
                        : "bg-emerald-50 text-emerald-800 border-emerald-100"
                    }`}
                  >
                    {ing.category}
                  </span>
                  <span className="text-[9.5px] text-gray-400 max-w-[130px] truncate block italic">
                    {ing.reason || "Permissible"}
                  </span>
                </div>
              </div>
            ))}
          </div>

          {/* Doubtful/Warning Guidance Box */}
          {product.status === "DOUBTFUL" && (
            <div className="mt-5 p-3.5 bg-amber-50/30 rounded-xl border border-dashed border-amber-200">
              <div className="flex gap-2 items-start">
                <Info className="w-4.5 h-4.5 text-amber-600 flex-shrink-0 mt-0.5" />
                <p className="text-[11px] font-medium text-amber-800 italic leading-relaxed">
                  "Leave that which makes you doubt for that which does not make you doubt." — Prophetic Consensus guidance.
                </p>
              </div>
            </div>
          )}
        </div>


        {/* ================= DYNAMIC CALL-TO-ACTIONS ================= */}
        {product.status === "HALAL" && (
          <button
            onClick={() => triggerAction("save")}
            disabled={loadingAction !== null}
            className="w-full bg-[#024130] hover:bg-emerald-950 text-white h-14 rounded-2xl font-bold shadow-lg shadow-emerald-900/10 flex items-center justify-center gap-2 active:scale-95 transition-all text-sm border-none cursor-pointer"
          >
            {loadingAction === "save" ? (
              <span className="animate-pulse">Locking into device space...</span>
            ) : (
              <>
                <Bookmark className="w-4.5 h-4.5 fill-white text-white" />
                <span>Save to My Favorites</span>
              </>
            )}
          </button>
        )}

        {product.status === "HARAM" && (
          <div className="space-y-3">
            <button
              onClick={() => triggerAction("alternatives")}
              disabled={loadingAction !== null}
              className="w-full bg-[#024130] text-white h-14 rounded-2xl font-bold shadow-md hover:bg-emerald-950 flex items-center justify-center gap-2 transition-transform active:scale-[0.98] cursor-pointer border-none text-xs sm:text-sm"
            >
              <Sparkles className="w-4 h-4 text-yellow-400 fill-yellow-400" />
              <span>Locate Certified Halal Alternatives</span>
            </button>
            <button
              onClick={() => triggerAction("report")}
              disabled={loadingAction !== null}
              className="w-full bg-white border border-gray-200 text-gray-700 h-13 rounded-2xl font-bold hover:bg-gray-50 flex items-center justify-center gap-2 transition-transform active:scale-[0.98] cursor-pointer text-xs"
            >
              <FileText className="w-4 h-4 text-gray-500" />
              <span>Download Scientific Lab Certificate (PDF)</span>
            </button>
          </div>
        )}

        {product.status === "DOUBTFUL" && (
          <button
            onClick={() => triggerAction("review")}
            disabled={loadingAction !== null}
            className="w-full bg-[#024130] text-white h-14 rounded-2xl font-bold shadow-md hover:bg-emerald-950 flex items-center justify-center gap-2 transition-transform active:scale-95 cursor-pointer border-none text-sm"
          >
            <AlertTriangle className="w-4 h-4 text-[#ffe088]" />
            <span>Send Alert for Global Halal Council Review</span>
          </button>
        )}


        {/* ================= DECORATIVE FOOTER INFORMATION ================= */}
        <div className="mt-10 text-center pb-12 select-none">
          <Scale className="w-6 h-6 text-neutral-350 mx-auto opacity-60 mb-2" />
          <p className="text-[10.5px] text-gray-400 px-6 italic leading-relaxed">
            The evaluations represent high confidence chemical classifications. Standard food lines may update supply providers. Verify local packaging stamps frequently.
          </p>
        </div>

      </main>
    </div>
  );
}
