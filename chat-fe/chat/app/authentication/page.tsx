'use client';

import { useState } from "react";
import { useRouter } from "next/navigation";
import { registerUser, login } from "../../src/services/authService";
import type { LoginRequest } from "../../src/types/auth";
import type { CreateUserRequest } from "../../src/types/user";

export default function AuthenticationPage() {
  const router = useRouter();
  const [mode, setMode] = useState<"login" | "register">("login");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [username, setUsername] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [showPassword, setShowPassword] = useState(false);

  const apiBase = process.env.NEXT_PUBLIC_API_BASE || "http://localhost:8080";

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError(null);
    if (!email || !password || (mode === "register" && !username.trim())) {
      setError(mode === "register" ? "Vui lòng nhập username, email và mật khẩu" : "Vui lòng nhập email và mật khẩu");
      return;
    }
    setLoading(true);
    try {
      if (mode === "register") {
        const body: CreateUserRequest = { username: username.trim(), email, password };
        const res = await registerUser(body);
        if (res.code !== 200) throw new Error(res.message || "Đăng ký thất bại");
        setMode("login");
      } else {
        const body: LoginRequest = { email, password };
        const res = await login(body);
        if (res.code !== 200) throw new Error(res.message || "Đăng nhập thất bại");
        const payload = res.result;
        const accessToken = payload?.accessToken ?? null;
        const refreshToken = payload?.refreshToken ?? null;
        if (!accessToken) throw new Error("Access token không tồn tại");
        localStorage.setItem("accessToken", accessToken);
        if (refreshToken) localStorage.setItem("refreshToken", refreshToken);
        router.push("/");
      }
    } catch (err: any) {
      setError(err?.message ?? "Có lỗi xảy ra");
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-zinc-50 dark:bg-black px-4">
      <div className="w-full max-w-md bg-white dark:bg-[#0b0b0b] rounded-2xl shadow-lg p-8">
        <header className="mb-6">
          <h1 className="text-2xl font-semibold text-zinc-900 dark:text-zinc-50">
            {mode === "login" ? "Đăng nhập" : "Đăng ký"}
          </h1>
          <p className="mt-1 text-sm text-zinc-500 dark:text-zinc-400">
            {mode === "login"
              ? "Đăng nhập để tiếp tục vào ứng dụng Chat"
              : "Tạo tài khoản mới để bắt đầu trò chuyện"}
          </p>
        </header>

        <div className="flex gap-2 mb-6">
          <button
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition ${
              mode === "login"
                ? "bg-foreground text-white"
                : "bg-transparent border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300"
            }`}
            onClick={() => setMode("login")}
            disabled={loading}
          >
            Login
          </button>
          <button
            className={`flex-1 py-2 rounded-lg text-sm font-medium transition ${
              mode === "register"
                ? "bg-foreground text-white"
                : "bg-transparent border border-zinc-200 dark:border-zinc-800 text-zinc-700 dark:text-zinc-300"
            }`}
            onClick={() => setMode("register")}
            disabled={loading}
          >
            Register
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Email
            </label>
            <input
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              className="mt-2 block w-full rounded-lg border border-zinc-200 dark:border-zinc-800 px-3 py-2 bg-white dark:bg-transparent text-zinc-900 dark:text-zinc-50"
              placeholder="you@example.com"
              required
            />
          </div>

          {mode === "register" && (
            <div>
              <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
                Username
              </label>
              <input
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                className="mt-2 block w-full rounded-lg border border-zinc-200 dark:border-zinc-800 px-3 py-2 bg-white dark:bg-transparent text-zinc-900 dark:text-zinc-50"
                placeholder="your display name"
                required={mode === "register"}
              />
            </div>
          )}

          <div>
            <label className="block text-sm font-medium text-zinc-700 dark:text-zinc-300">
              Password
            </label>
            <div className="mt-2 relative">
              <input
                type={showPassword ? "text" : "password"}
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                className="block w-full rounded-lg border border-zinc-200 dark:border-zinc-800 px-3 py-2 bg-white dark:bg-transparent text-zinc-900 dark:text-zinc-50 pr-10"
                placeholder="••••••••"
                minLength={6}
                required
              />
              <button
                type="button"
                className="absolute right-2 top-1/2 -translate-y-1/2 text-sm text-zinc-500"
                onClick={() => setShowPassword((s) => !s)}
                tabIndex={-1}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          {error && (
            <div className="text-sm text-red-600 dark:text-red-400">{error}</div>
          )}

          <div>
            <button
              type="submit"
              disabled={loading}
              className="w-full py-2 rounded-lg bg-foreground text-white font-medium hover:opacity-95 disabled:opacity-60"
            >
              {loading ? "Processing..." : mode === "login" ? "Login" : "Create account"}
            </button>
          </div>
        </form>

        <div className="mt-6 text-center text-sm text-zinc-500 dark:text-zinc-400">
          <p>
            By continuing you agree to our{" "}
            <a className="text-foreground underline" href="#">
              Terms
            </a>
            .
          </p>
        </div>
      </div>
    </div>
  );
}


