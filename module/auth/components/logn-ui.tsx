"use client";
import { signIn } from "@/lib/auth-client";
import { GitBranch, Loader2 } from "lucide-react";
import { useState } from "react";

const LoginUI = () => {
  const [isLoading, setIsLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const handleGithubLogin = async () => {
    setIsLoading(true);
    setError(null);
    try {
      const result = await signIn.social({
        provider: "github",
        callbackURL: "/dashboard",
      });
      if (result?.error) {
        setError(result.error.message || "Could not start GitHub sign-in.");
        setIsLoading(false);
      }
    } catch (err) {
      console.error("Login error:", err);
      setError("Something went wrong. Please try again.");
      setIsLoading(false);
    }
  };

  return (
    <div className="relative flex min-h-screen w-full flex-col overflow-x-hidden bg-gradient-to-br from-black via-slate-950 to-slate-900 text-white lg:flex-row">
      {/* Animated background elements */}
      <div className="pointer-events-none absolute inset-0 overflow-hidden">
        <div className="absolute top-20 left-10 h-72 w-72 rounded-full bg-primary/10 blur-3xl animate-pulse-slow" />
        <div className="absolute bottom-20 right-10 h-96 w-96 rounded-full bg-blue-500/5 blur-3xl animate-pulse-slow delay-1000" />
      </div>

      {/* Left Section - Hero Content */}
      <div className="relative z-10 flex flex-1 flex-col justify-center px-6 pt-12 pb-8 sm:px-10 lg:px-12 lg:py-16">
        <div className="w-full max-w-lg">
          <div className="mb-10 lg:mb-16">
            <div className="mb-8 inline-flex items-center gap-3 text-xl font-bold sm:text-2xl lg:mb-12">
              <div className="group flex h-10 w-10 items-center justify-center rounded-lg bg-gradient-to-br from-primary to-blue-600 transition-transform duration-300 hover:scale-110">
                <GitBranch className="h-6 w-6 text-white" />
              </div>
              <span className="bg-gradient-to-r from-primary to-blue-400 bg-clip-text text-transparent">
                CodeGecko
              </span>
            </div>

            <h1 className="mb-6 text-4xl font-bold leading-tight text-balance sm:text-5xl lg:text-6xl">
              Cut Code Review Time & Bugs in Half.{" "}
              <span className="block bg-gradient-to-r from-primary via-blue-400 to-cyan-400 bg-clip-text text-transparent">
                Instantly.
              </span>
            </h1>
            <p className="text-base leading-relaxed text-gray-400 sm:text-lg">
              SuperCharge your team to ship faster with the most Advanced AI
              code reviews.
            </p>
          </div>
        </div>
      </div>

      {/* Right Section - Login Form */}
      <div className="relative z-10 flex flex-1 flex-col items-center justify-center px-6 pb-12 sm:px-10 lg:px-12 lg:py-16">
        <div className="w-full max-w-sm">
          <div className="mb-10 text-center lg:mb-12 lg:text-left">
            <h2 className="mb-2 text-2xl font-bold sm:text-3xl">Welcome Back</h2>
            <p className="text-gray-400">
              Login using one of the following providers:
            </p>
          </div>

          {error && (
            <div
              role="alert"
              className="mb-6 rounded-lg border border-red-500/40 bg-red-500/10 px-4 py-3 text-sm text-red-300"
            >
              {error}
            </div>
          )}

          <button
            onClick={handleGithubLogin}
            disabled={isLoading}
            className="group mb-8 flex w-full items-center justify-center gap-3 rounded-lg bg-gradient-to-r from-primary to-blue-600 px-4 py-3 font-semibold text-white transition-all duration-300 hover:shadow-lg hover:shadow-primary/50 disabled:cursor-not-allowed disabled:opacity-50"
          >
            {isLoading ? (
              <Loader2 className="h-5 w-5 animate-spin" />
            ) : (
              <svg
                className="h-5 w-5 transition-transform group-hover:scale-110"
                fill="currentColor"
                viewBox="0 0 20 20"
                aria-hidden="true"
              >
                <path
                  fillRule="evenodd"
                  d="M10 0C4.477 0 0 4.484 0 10.017c0 4.425 2.865 8.18 6.839 9.49.5.092.682-.217.682-.482 0-.237-.008-.868-.013-1.703-2.782.603-3.369-1.343-3.369-1.343-.454-1.156-1.11-1.463-1.11-1.463-.908-.62.069-.608.069-.608 1.003.07 1.531 1.032 1.531 1.032.892 1.53 2.341 1.544 2.914 1.19.092-.926.35-1.557.636-1.914-2.22-.253-4.555-1.11-4.555-4.943 0-1.091.39-1.984 1.029-2.683-.103-.253-.446-1.27.098-2.647 0 0 .84-.269 2.75 1.025A9.578 9.578 0 0110 4.817c.85.004 1.705.114 2.504.336 1.909-1.294 2.747-1.025 2.747-1.025.546 1.377.203 2.394.1 2.647.64.699 1.028 1.592 1.028 2.683 0 3.842-2.339 4.687-4.566 4.935.359.309.678.919.678 1.852 0 1.336-.012 2.415-.012 2.743 0 .267.18.578.688.48C17.137 18.195 20 14.44 20 10.017 20 4.484 15.522 0 10 0z"
                  clipRule="evenodd"
                />
              </svg>
            )}
            {isLoading ? "Signing in..." : "Continue with GitHub"}
          </button>

          <div className="flex justify-center gap-4 border-t border-gray-700 pt-8 text-xs text-gray-500">
            <a href="#" className="transition-colors hover:text-gray-400">
              Terms of Use
            </a>
            <span>and</span>
            <a href="#" className="transition-colors hover:text-gray-400">
              Privacy Policy
            </a>
          </div>
        </div>
      </div>
    </div>
  );
};

export default LoginUI;