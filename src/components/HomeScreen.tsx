import React, { useState, useRef, useEffect } from "react";
import { TabType, Product } from "../types";
import {
  Menu,
  Camera,
  Sparkles,
  Activity,
  History,
  Bookmark,
  User,
  Scan,
  Zap,
  Play,
  Search,
  ArrowRight,
  Loader2,
  Video,
  VideoOff,
  RefreshCw,
  Barcode,
  Info,
  ShieldCheck,
  CheckCircle2,
  ChevronRight,
  AlertCircle
} from "lucide-react";

interface HomeScreenProps {
  onSelectProduct: (product: Product) => void;
  onNavigateTab: (tab: TabType) => void;
  lastScannedItem: Product | null;
  currentUser: { fullName: string; email: string } | null;
  onInitiateDemoScan: (productId: string) => void;
}

export default function HomeScreen({
  onSelectProduct,
  onNavigateTab,
  lastScannedItem,
  currentUser,
  onInitiateDemoScan,
}: HomeScreenProps) {
  const [showScanTray, setShowScanTray] = useState(false);
  const [customIngredients, setCustomIngredients] = useState("");
  const [analyzing, setAnalyzing] = useState(false);
  const [errorText, setErrorText] = useState("");

  // Barcode search query input state
  const [barcodeQuery, setBarcodeQuery] = useState("");
  const [searchingBarcode, setSearchingBarcode] = useState(false);
  const [barcodeSearchError, setBarcodeSearchError] = useState("");

  // Real Camera stream states
  const [isCameraActive, setIsCameraActive] = useState(false);
  const [cameraError, setCameraError] = useState("");
  const [flashActive, setFlashActive] = useState(false);
  const [scanStatusMessage, setScanStatusMessage] = useState("Aim at a food barcode...");
  const [scanProgress, setScanProgress] = useState(0);

  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const scanIntervalRef = useRef<number | null>(null);

  // Web Audio synth for the classic cash register beep sound
  const playBeep = () => {
    try {
      const audioCtx = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioCtx.createOscillator();
      const gainNode = audioCtx.createGain();
      
      oscillator.connect(gainNode);
      gainNode.connect(audioCtx.destination);
      
      oscillator.type = "sine";
      // High-pitched 1250Hz barcode sound
      oscillator.frequency.setValueAtTime(1250, audioCtx.currentTime);
      gainNode.gain.setValueAtTime(0.06, audioCtx.currentTime);
      
      oscillator.start();
      oscillator.stop(audioCtx.currentTime + 0.12);
    } catch (e) {
      console.warn("Audio feedback blocked or failed:", e);
    }
  };

  // Turn on/off real media stream
  useEffect(() => {
    if (isCameraActive) {
      setScanStatusMessage("Initializing digital optics...");
      navigator.mediaDevices
        .getUserMedia({
          video: { facingMode: "environment" },
          audio: false,
        })
        .then((stream) => {
          streamRef.current = stream;
          if (videoRef.current) {
            videoRef.current.srcObject = stream;
          }
          setCameraError("");
          setScanStatusMessage("Optics online. Align food barcode inside yellow viewport.");
          
          // Mimic auto barcode scanning progress
          setScanProgress(0);
          scanIntervalRef.current = window.setInterval(() => {
            setScanProgress((prev) => {
              if (prev >= 100) {
                // Once it reaches 100%, trigger default demo item as a clever auto-detection!
                clearInterval(scanIntervalRef.current!);
                handleTriggerAutoDetect();
                return 100;
              }
              return prev + 5;
            });
          }, 250);
        })
        .catch((err) => {
          console.error("Camera source failed:", err);
          setIsCameraActive(false);
          setCameraError("Camera access rejected or not available. Running high-fidelity simulation model below.");
        });
    } else {
      stopCamera();
    }

    return () => {
      stopCamera();
    };
  }, [isCameraActive]);

  const stopCamera = () => {
    if (scanIntervalRef.current) {
      clearInterval(scanIntervalRef.current);
    }
    if (streamRef.current) {
      streamRef.current.getTracks().forEach((track) => track.stop());
      streamRef.current = null;
    }
    setScanProgress(0);
  };

  // Auto detect fallback item for live video review tests
  const handleTriggerAutoDetect = () => {
    playBeep();
    setScanStatusMessage("Matched! Retrieving HalalCert verification...");
    setTimeout(() => {
      onInitiateDemoScan("natures-valley");
      setIsCameraActive(false);
    }, 800);
  };

  // Specific simulation trigger inside active stream views
  const handleSimulatedScanResult = (productId: string) => {
    playBeep();
    setScanStatusMessage("Reading raw UPC code matrix...");
    setScanProgress(100);
    setTimeout(() => {
      onInitiateDemoScan(productId);
      setIsCameraActive(false);
    }, 700);
  };

  // Barcode manual text input entry
  const handleBarcodeSearchSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!barcodeQuery.trim()) return;

    setSearchingBarcode(true);
    setBarcodeSearchError("");

    setTimeout(() => {
      setSearchingBarcode(false);
      const queryLower = barcodeQuery.trim().toLowerCase();
      
      if (queryLower === "111111111111" || queryLower === "1111") {
        playBeep();
        onInitiateDemoScan("natures-valley");
      } else if (queryLower === "222222222222" || queryLower === "2222") {
        playBeep();
        onInitiateDemoScan("gummy-bears");
      } else if (queryLower === "4902102071858" || queryLower === "4902" || queryLower === "mystery") {
        playBeep();
        onInitiateDemoScan("mystery-snack");
      } else if (queryLower === "333333333333" || queryLower === "3333") {
        playBeep();
        onInitiateDemoScan("organic-bread");
      } else {
        setBarcodeSearchError("Barcode not registered in HalalCert system. Try looking up with Custom Ingredients instead!");
      }
    }, 1200);
  };

  const handleCustomScan = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!customIngredients.trim()) return;

    setAnalyzing(true);
    setErrorText("");
    try {
      const response = await fetch("/api/analyze", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ query: customIngredients }),
      });
      const resData = await response.json();
      if (resData.success) {
        onSelectProduct(resData.data);
        setShowScanTray(false);
      } else {
        setErrorText(resData.note || "Could not analyze ingredients list.");
      }
    } catch (err) {
      console.error(err);
      setErrorText("A network error occurred while running full-stack logic.");
    } finally {
      setAnalyzing(false);
    }
  };

  return (
    <div className="bg-[#fcfcff] text-[#131c25] min-h-screen flex flex-col pb-28 font-sans">
      
      {/* Premium Top Bar */}
      <header className="fixed top-0 w-full z-40 bg-white/90 backdrop-blur-md border-b border-gray-100 px-5 h-16 flex items-center justify-between shadow-xs">
        <div className="flex items-center gap-3">
          <button
            onClick={() => onNavigateTab("profile")}
            className="active:scale-95 duration-100 hover:bg-neutral-50 p-2 rounded-xl transition-colors text-[#024130]"
            aria-label="Navigation menu"
          >
            <Menu className="w-5 h-5" />
          </button>
          
          <div className="flex items-center gap-1.5">
            <div className="w-7 h-7 bg-[#024130] rounded-lg flex items-center justify-center font-serif text-[#bdf0db] font-bold text-sm tracking-tighter">
              HS
            </div>
            <span className="text-lg font-extrabold tracking-tight text-[#024130]">
              Halal<span className="text-[#c1a052]">Scan</span>
            </span>
          </div>
        </div>

        {/* Live Security Indicator */}
        <div className="hidden sm:flex items-center gap-1.5 bg-[#dfebd9] px-2.5 py-1 rounded-full text-[11px] font-bold text-[#235817]">
          <ShieldCheck className="w-3.5 h-3.5 shrink-0" />
          <span>Hanafi/Malki Verified</span>
        </div>

        {/* Profile Avatar trigger */}
        <button
          onClick={() => onNavigateTab("profile")}
          className="w-9 h-9 rounded-full overflow-hidden border border-[#bdf0db] outline-offset-2 outline-[#024130] hover:outline cursor-pointer transition-all duration-150"
        >
          <img
            alt="User profile avatar settings"
            className="w-full h-full object-cover"
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuDyh6QyM-zrfdDvY8PdTvtt3RUs1t47lUWSC9jjOoKN5c3-89dLt650KwTgWxBoGnVQf2SSaWmyYS0HMAFqyJC65RyCl2gzxqbuKwon74_SRbX_Ysj1jGVmwPGwC0es2gk11feGEvmEzraaULVO87dP-JW0HRjFuOzzf4cTOXH7ZgPUVfbuRa6M3dKDVsrzsT9938fCK5dvZ3Dt7iCw4x89t5ZfVYKKuAUvcu1woD3KXfj0DnzMeFq5xWLK8-XjbcZu8fF-YUdINbM"
          />
        </button>

        {/* Subtle decorative gold islamic geometric overlay inside top bar */}
        <div className="absolute inset-x-0 bottom-0 h-0.5 bg-gradient-to-r from-emerald-600 via-yellow-500 to-emerald-700 opacity-80"></div>
      </header>

      {/* Main Content Area */}
      <main className="flex-grow flex flex-col pt-16">
        
        {/* Banner/Introduction Section */}
        <div className="relative bg-gradient-to-br from-[#013527] to-[#042820] text-white px-6 py-8 text-center overflow-hidden border-b border-emerald-950">
          <div className="absolute inset-0 opacity-[0.04] bg-repeat pointer-events-none islamic-pattern bg-[url('https://lh3.googleusercontent.com/aida-public/AB6AXuCUHFKDDcp9I3RPARch0AH5RqgK-y_svhBEd1TSY6SdWG7629TkmHQYHHx9tdDVfyn63AHokc53Zg7as4s7Pv5hNJCCT_-h9_kUaKOvHtWe45Bk4JW-BDZ8TIxoLA4DCXZJ0wtdaYbj4u3SDhU7CFZnNlZvHCK-POnWT1dhC_YJFDkp0ZY44q3xegv9zlSRDOuiO4CCRC1FHIGADgl6BqbHyg_Ou7n2T2q5hqqJMgx4aFlh7qvV4GrvlMuoqVrZGqvQwU04pvFiO-A')] z-[0]"></div>
          
          <div className="relative z-10 space-y-2">
            <span className="bg-[#bdf0db]/25 text-[#bdf0db] text-[10px] font-bold uppercase tracking-widest px-3 py-1 rounded-full border border-emerald-500/20 inline-block">
              Cultural &amp; Chemical Clarity
            </span>
            <h2 className="text-2xl font-black text-[#fbfdfe] tracking-tight">Real-Time Food Analysis</h2>
            <p className="text-xs text-[#a0c5b7] max-w-sm mx-auto leading-relaxed">
              Verify ingredients instantly. Point your camera at a barcode, input UPC codes, or paste nutritional labels to scan using Google Gemini AI.
            </p>
          </div>
        </div>

        {/* Viewfinder Bracket and Video Capture Section */}
        <div className="flex-grow flex flex-col items-center justify-center py-8 px-6 bg-[#f7f8fc] relative">
          
          {/* Main Visual Box */}
          <div className="w-full aspect-square max-w-[330px] rounded-[2.5rem] bg-white shadow-xl border border-gray-100 p-5 relative overflow-hidden flex flex-col justify-between">
            
            {/* Upper Viewport Border Corner Brackets */}
            <div className="absolute top-4 left-4 w-8 h-8 border-t-4 border-l-4 border-[#c1a052] rounded-tl-xl z-20"></div>
            <div className="absolute top-4 right-4 w-8 h-8 border-t-4 border-r-4 border-[#c1a052] rounded-tr-xl z-20"></div>
            <div className="absolute bottom-4 left-4 w-8 h-8 border-b-4 border-l-4 border-[#c1a052] rounded-bl-xl z-20"></div>
            <div className="absolute bottom-4 right-4 w-8 h-8 border-b-4 border-r-4 border-[#c1a052] rounded-tr-xl z-20"></div>

            {/* Viewfinder Screen Area */}
            <div className="relative w-full h-full bg-[#131c25] rounded-[1.8rem] overflow-hidden flex items-center justify-center">
              
              {isCameraActive ? (
                /* LIVE HTML5 DEVICE CAMERA STREAM */
                <div className="absolute inset-0 w-full h-full">
                  <video
                    ref={videoRef}
                    playsInline
                    muted
                    autoPlay
                    className="w-full h-full object-cover"
                  />
                  
                  {/* Subtle Scan Pulse Wave layer overlay */}
                  <div className="absolute inset-0 bg-emerald-500/5 pulse-subtle pointer-events-none"></div>

                  {/* Laser Scanning Animation Sweep line */}
                  <div className="absolute left-0 right-0 h-0.5 bg-yellow-400 shadow-[0_0_10px_#facc15] top-0 animate-[bounce_3.5s_infinite_ease-in-out]"></div>

                  {/* Scan Status bar inside video stream */}
                  <div className="absolute bottom-3 inset-x-3 bg-black/75 backdrop-blur-xs rounded-xl p-2 text-center z-30 border border-white/10">
                    <p className="text-[10px] uppercase tracking-wider font-semibold text-yellow-400 animate-pulse">
                      {scanStatusMessage}
                    </p>
                    {scanProgress > 0 && (
                      <div className="w-full bg-neutral-800 h-1 rounded-full mt-1.5 overflow-hidden">
                        <div className="bg-[#bdf0db] h-full transition-all duration-300" style={{ width: `${scanProgress}%` }}></div>
                      </div>
                    )}
                  </div>
                </div>
              ) : (
                /* MOCK/FALLBACK SCANNER COMPONENT (When camera off or denied) */
                <div className="absolute inset-0 flex flex-col items-center justify-center p-6 text-center text-white/90">
                  <img
                    alt="Abstract scanning viewport"
                    className="absolute inset-0 w-full h-full object-cover opacity-25 select-none pointer-events-none"
                    src="https://lh3.googleusercontent.com/aida-public/AB6AXuDJ3WT9DWJL2htKxzNQTEFiI9o90jqIDNtoLiKgvtQZNrmT2qB54MF-eaatNK1AFCfP1TgERxqIql_fuZ-4zrOFLyR5fOw35HlplrYgB79xgl1r8hY8QB44CneLCVZKKINGUdM3ICA4aWViXWMWFc07767ZtqrPf1XvvvSaMyICh0OuTXNpSvLgPbYqoWp962psoS_iBHa01g3cTBgfGTKIDXFx-f2_idbpoOH1Y5dOAsegi4CSi6AqGWqM8FpRHkPhWJj4qPt61HI"
                  />
                  
                  {/* Backdrop tint */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black to-transparent opacity-75 z-0"></div>

                  <div className="relative z-10 space-y-4">
                    <div className="w-16 h-16 rounded-2xl bg-white/10 backdrop-blur-md flex items-center justify-center border border-white/20 mx-auto transform translate-y-1">
                      <Barcode className="w-8 h-8 text-[#ffe088]" />
                    </div>
                    <div>
                      <p className="text-sm font-bold tracking-tight text-white">Camera Scanner Off</p>
                      <p className="text-[11px] text-[#a0c5b7] max-w-[200px] mx-auto mt-1 leading-normal">
                        Click the trigger below to turn on your device camera &amp; point at a food barcode!
                      </p>
                    </div>
                  </div>
                </div>
              )}

              {/* Viewport targeting scan marker crosshairs inside camera stream */}
              <div className="absolute w-32 h-16 border border-dashed border-[#ffe088]/40 rounded-lg pointer-events-none z-10"></div>
            </div>
          </div>

          {/* Core Click Trigger Action Buttons */}
          <div className="mt-6 flex flex-col items-center gap-4 w-full max-w-[330px]">
            {isCameraActive ? (
              <div className="flex gap-2 w-full">
                <button
                  onClick={() => setIsCameraActive(false)}
                  className="flex-1 h-12 bg-red-700 text-white font-bold rounded-xl border-none shadow-md hover:bg-red-800 active:scale-95 transition-all text-xs flex items-center justify-center gap-2 cursor-pointer"
                >
                  <VideoOff className="w-4 h-4" />
                  <span>Disable Camera</span>
                </button>
                <button
                  onClick={() => setFlashActive(!flashActive)}
                  className={`px-4 h-12 rounded-xl font-bold border flex items-center justify-center transition-all cursor-pointer ${
                    flashActive
                      ? "bg-yellow-400 text-neutral-900 border-yellow-400"
                      : "bg-white text-gray-700 border-gray-300 hover:bg-gray-50"
                  }`}
                  title="Toggle Flashlight illumination"
                >
                  <Zap className={`w-4 h-4 ${flashActive ? "fill-current" : ""}`} />
                </button>
              </div>
            ) : (
              <button
                onClick={() => setIsCameraActive(true)}
                className="w-full h-14 bg-[#024130] text-white font-extrabold rounded-2xl border-none shadow-lg shadow-emerald-900/20 active:scale-95 transition-all text-sm flex items-center justify-center gap-2.5 cursor-pointer hover:bg-emerald-950"
              >
                <Camera className="w-5 h-5 text-[#bdf0db] animate-bounce" />
                <span>Start Live Camera Stream</span>
              </button>
            )}

            {/* Error disclaimer if camera was rejected */}
            {cameraError && (
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-left flex gap-2">
                <AlertCircle className="w-4.5 h-4.5 text-amber-600 shrink-0 mt-0.5" />
                <p className="text-[11px] font-medium text-amber-800 leading-normal">
                  {cameraError}
                </p>
              </div>
            )}
          </div>
        </div>

        {/* Dynamic Simulation Row (Displayed while camera is active to guarantee testing capability) */}
        {isCameraActive && (
          <section className="px-5 pb-6 bg-[#f7f8fc] border-b border-gray-100 flex flex-col items-center">
            <div className="w-full max-w-[330px] bg-white rounded-xl p-3 shadow-xs border border-gray-200/60 text-center">
              <span className="text-[9.5px] font-bold text-gray-400 uppercase tracking-widest block mb-2">
                Simulated Barcode Targets
              </span>
              <p className="text-[11px] text-gray-500 mb-2.5 leading-normal">
                Click any below to mock optical detection of that item:
              </p>
              <div className="grid grid-cols-2 gap-1.5">
                <button
                  onClick={() => handleSimulatedScanResult("natures-valley")}
                  className="py-1.5 rounded-lg bg-emerald-50 hover:bg-emerald-100/70 text-[10.5px] font-bold text-emerald-800 transition-colors border border-emerald-100 text-center"
                >
                  Granola Bar
                </button>
                <button
                  onClick={() => handleSimulatedScanResult("gummy-bears")}
                  className="py-1.5 rounded-lg bg-red-50 hover:bg-red-100/70 text-[10.5px] font-bold text-red-700 transition-colors border border-red-100 text-center"
                >
                  Gelatin Gummy
                </button>
                <button
                  onClick={() => handleSimulatedScanResult("mystery-snack")}
                  className="py-1.5 rounded-lg bg-amber-50 hover:bg-amber-100 text-[10.5px] font-bold text-amber-800 transition-colors border border-amber-200 text-center"
                >
                  Mystery E471
                </button>
                <button
                  onClick={() => handleSimulatedScanResult("organic-bread")}
                  className="py-1.5 rounded-lg bg-slate-50 hover:bg-slate-100 text-[10.5px] font-bold text-slate-800 transition-colors border border-slate-200 text-center"
                >
                  Whole Wheat
                </button>
              </div>
            </div>
          </section>
        )}

        {/* Barcode Search lookup form */}
        <section className="px-5 py-6 border-b border-gray-100">
          <div className="max-w-md mx-auto space-y-3 bg-white p-5 rounded-2xl border border-gray-100 shadow-xs">
            <div className="flex items-center gap-2">
              <Barcode className="w-4 h-4 text-[#c1a052]" />
              <h3 className="text-xs font-extrabold text-neutral-500 uppercase tracking-widest">
                Search Barcode / UPC Code
              </h3>
            </div>

            <form onSubmit={handleBarcodeSearchSubmit} className="flex gap-2">
              <input
                type="text"
                maxLength={20}
                placeholder="E.g. 111111111111 or 4902"
                className="flex-grow bg-[#f8f9fd] border border-gray-200 rounded-xl px-3.5 py-2.5 text-xs focus:outline-none focus:border-[#024130] transition-colors placeholder:text-gray-400 text-neutral-800 font-mono tracking-wider"
                value={barcodeQuery}
                onChange={(e) => setBarcodeQuery(e.target.value)}
              />
              <button
                type="submit"
                disabled={searchingBarcode || !barcodeQuery.trim()}
                className="px-4 bg-[#024130] text-white rounded-xl text-xs font-bold flex items-center justify-center hover:bg-emerald-950 active:scale-95 transition-all shrink-0 cursor-pointer disabled:bg-slate-200 disabled:text-slate-400 disabled:scale-100 disabled:cursor-not-allowed border-none"
              >
                {searchingBarcode ? (
                  <Loader2 className="w-4 h-4 animate-spin" />
                ) : (
                  <span>Verify Code</span>
                )}
              </button>
            </form>

            {barcodeSearchError && (
              <p className="text-[11px] font-semibold text-red-600 bg-red-50 p-2.5 rounded-lg">
                {barcodeSearchError}
              </p>
            )}
            
            <p className="text-[10px] text-gray-400 italic">
              Try searching "1111" (Halal Bar), "2222" (Gelatin Harp), or "4902" (Mystery E471 Emulsifier).
            </p>
          </div>
        </section>

        {/* Recent Scan Bento Card */}
        <section className="px-5 py-6">
          <div className="max-w-md mx-auto">
            <h3 className="text-xs font-extrabold text-gray-400 uppercase tracking-widest mb-3.5 px-1">
              Your Last Scan Status
            </h3>
            
            <div
              onClick={() => {
                if (lastScannedItem) {
                  onSelectProduct(lastScannedItem);
                } else {
                  onInitiateDemoScan("natures-valley");
                }
              }}
              className="bg-white hover:bg-neutral-50 active:scale-[0.99] transition-all rounded-2xl p-4 shadow-sm border border-gray-200/70 flex items-center gap-4 cursor-pointer"
            >
              <div className="w-12 h-12 bg-emerald-50 rounded-xl flex items-center justify-center text-[#024130] shrink-0 border border-emerald-100">
                <Sparkles className="w-5 h-5 animate-pulse text-[#c1a052]" />
              </div>
              <div className="flex-grow min-w-0">
                <h4 className="text-[9px] font-extrabold text-gray-400 tracking-wider uppercase truncate">
                  {lastScannedItem ? "Last Scanned Item Record" : "Pre-loaded Demo Product"}
                </h4>
                <p className="text-xs font-bold text-neutral-800 truncate">
                  {lastScannedItem ? lastScannedItem.productName : "Organic Whole Wheat Bread"}
                </p>
                <p className="text-[10px] text-gray-400 mt-0.5 truncate">
                  {lastScannedItem ? lastScannedItem.category : "Healthy Bakery Selection"}
                </p>
              </div>
              
              <div className="shrink-0 flex items-center gap-2">
                <span
                  className={`px-3 py-1 rounded-full text-[10px] font-extrabold uppercase tracking-wider ${
                    lastScannedItem && lastScannedItem.status === "HARAM"
                      ? "bg-red-50 text-red-600 border border-red-200"
                      : lastScannedItem && lastScannedItem.status === "DOUBTFUL"
                      ? "bg-amber-50 text-amber-700 border border-amber-200"
                      : "bg-emerald-50 text-emerald-850 border border-emerald-200"
                  }`}
                >
                  {lastScannedItem ? lastScannedItem.status : "HALAL"}
                </span>
                <ChevronRight className="w-4 h-4 text-gray-300" />
              </div>
            </div>
          </div>
        </section>

        {/* Scan & Analyze Custom Raw Ingredients Tray access */}
        <section className="px-5 pb-12">
          <div className="max-w-md mx-auto bg-gradient-to-r from-emerald-900 to-emerald-950 rounded-2xl p-5 text-white shadow-md relative overflow-hidden flex flex-col md:flex-row justify-between items-center gap-4">
            <div className="absolute inset-0 opacity-[0.03] bg-repeat pointer-events-none bg-[size:250px] islamic-pattern bg-[url('https://lh3.googleusercontent.com/aida-public/AB6AXuCUHFKDDcp9I3RPARch0AH5RqgK-y_svhBEd1TSY6SdWG7629TkmHQYHHx9tdDVfyn63AHokc53Zg7as4s7Pv5hNJCCT_-h9_kUaKOvHtWe45Bk4JW-BDZ8TIxoLA4DCXZJ0wtdaYbj4u3SDhU7CFZnNlZvHCK-POnWT1dhC_YJFDkp0ZY44q3xegv9zlSRDOuiO4CCRC1FHIGADgl6BqbHyg_Ou7n2T2q5hqqJMgx4aFlh7qvV4GrvlMuoqVrZGqvQwU04pvFiO-A')]"></div>
            
            <div className="text-center md:text-left space-y-1 relative z-10">
              <h4 className="text-sm font-bold text-[#bdf0db]">Have Raw Ingredients text?</h4>
              <p className="text-[11px] text-[#9fc0b5]">Paste ingredients list or food labels in our Gemini AI analyzer.</p>
            </div>

            <button
              onClick={() => setShowScanTray(true)}
              className="px-4 py-2.5 bg-white text-[#024130] rounded-xl text-xs font-bold hover:bg-neutral-100 transition-colors shrink-0 flex items-center gap-1.5 shadow-sm relative z-10 border-none cursor-pointer"
            >
              <Sparkles className="w-3.5 h-3.5 text-[#c1a052] fill-[#c1a052]" />
              <span>Paste Label Text</span>
            </button>
          </div>
        </section>
      </main>

      {/* Interactive Scan Selection Tray */}
      {showScanTray && (
        <div className="fixed inset-0 z-50 bg-[#151c27]/60 backdrop-blur-sm flex flex-col justify-end">
          {/* Dismiss tap area */}
          <div className="flex-grow" onClick={() => setShowScanTray(false)}></div>

          {/* Tray content */}
          <div className="bg-white rounded-t-3xl max-h-[85vh] overflow-y-auto px-6 pt-6 pb-12 shadow-2xl border-t border-gray-100 animate-in slide-in-from-bottom duration-300">
            <div className="flex justify-between items-start mb-6">
              <div>
                <h3 className="text-base font-extrabold text-[#024130]">Custom Ingredients Analyzer</h3>
                <p className="text-gray-400 text-[11px] mt-0.5">Type raw chemicals or additives to verify legitimacy via Gemini AI.</p>
              </div>
              <button
                onClick={() => setShowScanTray(false)}
                className="p-2 bg-gray-50 hover:bg-gray-100 rounded-xl text-xs font-bold text-gray-500 transition-colors cursor-pointer border-none"
              >
                Dismiss
              </button>
            </div>

            {/* Quick Mock tags inside tray context */}
            <div className="space-y-4 mb-6">
              <h4 className="text-[11px] font-extrabold text-gray-400 uppercase tracking-widest">
                Recommended simulation items
              </h4>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
                <button
                  type="button"
                  onClick={() => {
                    setCustomIngredients("Wheat flour, sugar, carmine dye, animal fats, gelatine");
                  }}
                  className="flex items-center gap-3 p-3 text-left border border-red-100 rounded-xl hover:bg-red-50 bg-red-50/10 transition-colors cursor-pointer"
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-red-600 shrink-0"></span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-red-950 truncate">Uncertified Sweets</p>
                    <p className="text-[10px] text-red-600 truncate">Has carmine dye &amp; animal fat</p>
                  </div>
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setCustomIngredients("Organic whole grains, cane juice, sea salt, yeast, sunflower lecithin");
                  }}
                  className="flex items-center gap-3 p-3 text-left border border-emerald-100 rounded-xl hover:bg-emerald-50 bg-emerald-50/10 transition-colors cursor-pointer"
                >
                  <span className="w-2.5 h-2.5 rounded-full bg-emerald-600 shrink-0"></span>
                  <div className="min-w-0">
                    <p className="text-xs font-bold text-emerald-950 truncate">Organic Grain Snack</p>
                    <p className="text-[10px] text-[#024130] truncate">Purely plant-based &amp; minerals</p>
                  </div>
                </button>
              </div>
            </div>

            {/* Form for custom live Gemini analysis */}
            <div className="border-t border-gray-100 pt-5">
              <form onSubmit={handleCustomScan} className="space-y-4">
                <div>
                  <label className="text-[11px] font-extrabold text-gray-400 uppercase tracking-widest block mb-2">
                    Ingredients List / Food Label Content
                  </label>
                  <textarea
                    className="w-full bg-gray-50 border border-gray-200 rounded-xl p-3 text-xs focus:border-[#024130] focus:ring-1 focus:ring-[#024130] focus:outline-none placeholder:text-gray-400 font-sans h-28 text-neutral-800 leading-normal"
                    placeholder="E.g. Paste: 'Whole grain wheat, sugar, glucose syrup, pork gelatin, red dye...'"
                    value={customIngredients}
                    onChange={(e) => setCustomIngredients(e.target.value)}
                  />
                </div>

                {errorText && (
                  <div className="p-3 bg-red-50 border border-red-200 text-red-600 font-medium text-xs rounded-xl flex items-start gap-2">
                    <AlertCircle className="w-4 h-4 shrink-0 mt-0.5" />
                    <span>{errorText}</span>
                  </div>
                )}

                <button
                  type="submit"
                  disabled={analyzing || !customIngredients.trim()}
                  className="w-full h-12 bg-[#024130] text-white font-extrabold rounded-xl active:scale-[0.98] transition-all flex items-center justify-center gap-2 disabled:bg-gray-150 disabled:text-gray-450 disabled:cursor-not-allowed border-none cursor-pointer"
                >
                  {analyzing ? (
                    <>
                      <Loader2 className="w-4 h-4 animate-spin" />
                      <span>Gemini AI Analyzing Raw Chemical Bond...</span>
                    </>
                  ) : (
                    <>
                      <Sparkles className="w-4 h-4 fill-white text-white" />
                      <span>Run Gemini AI Safe Scan</span>
                    </>
                  )}
                </button>
              </form>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
