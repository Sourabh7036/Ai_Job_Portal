import { useState } from "react";
// import { Eye } from "lucide-react";
import {
  Mail,
  Lock,
  Eye,
  EyeOff,
  User,
  ArrowRight,
  LogIn,
  ShieldCheck,
  KeyRound,
} from "lucide-react";

export default function Login() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = (e) => {
    e.preventDefault();
    console.log(email, password);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-[#F8F9FB] p-4 font-sans text-slate-900">
      <div className="flex flex-col items-center mb-6">
        <div className="w-16 h-16 rounded-2xl shadow-sm mb-4 overflow-hidden border border-slate-200/60 bg-white flex items-center justify-center">
          {/* Using a placeholder for the brain icon */}
          <span className="text-3xl">🧠</span>
        </div>
        <h1 className="text-xl font-semibold text-slate-800 mb-1">
          Welcome back
        </h1>
        <p className="text-slate-500 text-sm">
          Access your AI Talent Hub dashboard
        </p>
      </div>

      <div className="bg-white rounded-2xl shadow-[0_4px_24px_rgba(0,0,0,0.02)] w-full max-w-md p-6 border border-slate-100">
        <div className="flex gap-3 mb-5">
          <button className="flex-1 flex items-center justify-center gap-2 border border-slate-200/80 rounded-lg py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
            <svg className="w-5 h-5" viewBox="0 0 24 24">
              <path
                d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z"
                fill="#4285F4"
              />
              <path
                d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z"
                fill="#34A853"
              />
              <path
                d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z"
                fill="#FBBC05"
              />
              <path
                d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z"
                fill="#EA4335"
              />
            </svg>
            Google
          </button>
          <button className="flex-1 flex items-center justify-center gap-2 border border-slate-200/80 rounded-lg py-2 text-sm font-medium text-slate-700 hover:bg-slate-50 transition-colors">
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="#0A66C2">
              <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V9h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.601 0 4.267 2.37 4.267 5.455v6.286zM5.337 7.433c-1.144 0-2.063-.926-2.063-2.065 0-1.138.92-2.063 2.063-2.063 1.14 0 2.064.925 2.064 2.063 0 1.139-.925 2.065-2.064 2.065zm1.782 13.019H3.555V9h3.564v11.452zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.222 0h.003z" />
            </svg>
            LinkedIn
          </button>
        </div>

        <div className="flex items-center gap-4 mb-5">
          <div className="h-px bg-slate-100 flex-1"></div>
          <span className="text-xs font-semibold text-slate-500 uppercase tracking-widest">
            Or Email
          </span>
          <div className="h-px bg-slate-100 flex-1"></div>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-1">
            <label
              htmlFor="email"
              className="block text-sm font-medium text-slate-700"
            >
              Email Address
            </label>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
                <Mail size={20}/>
              </div>
              <input
                type="email"
                id="email"
                placeholder="name@company.com"
                className="w-full pl-10 pr-4 py-2 bg-[#F8F9FA] border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-1 focus:ring-[#3525E6] focus:border-[#3525E6] transition-all placeholder:text-slate-400"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                required
              />
            </div>
          </div>

          <div className="space-y-1">
            <div className="flex items-center justify-between">
              <label
                htmlFor="password"
                className="block text-sm font-medium text-slate-700"
              >
                Password
              </label>
              <a
                href="#"
                className="text-sm font-medium text-[#3525E6] hover:text-blue-800 transition-colors"
              >
                Forgot password?
              </a>
            </div>
            <div className="relative">
              <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none text-slate-400">
              <Lock size={20}/>
              </div>
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                placeholder="••••••••"
                className="w-full pl-10 pr-10 py-2 bg-[#F8F9FA] border border-slate-200 rounded-lg text-sm text-slate-800 focus:outline-none focus:ring-1 focus:ring-[#3525E6] focus:border-[#3525E6] transition-all placeholder:text-slate-400 tracking-wider"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="absolute inset-y-0 right-0 pr-3 flex items-center text-slate-400 hover:text-slate-600 transition-colors"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? <Eye size={20} /> : <EyeOff size={20} />}
              </button>
            </div>
          </div>

          <div className="flex items-center py-1">
            <input
              id="remember-me"
              type="checkbox"
              className="w-4 h-4 rounded border-slate-300 text-[#3525E6] focus:ring-[#3525E6]/20 bg-white"
            />
            <label
              htmlFor="remember-me"
              className="ml-2 block text-sm text-slate-600"
            >
              Remember me for 30 days
            </label>
          </div>

          <button
            type="submit"
            className="w-full flex items-center justify-center gap-2 bg-[#3525E6] hover:bg-[#2c1fb9] text-white py-2.5 rounded-lg text-sm font-medium transition-colors mt-2"
          >
            Sign in to Hub
            
           <LogIn size={20}/>
          </button>
        </form>
      </div>

      <p className="mt-6 text-sm text-slate-500">
        New here?{" "}
        <a
          href="#"
          className="font-medium text-[#3525E6] hover:text-blue-800 transition-colors"
        >
          Create an account
        </a>
      </p>
    </div>
  );
}
