import React, { useState, useEffect } from "react";
import { 
  signInWithEmailAndPassword, 
  createUserWithEmailAndPassword, 
  sendPasswordResetEmail, 
  signInWithPopup, 
  signInWithRedirect,
  getRedirectResult,
  onAuthStateChanged,
  GoogleAuthProvider 
} from "firebase/auth";
import { auth, db } from "@/lib/firebase";
import { Button } from "@/components/ui/button";
import { useNavigate, useLocation } from "react-router";
import { doc, setDoc, serverTimestamp } from "firebase/firestore";

export default function Auth() {
  const [isLogin, setIsLogin] = useState(true);
  const [isReset, setIsReset] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [msg, setMsg] = useState("");
  
  const navigate = useNavigate();
  const location = useLocation();

  useEffect(() => {
    // 1. If already signed in or when state changes to signed in, automatically open dashboard
    const unsubscribe = onAuthStateChanged(auth, (currentUser) => {
      if (currentUser) {
        const searchParams = new URLSearchParams(location.search);
        const redirectUrl = searchParams.get("redirect") || "/dashboard";
        navigate(redirectUrl, { replace: true });
      }
    });

    // 2. Handle redirect result if signInWithRedirect was triggered
    const checkRedirect = async () => {
      try {
        const res = await getRedirectResult(auth);
        if (res && res.user) {
          const searchParams = new URLSearchParams(location.search);
          const redirectUrl = searchParams.get("redirect") || "/dashboard";
          
          await setDoc(doc(db, "users", res.user.uid), {
            name: res.user.displayName || "User",
            email: res.user.email,
            role: "Client",
            marketing_opt_in: true,
          }, { merge: true });
          
          navigate(redirectUrl, { replace: true });
        }
      } catch (err: any) {
        console.warn("Redirect sign-in error:", err);
        setError(formatAuthError(err));
      }
    };
    checkRedirect();

    return () => unsubscribe();
  }, [navigate, location.search]);

  const formatAuthError = (err: any): string => {
    if (!err) return "An unexpected error occurred.";
    const code = err.code || "";
    if (code.includes("configuration-not-found") || err.message?.includes("configuration-not-found")) {
      return "Firebase Authentication is not enabled for project 'trusthashsolution-a33c3'. Please enable 'Email/Password' and 'Google' in Firebase Console under Authentication > Sign-in method.";
    }
    if (code === "auth/user-not-found" || code === "auth/wrong-password" || code === "auth/invalid-credential") {
      return "Invalid email or password.";
    }
    if (code === "auth/email-already-in-use") {
      return "An account with this email address already exists.";
    }
    if (code === "auth/weak-password") {
      return "Password must be at least 6 characters long.";
    }
    if (code === "auth/popup-closed-by-user") {
      return "Sign-in popup was closed before completing.";
    }
    if (code === "auth/popup-blocked") {
      return "Sign-in popup was blocked by your browser. Redirecting you to sign in securely...";
    }
    if (code === "auth/unauthorized-domain") {
      const currentHost = typeof window !== 'undefined' ? window.location.hostname : 'current domain';
      return `This domain ('${currentHost}') is not in your Firebase Authorized Domains. Please add '${currentHost}' in Firebase Console > Authentication > Settings > Authorized domains, or sign in using Email & Password.`;
    }
    return err.message || "An authentication error occurred.";
  };

  const handleAuth = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setError("");
    setMsg("");
    
    const searchParams = new URLSearchParams(location.search);
    const redirectUrl = searchParams.get("redirect") || "/dashboard";

    try {
      if (isReset) {
        await sendPasswordResetEmail(auth, email);
        setMsg("Password reset email sent.");
      } else if (isLogin) {
        await signInWithEmailAndPassword(auth, email, password);
        navigate(redirectUrl);
      } else {
        const cred = await createUserWithEmailAndPassword(auth, email, password);
        await setDoc(doc(db, "users", cred.user.uid), {
          name,
          email,
          role: "Client",
          marketing_opt_in: true,
          created_at: serverTimestamp()
        });
        navigate(redirectUrl);
      }
    } catch (err: any) {
      setError(formatAuthError(err));
    } finally {
      setLoading(false);
    }
  };

  const handleGoogleSignIn = async () => {
    const searchParams = new URLSearchParams(location.search);
    const redirectUrl = searchParams.get("redirect") || "/dashboard";

    try {
      setLoading(true);
      setError("");
      const provider = new GoogleAuthProvider();
      provider.setCustomParameters({ prompt: "select_account" });

      try {
        const cred = await signInWithPopup(auth, provider);
        if (cred && cred.user) {
          await setDoc(doc(db, "users", cred.user.uid), {
            name: cred.user.displayName || "User",
            email: cred.user.email,
            role: "Client",
            marketing_opt_in: true,
          }, { merge: true });
          navigate(redirectUrl);
        }
      } catch (popupErr: any) {
        if (popupErr.code === "auth/popup-blocked" || popupErr.code === "auth/cancelled-popup-request") {
          console.warn("Popup blocked by browser. Falling back to redirect sign-in...");
          await signInWithRedirect(auth, provider);
          return;
        }
        throw popupErr;
      }
    } catch (err: any) {
      setError(formatAuthError(err));
      setLoading(false);
    }
  };

  return (
    <div className="min-h-[calc(100vh-80px)] flex items-center justify-center bg-[#0A0B0E] py-12 px-4 sm:px-6 lg:px-8">
      <div className="max-w-md w-full bg-[#12141A] p-8 border border-[#22252D] rounded-3xl">
        <div className="text-center mb-8">
          <h2 className="font-serif text-3xl text-white">
            {isReset ? "Reset Password" : isLogin ? "Welcome back" : "Create your account"}
          </h2>
          <p className="mt-2 text-sm text-[#888]">
            {isReset ? "Enter your email to receive a reset link" : isLogin ? "Sign in to access your portal" : "Get started with TrustHash"}
          </p>
        </div>

        <form className="space-y-6" onSubmit={handleAuth}>
          {error && <div className="p-3 bg-red-950 border border-red-900 text-red-500 text-sm rounded-xl font-medium">{error}</div>}
          {msg && <div className="p-3 bg-green-950 border border-green-900 text-green-500 text-sm rounded-xl font-medium">{msg}</div>}

          {!isLogin && !isReset && (
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-[#888]">Full Name</label>
              <input type="text" required value={name} onChange={(e) => setName(e.target.value)} className="mt-1 w-full h-10 px-3 rounded-xl border border-[#22252D] hover:border-white/10 transition-colors bg-[#0A0B0E] text-white focus:outline-none focus:ring-1 focus:ring-[#3B82F6]" />
            </div>
          )}

          <div>
            <label className="block text-xs font-bold uppercase tracking-widest text-[#888]">Email address</label>
            <input type="email" required value={email} onChange={(e) => setEmail(e.target.value)} className="mt-1 w-full h-10 px-3 rounded-xl border border-[#22252D] hover:border-white/10 transition-colors bg-[#0A0B0E] text-white focus:outline-none focus:ring-1 focus:ring-[#3B82F6]" />
          </div>

          {!isReset && (
            <div>
              <label className="block text-xs font-bold uppercase tracking-widest text-[#888]">Password</label>
              <input type="password" required value={password} onChange={(e) => setPassword(e.target.value)} className="mt-1 w-full h-10 px-3 rounded-xl border border-[#22252D] hover:border-white/10 transition-colors bg-[#0A0B0E] text-white focus:outline-none focus:ring-1 focus:ring-[#3B82F6]" />
            </div>
          )}

          {isLogin && !isReset && (
            <div className="flex items-center justify-end">
              <button type="button" onClick={() => setIsReset(true)} className="text-xs uppercase font-bold text-[#3B82F6] hover:text-[#2563EB]">
                Forgot your password?
              </button>
            </div>
          )}

          <Button type="submit" variant="default" className="w-full" disabled={loading}>
            {loading ? "Processing..." : isReset ? "Send Reset Link" : isLogin ? "Sign In" : "Sign Up"}
          </Button>
        </form>

        {!isReset && (
          <div className="mt-6">
            <div className="relative">
              <div className="absolute inset-0 flex items-center">
                <div className="w-full border-t border-[#333]" />
              </div>
              <div className="relative flex justify-center text-xs uppercase font-bold tracking-widest">
                <span className="px-2 bg-[#12141A] text-[#555]">Or continue with</span>
              </div>
            </div>

            <div className="mt-6">
              <Button onClick={handleGoogleSignIn} variant="outline" className="w-full" disabled={loading}>
                <svg className="h-4 w-4 mr-2" viewBox="0 0 24 24">
                  <path fill="currentColor" d="M22.56 12.25c0-.78-.07-1.53-.2-2.25H12v4.26h5.92c-.26 1.37-1.04 2.53-2.21 3.31v2.77h3.57c2.08-1.92 3.28-4.74 3.28-8.09z" />
                  <path fill="currentColor" d="M12 23c2.97 0 5.46-.98 7.28-2.66l-3.57-2.77c-.98.66-2.23 1.06-3.71 1.06-2.86 0-5.29-1.93-6.16-4.53H2.18v2.84C3.99 20.53 7.7 23 12 23z" />
                  <path fill="currentColor" d="M5.84 14.09c-.22-.66-.35-1.36-.35-2.09s.13-1.43.35-2.09V7.07H2.18C1.43 8.55 1 10.22 1 12s.43 3.45 1.18 4.93l2.85-2.22.81-.62z" />
                  <path fill="currentColor" d="M12 5.38c1.62 0 3.06.56 4.21 1.64l3.15-3.15C17.45 2.09 14.97 1 12 1 7.7 1 3.99 3.47 2.18 7.07l3.66 2.84c.87-2.6 3.3-4.53 6.16-4.53z" />
                </svg>
                Google
              </Button>
            </div>
          </div>
        )}

        <div className="mt-6 text-center text-xs">
          {isReset ? (
            <button onClick={() => setIsReset(false)} className="font-bold uppercase tracking-wider text-[#3B82F6] hover:text-[#2563EB]">Back to login</button>
          ) : isLogin ? (
            <span className="text-[#888]">Don't have an account? <button onClick={() => setIsLogin(false)} className="font-bold uppercase tracking-wider text-[#3B82F6] hover:text-[#2563EB]">Sign up</button></span>
          ) : (
            <span className="text-[#888]">Already have an account? <button onClick={() => setIsLogin(true)} className="font-bold uppercase tracking-wider text-[#3B82F6] hover:text-[#2563EB]">Sign in</button></span>
          )}
        </div>
      </div>
    </div>
  );
}
