import React, { useState, useEffect } from "react";
import { Product, TabType, User } from "./types";
import SignupScreen from "./components/SignupScreen";
import LoginScreen from "./components/LoginScreen";
import HomeScreen from "./components/HomeScreen";
import HistoryScreen from "./components/HistoryScreen";
import SavedScreen from "./components/SavedScreen";
import ProfileScreen from "./components/ProfileScreen";
import ResultDetails from "./components/ResultDetails";
import { Home, History, Bookmark, User as UserIcon } from "lucide-react";

// Predefined demo fallback products matching screen results
const OFFLINE_DB: Record<string, Product> = {
  "natures-valley": {
    id: "natures-valley",
    barcode: "111111111111",
    productName: "Nature's Valley Granola Bar",
    productArabicName: "شوفان ناتشرز فالي غرانولا",
    category: "Granola Bar",
    status: "HALAL",
    message: "A crunchy granola bar made with whole grain oats and honey. Produced in a facility that strictly follows Halal compliance for this specific SKU.",
    trustScore: 98,
    isVegetarian: true,
    isVerifiedSource: true,
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuC4f1dYjNJxIN_pu-tgspjgHvybvuDJpaJaTq1cDVRcXMPDJw1p_Z82FktdXbSj5CUSgpuZO_ukeKSElTcZ5OM4dtp1CvvYVX3ZXfTNO9nLJym6U39qLQJI4G9M9EG5k3EcW5bLFjmzI3JMrzk3_69wcfVsJ49vG5h_6hbtI1wyVusM3vyTuJMUp_6O1sMva5pfxFR1P2zy29lxo6ne6FUSbvxpF33gXw5yCiO2oEkd1OElH9evOIlyexKf6UiSrX-zRGyJb9Exp1Q",
    ingredients: [
      { name: "Whole Grain Oats", arabicName: "شوفان كامل الحبة", category: "Halal", reason: "Naturally sourced whole grain cereal. Safe and wholesome.", icon: "eco" },
      { name: "Cane Sugar", arabicName: "سكر القصب", category: "Halal", reason: "Plant-derived natural sweetener.", icon: "nutrition" },
      { name: "Soy Lecithin", arabicName: "ليسيثين الصويا", category: "Halal", reason: "Emulsifier extracted from plant-based soybeans.", icon: "science" },
      { name: "Honey", arabicName: "عسل", category: "Halal", reason: "Pure organic bee product explicitly permitted in Quran.", icon: "water_drop" }
    ]
  },
  "gummy-bears": {
    id: "gummy-bears",
    barcode: "222222222222",
    productName: "Gelatin Gummy Bears",
    productArabicName: "حلوى الجيلاتين جيلو",
    category: "Confectionery",
    status: "HARAM",
    message: "This product contains ingredients derived from non-halal sources. Specifically, the gelatin used is identified as pork-based, which is strictly prohibited in Islamic dietary laws.",
    trustScore: 100,
    isVegetarian: false,
    isVerifiedSource: false,
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDsw5CbRdnviRPOjBtCrhBw2WeHhqQ-TUVU9HPxAWFSBZ4jvqB41mH7gCuTmO3e2zDKEbVot2ri17aoO7su4bf5oqlPnsd5snqyivYdpaIgzSSacE5u-jpELCRnsfS0b6-KxFdi4rGZ9KUB7LctJRt176bJavhXY-15cqV0I2OmeqaDgA1V140VUc2gLU-H0HMr40zsVK4UPSamvzsf6ALDmayjS5UxJ49N5fMGk4dlPcrk5PWbj_RHz1qCEtWsAw4MTodk1n3VE4Q",
    ingredients: [
      { name: "Pork-based Gelatin", arabicName: "جيلاتين خنزير", category: "Haram", reason: "Gelatin derived from pig bone/skin is strictly prohibited in Islam.", icon: "report_problem" },
      { name: "Sugar", arabicName: "سكر", category: "Halal", reason: "Refined sugar, permissible plant extraction." },
      { name: "Glucose Syrup", arabicName: "شراب الجلوكوز", category: "Halal", reason: "Permitted starch hydrolysate." },
      { name: "Citric Acid", arabicName: "حمض الستريك", category: "Halal", reason: "Organic fruit-derived acid catalyst." },
      { name: "Fruit Concentrates", arabicName: "مركزات الفاكهة", category: "Halal", reason: "Natural juice concentrates." },
      { name: "Beeswax", arabicName: "شمع العسل", category: "Halal", reason: "Permitted natural glazing agent." }
    ]
  },
  "mystery-snack": {
    id: "mystery-snack",
    barcode: "4902102071858",
    productName: "Mystery Snack",
    productArabicName: "سناك مبهم",
    category: "Confectionery",
    status: "DOUBTFUL",
    message: "Further verification is required to determine the status of this product due to ambiguous emulsifiers (E471).",
    trustScore: 45,
    isVegetarian: null,
    isVerifiedSource: false,
    imageUrl: "https://lh3.googleusercontent.com/aida-public/AB6AXuDCcP-DOODLlz2-1EgQgwDqWRuJVvbYIOHXdrD9F4TxPqBjLVvW4c7KQL-kvUEZIHf-kGZqhcZdhv7lPlcUy95-Ka16BdwcFzD50UwU6ePfFhdOk7eWKrvbc_k_hQsBf1DCNU8t3QJXZXhCwEALLQPsfWDuI1yw0g4qQWPHd-o6rtCPtqJAZmP8NWhu9bKx4D9T2WrNOPGsBbsuB6z_X6eGmpPKxnMwmDVyr2Q8rKyVo2eQWKBGCk8Xi5Xk99rqG-2b8IDDtM3Howg",
    ingredients: [
      { name: "E471 (Emulsifier)", arabicName: "إي ٤٧١", category: "Doubtful", reason: "Source unknown (Could be plant-derived or animal-derived fat). If animal fat, depends on slaughter compliance.", icon: "help" },
      { name: "Sugar", arabicName: "سكر", category: "Halal", reason: "Standard refined cane or beet sugar.", icon: "eco" },
      { name: "Wheat Flour", arabicName: "دقيق القمح", category: "Halal", reason: "Cereal flour, clean and safe.", icon: "eco" },
      { name: "Palm Oil", arabicName: "زيت النخيل", category: "Halal", reason: "Plant lipid, 100% halal." },
      { name: "Salt", arabicName: "ملح طعام", category: "Halal", reason: "Mineral table salt." },
      { name: "Yeast", arabicName: "خميرة", category: "Halal", reason: "Permitted standard fungal culture yeast." }
    ]
  },
  "organic-bread": {
    id: "organic-bread",
    barcode: "333333333333",
    productName: "Organic Whole Wheat Bread",
    productArabicName: "خبز القمح الكامل العضوي",
    category: "Bakery",
    status: "HALAL",
    message: "100% plant-based organic whole wheat bread. Free from non-halal dough conditioners or animal enzymes.",
    trustScore: 99,
    isVegetarian: true,
    isVerifiedSource: true,
    imageUrl: "",
    ingredients: [
      { name: "Organic Whole Wheat Flour", arabicName: "دقيق قمح كامل عضوي", category: "Halal", reason: "Clean, natural cereal grain." },
      { name: "Water", arabicName: "ماء خالص", category: "Halal", reason: "Pure life mineral, halal." },
      { name: "Yeast", arabicName: "خميرة", category: "Halal", reason: "Permitted standard fungal culture enzyme." },
      { name: "Sea Salt", arabicName: "ملح البحر", category: "Halal", reason: "Mineral kosher salt." }
    ]
  }
};

export default function App() {
  const [currentUser, setCurrentUser] = useState<User | null>(null);
  const [authMode, setAuthMode] = useState<"login" | "signup">("login");
  const [currentTab, setCurrentTab] = useState<TabType>("home");
  const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);

  const [historyList, setHistoryList] = useState<Product[]>([]);
  const [savedList, setSavedList] = useState<Product[]>([]);

  // On mount: fetch user session and lists
  useEffect(() => {
    const storedUser = localStorage.getItem("halalscan_user");
    if (storedUser) {
      setCurrentUser(JSON.parse(storedUser));
    }

    const storedSaved = localStorage.getItem("halalscan_saved");
    if (storedSaved) {
      setSavedList(JSON.parse(storedSaved));
    }

    const storedHistory = localStorage.getItem("halalscan_history");
    if (storedHistory) {
      setHistoryList(JSON.parse(storedHistory));
    } else {
      // Preload scanning list so design screens look complete and alive!
      const initialHistory = [OFFLINE_DB["organic-bread"], OFFLINE_DB["mystery-snack"]];
      setHistoryList(initialHistory);
      localStorage.setItem("halalscan_history", JSON.stringify(initialHistory));
    }
  }, []);

  const handleSignupSuccess = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem("halalscan_user", JSON.stringify(user));
  };

  const handleLoginSuccess = (user: User) => {
    setCurrentUser(user);
    localStorage.setItem("halalscan_user", JSON.stringify(user));
  };

  const handleLogout = () => {
    setCurrentUser(null);
    localStorage.removeItem("halalscan_user");
    setCurrentTab("home");
    setSelectedProduct(null);
  };

  const handleResetApp = () => {
    localStorage.clear();
    setHistoryList([OFFLINE_DB["organic-bread"], OFFLINE_DB["mystery-snack"]]);
    setSavedList([]);
    setSelectedProduct(null);
    setCurrentTab("home");
  };

  const handleSelectProduct = (product: Product) => {
    setSelectedProduct(product);

    // Save newly viewed products to history if not duplicate
    const updated = [product, ...historyList.filter((item) => item.id !== product.id)];
    setHistoryList(updated);
    localStorage.setItem("halalscan_history", JSON.stringify(updated));
  };

  const handleSaveProduct = (product: Product) => {
    const exists = savedList.some((p) => p.id === product.id);
    let updated: Product[];
    if (exists) {
      updated = savedList.filter((p) => p.id !== product.id);
    } else {
      updated = [product, ...savedList];
    }
    setSavedList(updated);
    localStorage.setItem("halalscan_saved", JSON.stringify(updated));
  };

  const handleInitiateDemoScan = (productId: string) => {
    const matched = OFFLINE_DB[productId];
    if (matched) {
      handleSelectProduct(matched);
    }
  };

  // If no user session, render the responsive authentication route views
  if (!currentUser) {
    return authMode === "signup" ? (
      <SignupScreen
        onSignupSuccess={handleSignupSuccess}
        onNavigateToLogin={() => setAuthMode("login")}
      />
    ) : (
      <LoginScreen
        onLoginSuccess={handleLoginSuccess}
        onNavigateToSignup={() => setAuthMode("signup")}
      />
    );
  }

  // If a product is currently open, show detailed analysis (Overrides layout tabs)
  if (selectedProduct) {
    return (
      <ResultDetails
        product={selectedProduct}
        onBack={() => setSelectedProduct(null)}
        onSaveProduct={handleSaveProduct}
        savedList={savedList}
      />
    );
  }

  return (
    <div className="bg-[#f9f9ff] text-[#151c27] min-h-screen relative font-sans">
      {/* Dynamic Tab Contents */}
      {currentTab === "home" && (
        <HomeScreen
          onSelectProduct={handleSelectProduct}
          onNavigateTab={setCurrentTab}
          lastScannedItem={historyList.length > 0 ? historyList[0] : null}
          currentUser={currentUser}
          onInitiateDemoScan={handleInitiateDemoScan}
        />
      )}

      {currentTab === "history" && (
        <HistoryScreen
          historyList={historyList}
          onSelectProduct={handleSelectProduct}
          onClearHistory={() => {
            setHistoryList([]);
            localStorage.setItem("halalscan_history", JSON.stringify([]));
          }}
        />
      )}

      {currentTab === "saved" && (
        <SavedScreen
          savedList={savedList}
          onSelectProduct={handleSelectProduct}
          onRemoveFromSaved={handleSaveProduct}
        />
      )}

      {currentTab === "profile" && (
        <ProfileScreen
          currentUser={currentUser}
          onLogout={handleLogout}
          onResetApp={handleResetApp}
          scansCount={historyList.length}
          favoritesCount={savedList.length}
        />
      )}

      {/* Persistent Beautiful Bottom Navigation Bar (Matching Screens exactly) */}
      <nav className="fixed bottom-0 left-0 right-0 w-full z-40 rounded-t-xl bg-white shadow-[0px_-4px_20px_rgba(0,0,0,0.05)] border-t border-gray-100 flex justify-around items-center h-20 px-2 select-none">
        
        {/* Home Tab Trigger */}
        <button
          onClick={() => {
            setSelectedProduct(null);
            setCurrentTab("home");
          }}
          className={`flex flex-col items-center justify-center transition-all duration-200 active:scale-90 px-4 py-1.5 rounded-full cursor-pointer border-none bg-transparent ${
            currentTab === "home"
              ? "bg-[#064e3b] text-white"
              : "text-[#404944] hover:bg-neutral-50"
          }`}
        >
          <Home className={`w-5 h-5 ${currentTab === "home" ? "stroke-white fill-white" : ""}`} />
          <span className="text-xs font-semibold mt-1">Home</span>
        </button>

        {/* History Tab Trigger */}
        <button
          onClick={() => {
            setSelectedProduct(null);
            setCurrentTab("history");
          }}
          className={`flex flex-col items-center justify-center transition-all duration-200 active:scale-90 px-4 py-1.5 rounded-full cursor-pointer border-none bg-transparent ${
            currentTab === "history"
              ? "bg-[#064e3b] text-white"
              : "text-[#404944] hover:bg-neutral-50"
          }`}
        >
          <History className="w-5 h-5" />
          <span className="text-xs font-semibold mt-1">History</span>
        </button>

        {/* Saved Favorites Trigger */}
        <button
          onClick={() => {
            setSelectedProduct(null);
            setCurrentTab("saved");
          }}
          className={`flex flex-col items-center justify-center transition-all duration-200 active:scale-90 px-4 py-1.5 rounded-full cursor-pointer border-none bg-transparent ${
            currentTab === "saved"
              ? "bg-[#064e3b] text-white"
              : "text-[#404944] hover:bg-neutral-50"
          }`}
        >
          <Bookmark className={`w-5 h-5 ${currentTab === "saved" ? "fill-[#ffe088] text-[#ffe088]" : ""}`} />
          <span className="text-xs font-semibold mt-1">Saved</span>
        </button>

        {/* Profile Settings Trigger */}
        <button
          onClick={() => {
            setSelectedProduct(null);
            setCurrentTab("profile");
          }}
          className={`flex flex-col items-center justify-center transition-all duration-200 active:scale-90 px-4 py-1.5 rounded-full cursor-pointer border-none bg-transparent ${
            currentTab === "profile"
              ? "bg-[#064e3b] text-white"
              : "text-[#404944] hover:bg-neutral-50"
          }`}
        >
          <UserIcon className="w-5 h-5" />
          <span className="text-xs font-semibold mt-1">Profile</span>
        </button>
      </nav>
    </div>
  );
}
