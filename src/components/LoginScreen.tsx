import React, { useState } from "react";
import { User } from "../types";
import { QrCode, Mail, Lock, ArrowRight, Smartphone } from "lucide-react";

interface LoginScreenProps {
  onLoginSuccess: (user: User) => void;
  onNavigateToSignup: () => void;
}

export default function LoginScreen({ onLoginSuccess, onNavigateToSignup }: LoginScreenProps) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!email.trim() || !password.trim()) {
      setErrorMsg("Please enter both your email and password.");
      return;
    }
    setErrorMsg("");
    // Standard mock user login simulation
    onLoginSuccess({
      fullName: email.split("@")[0].charAt(0).toUpperCase() + email.split("@")[0].slice(1),
      email: email.trim(),
    });
  };

  return (
    <div className="bg-[#f9f9ff] text-[#151c27] min-h-screen flex flex-col items-center overflow-x-hidden select-none pb-12">
      {/* Top Branding & Pattern Section */}
      <header className="w-full relative overflow-hidden h-[265px] bg-gradient-to-b from-[#003527] to-[#004f34] flex flex-col items-center justify-center text-white text-center">
        {/* Subtle Pattern Overlay */}
        <div className="absolute inset-0 opacity-15 bg-[radial-gradient(#ffe088_0.5px,transparent_0.5px),radial-gradient(#ffe088_0.5px,#f9f9ff_0.5px)] bg-[size:20px_20px] bg-[position:0_0,10px_10px] pointer-events-none"></div>

        {/* Logo & Brand */}
        <div className="relative z-10 flex flex-col items-center">
          <div className="bg-[#064e3b] p-4 rounded-xl shadow-lg border border-[#ffe088]/30 mb-4 animate-pulse">
            <QrCode className="w-12 h-12 text-[#80bea6]" />
          </div>
          <h1 className="text-3xl font-extrabold tracking-tight">HalalScan</h1>
          <p className="text-xs font-semibold uppercase tracking-widest text-[#ffe088] mt-1 opacity-90">Ethical Transparency</p>
        </div>
      </header>

      {/* Main Content Canvas */}
      <main className="w-full max-w-md px-5 -mt-10 relative z-20">
        {/* Login Card */}
        <div className="bg-white rounded-xl shadow-xl p-6 border-t-2 border-[#ffe088]">
          <div className="mb-6">
            <h2 className="text-2xl font-bold text-[#003527]">Welcome to HalalScan</h2>
            <p className="text-[#404944] text-xs mt-1">Please sign in to verify your favorite products and history.</p>
          </div>

          {/* Form */}
          <form className="space-y-5" onSubmit={handleSubmit}>
            {errorMsg && (
              <div className="p-3 bg-red-50 text-xs font-medium text-red-700 border border-red-200 rounded-lg">
                {errorMsg}
              </div>
            )}

            {/* Email */}
            <div className="space-y-1">
              <label className="text-xs font-semibold text-[#404944] ml-1" htmlFor="email">Email Address</label>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#707974]">
                  <Mail className="w-5 h-5" />
                </span>
                <input
                  className="w-full pl-12 pr-4 py-3 bg-[#f9f9ff] border border-[#bfc9c3] rounded-lg focus:border-[#735c00] focus:ring-1 focus:ring-[#735c00] focus:outline-none transition-all placeholder:text-[#bfc9c3]"
                  id="email"
                  placeholder="name@example.com"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            {/* Password */}
            <div className="space-y-1">
              <div className="flex justify-between items-center px-1">
                <label className="text-xs font-semibold text-[#404944]" htmlFor="password">Password</label>
                <button
                  type="button"
                  onClick={() => alert("Password reset link is simulated successfully!")}
                  className="text-[#735c00] text-xs font-medium hover:underline cursor-pointer bg-transparent border-none appearance-none"
                >
                  Forgot Password?
                </button>
              </div>
              <div className="relative">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#707974]">
                  <Lock className="w-5 h-5" />
                </span>
                <input
                  className="w-full pl-12 pr-4 py-3 bg-[#f9f9ff] border border-[#bfc9c3] rounded-lg focus:border-[#735c00] focus:ring-1 focus:ring-[#735c00] focus:outline-none transition-all placeholder:text-[#bfc9c3]"
                  id="password"
                  placeholder="••••••••"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            {/* Trigger Button */}
            <button
              className="w-full bg-[#003527] border-none text-white font-bold py-3 rounded-lg shadow-md hover:shadow-lg active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer mt-2"
              type="submit"
            >
              <span>Log In</span>
              <ArrowRight className="w-5 h-5" />
            </button>
          </form>

          {/* Divider */}
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-[#bfc9c3] opacity-30"></div>
            </div>
            <div className="relative flex justify-center text-xs">
              <span className="px-3 bg-white text-[#404944] text-xs font-medium uppercase tracking-wider">Or continue with</span>
            </div>
          </div>

          {/* Social Logins */}
          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => onLoginSuccess({ fullName: "Google Friend", email: "google@halalscan.com" })}
              className="flex items-center justify-center gap-2 py-3 px-4 bg-white border border-[#bfc9c3] rounded-lg hover:bg-neutral-50 active:scale-95 transition-all text-sm font-semibold text-[#151c27] cursor-pointer"
            >
              <img
                alt="Google"
                className="w-5 h-5"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAAoKazFhQXA4mWVMHaNgTgZjmNCpK-btjn0Ut7O4B1f9aURUn7GWFI0kSokgC8FGzZZiL9qoA5ejbyB_dMi2_LlQjSwm5TwFo3ta7xs0N5-ihsrYka3wJWgRG7pjGjADM0JBOOlKTFuXPBmGT4g0nPfkvM0UEO2tPCaBqS-HH3znCfqvtA8-ZnNOTE8SIcN8kmmP2UvOvQ01sTf9-IyTKmIOObZWsuMc9T48rHScFfhIYirtqSVdj0jFwiMCBbgkH2EJvxkCTJk20"
              />
              <span>Google</span>
            </button>
            <button
              onClick={() => onLoginSuccess({ fullName: "Apple Fan", email: "apple@halalscan.com" })}
              className="flex items-center justify-center gap-2 py-3 px-4 bg-white border border-[#bfc9c3] rounded-lg hover:bg-neutral-50 active:scale-95 transition-all text-sm font-semibold text-[#151c27] cursor-pointer"
            >
              <Smartphone className="w-5 h-5 text-neutral-800" />
              <span>Apple</span>
            </button>
          </div>
        </div>

        {/* Bottom CTA to sign up */}
        <div className="mt-8 text-center bg-white/40 backdrop-blur-md rounded-xl p-4 border border-[#bfc9c3]/10">
          <p className="text-[#404944] text-sm">
            Don't have an account?{" "}
            <button
              onClick={onNavigateToSignup}
              className="text-[#003527] font-bold hover:underline transition-all bg-transparent border-none appearance-none cursor-pointer"
            >
              Sign Up Now
            </button>
          </p>
        </div>
      </main>

      {/* Footer decorator */}
      <footer className="mt-auto w-full h-12 relative overflow-hidden flex items-end">
        <div className="w-full h-full opacity-30 bg-[#f9f9ff] bg-[radial-gradient(#ffe088_0.5px,transparent_0.5px),radial-gradient(#ffe088_0.5px,#f9f9ff_0.5px)] bg-[size:20px_20px]"></div>
      </footer>
    </div>
  );
}
