import React, { useState } from "react";
import { User } from "../types";
import { QrCode, User as UserIcon, Mail, Lock, ArrowRight } from "lucide-react";

interface SignupScreenProps {
  onSignupSuccess: (user: User) => void;
  onNavigateToLogin: () => void;
}

export default function SignupScreen({ onSignupSuccess, onNavigateToLogin }: SignupScreenProps) {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [agreeTos, setAgreeTos] = useState(false);
  const [errorMsg, setErrorMsg] = useState("");

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (!fullName.trim() || !email.trim() || !password.trim()) {
      setErrorMsg("All fields are required.");
      return;
    }
    if (!agreeTos) {
      setErrorMsg("You must agree to the Terms of Service & Privacy Policy.");
      return;
    }
    setErrorMsg("");
    onSignupSuccess({ fullName: fullName.trim(), email: email.trim() });
  };

  return (
    <div className="min-h-screen flex flex-col relative bg-[#f9f9ff] text-[#151c27] selection:bg-[#b0f0d6] selection:text-[#002117] overflow-x-hidden">
      {/* Background Pattern Overlay */}
      <div className="absolute inset-0 pointer-events-none opacity-[0.03] z-0 islamic-pattern bg-[url('https://lh3.googleusercontent.com/aida-public/AB6AXuDr9z0g6w2W2dHS-vxndj7us1kkGS2lRTjyMP-bCzXc4h1Kfn1_iQf01l10-gnkQgLh8-KWUqJf3E6p6V-FGHw9S0QHRKfhdHTgNpkUXmbeDPf9IkpF1KW6dvvPH3jYGinGxx-IAt9bUmh4nh5_t5gGmoOXlzRWJmISXNbUZpAQgBZ_eqkP-yZ_JgA85WAMowEa3th7slFdSJrTuiBK8IIZtIfmGDbSF11KQUX9kt-25ZcJEOTeS3dq-mEteElqorqKgK9CI6mKFKI')]"></div>

      {/* Header / TopAppBar */}
      <header className="w-full top-0 sticky bg-[#f9f9ff] shadow-sm z-50 border-b border-gray-100">
        <div className="flex items-center justify-between px-5 py-3 w-full max-w-screen-md mx-auto">
          <div className="flex items-center gap-2">
            <span className="text-2xl font-bold text-[#003527] tracking-tight">HalalScan</span>
          </div>
          <div className="w-10 h-10 rounded-full flex items-center justify-center text-[#95d3ba] bg-[#064e3b]">
            <QrCode className="w-5 h-5" />
          </div>
        </div>
      </header>

      {/* Main Container */}
      <main className="flex-grow flex flex-col items-center justify-center px-5 py-8 relative z-10">
        <div className="w-full max-w-md bg-white rounded-xl shadow-[0px_4px_20px_rgba(0,0,0,0.05)] p-6 border-t-2 border-[#fed65b]">
          {/* Header text */}
          <div className="text-center mb-8">
            <h1 className="text-3xl font-extrabold text-[#003527] tracking-tight mb-2">Create Your Account</h1>
            <p className="text-[#404944] text-sm md:text-base">Join the community for ethical food transparency.</p>
          </div>

          {/* Form */}
          <form className="space-y-5" onSubmit={handleSubmit}>
            {errorMsg && (
              <div className="p-3 bg-red-50 text-xs font-medium text-red-700 border border-red-200 rounded-lg">
                {errorMsg}
              </div>
            )}

            {/* Name */}
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-[#707974] px-1" htmlFor="name">Full Name</label>
              <div className="relative group focus-within:ring-2 focus-within:ring-[#735c00]/20 rounded-lg">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#707974] group-focus-within:text-[#003527] transition-colors">
                  <UserIcon className="w-5 h-5" />
                </span>
                <input
                  className="w-full bg-[#f9f9ff] border border-[#bfc9c3] rounded-lg py-3 pl-12 pr-4 focus:border-[#003527] focus:outline-none transition-all placeholder:text-[#bfc9c3] text-[#151c27]"
                  id="name"
                  placeholder="Enter your full name"
                  type="text"
                  value={fullName}
                  onChange={(e) => setFullName(e.target.value)}
                />
              </div>
            </div>

            {/* Email */}
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-[#707974] px-1" htmlFor="email">Email Address</label>
              <div className="relative group focus-within:ring-2 focus-within:ring-[#735c00]/20 rounded-lg">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#707974] group-focus-within:text-[#003527] transition-colors">
                  <Mail className="w-5 h-5" />
                </span>
                <input
                  className="w-full bg-[#f9f9ff] border border-[#bfc9c3] rounded-lg py-3 pl-12 pr-4 focus:border-[#003527] focus:outline-none transition-all placeholder:text-[#bfc9c3] text-[#151c27]"
                  id="email"
                  placeholder="email@example.com"
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
              </div>
            </div>

            {/* Password */}
            <div className="flex flex-col gap-1">
              <label className="text-xs font-semibold text-[#707974] px-1" htmlFor="password">Password</label>
              <div className="relative group focus-within:ring-2 focus-within:ring-[#735c00]/20 rounded-lg">
                <span className="absolute left-4 top-1/2 -translate-y-1/2 text-[#707974] group-focus-within:text-[#003527] transition-colors">
                  <Lock className="w-5 h-5" />
                </span>
                <input
                  className="w-full bg-[#f9f9ff] border border-[#bfc9c3] rounded-lg py-3 pl-12 pr-4 focus:border-[#003527] focus:outline-none transition-all placeholder:text-[#bfc9c3] text-[#151c27]"
                  id="password"
                  placeholder="••••••••"
                  type="password"
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                />
              </div>
            </div>

            {/* Terms Checkbox */}
            <div className="flex items-start gap-3 py-1">
              <input
                className="mt-1 w-5 h-5 rounded border-[#bfc9c3] text-[#003527] focus:ring-[#003527] cursor-pointer"
                id="tos"
                type="checkbox"
                checked={agreeTos}
                onChange={(e) => setAgreeTos(e.target.checked)}
              />
              <label className="text-xs md:text-sm text-[#404944] leading-relaxed cursor-pointer select-none" htmlFor="tos">
                I agree to the{" "}
                <span className="text-[#003527] font-semibold underline underline-offset-4 hover:opacity-85 transition-opacity">
                  Terms of Service
                </span>{" "}
                and{" "}
                <span className="text-[#003527] font-semibold underline underline-offset-4 hover:opacity-85 transition-opacity">
                  Privacy Policy
                </span>
                .
              </label>
            </div>

            {/* Action Submit */}
            <button
              className="w-full bg-[#064e3b] hover:bg-[#064e3b]/90 text-[#80bea6] py-3 rounded-lg font-bold shadow-md hover:shadow-lg active:scale-[0.98] transition-all flex items-center justify-center gap-2 cursor-pointer"
              type="submit"
            >
              <span>Create Account</span>
              <ArrowRight className="w-5 h-5 text-[#80bea6]" />
            </button>
          </form>

          {/* Social Sign up */}
          <div className="flex items-center gap-2 my-6">
            <div className="flex-grow h-[1px] bg-[#bfc9c3]"></div>
            <span className="text-xs font-medium text-[#707974] tracking-wider uppercase">Or sign up with</span>
            <div className="flex-grow h-[1px] bg-[#bfc9c3]"></div>
          </div>

          <div className="grid grid-cols-2 gap-3">
            <button
              onClick={() => onSignupSuccess({ fullName: "Demo User", email: "demo@halalscan.com" })}
              className="flex items-center justify-center gap-2 border border-[#bfc9c3] py-2 rounded-lg hover:bg-neutral-50 active:scale-95 transition-all text-sm font-medium text-[#151c27] cursor-pointer"
            >
              <img
                alt="Google"
                className="w-5 h-5"
                src="https://lh3.googleusercontent.com/aida-public/AB6AXuAAoKazFhQXA4mWVMHaNgTgZjmNCpK-btjn0Ut7O4B1f9aURUn7GWFI0kSokgC8FGzZZiL9qoA5ejbyB_dMi2_LlQjSwm5TwFo3ta7xs0N5-ihsrYka3wJWgRG7pjGjADM0JBOOlKTFuXPBmGT4g0nPfkvM0UEO2tPCaBqS-HH3znCfqvtA8-ZnNOTE8SIcN8kmmP2UvOvQ01sTf9-IyTKmIOObZWsuMc9T48rHScFfhIYirtqSVdj0jFwiMCBbgkH2EJvxkCTJk20"
              />
              <span>Google</span>
            </button>

            <button
              onClick={() => onSignupSuccess({ fullName: "Facebook Friend", email: "fb@halalscan.com" })}
              className="flex items-center justify-center gap-2 border border-[#bfc9c3] py-2 rounded-lg hover:bg-neutral-50 active:scale-95 transition-all text-sm font-medium text-[#151c27] cursor-pointer"
            >
              <span className="text-[#1877F2] font-semibold text-lg flex items-center justify-center">f</span>
              <span>Facebook</span>
            </button>
          </div>

          {/* Prompt Login */}
          <div className="mt-8 text-center">
            <p className="text-sm text-[#404944]">
              Already have an account?{" "}
              <button
                onClick={onNavigateToLogin}
                className="text-[#735c00] font-bold hover:underline transition-all cursor-pointer bg-transparent border-none appearance-none"
              >
                Login
              </button>
            </p>
          </div>
        </div>

        {/* Decorative elements */}
        <div className="mt-8 opacity-25 max-w-sm w-full flex flex-col items-center gap-1">
          <div className="w-full h-1 bg-[#fed65b] rounded-full"></div>
          <div className="w-2/3 h-1 bg-[#fed65b] rounded-full"></div>
        </div>
      </main>
    </div>
  );
}
