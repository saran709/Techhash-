import { Link } from "react-router";
import { Routes, Route } from "react-router";
import { useEffect, useState } from "react";
import { onAuthStateChanged, User } from "firebase/auth";
import { auth } from "./lib/firebase";
import Home from "./pages/Home";
import Products from "./pages/Products";
import ProductDetails from "./pages/ProductDetails";
import Pricing from "./pages/Pricing";
import Contact from "./pages/Contact";
import Auth from "./pages/Auth";
import Dashboard from "./pages/Dashboard";
import Checkout from "./pages/Checkout";
import About from "./pages/About";
import Admin from "./pages/Admin";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import { seedProductsIfEmpty } from "./lib/seed";

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    seedProductsIfEmpty().catch(console.error);

    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });

    return unsubscribe;
  }, []);

  if (loading) {
    return <div className="flex h-screen w-full items-center justify-center">Loading...</div>;
  }

  return (
    <div className="min-h-screen bg-[#050505] text-[#e5e5e5] font-sans flex flex-col overflow-x-hidden">
      {/* Top Navbar */}
      <header className="sticky top-0 z-50 h-20 border-b border-[#222] flex items-center justify-between px-4 sm:px-10 bg-[#0a0a0a]">
        <div className="w-full mx-auto max-w-7xl flex items-center justify-between">
          <div className="flex items-center gap-4">
            <div className="w-10 h-10 bg-[#F27D26] flex items-center justify-center rounded-sm">
              <span className="text-black font-black text-xl">TH</span>
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-2xl tracking-tight text-white leading-none">TrustHash <span className="text-[#F27D26]">Solutions</span></span>
              <span className="text-[10px] uppercase tracking-[0.3em] opacity-60 font-medium hidden sm:block mt-1">Learn • Build • Transform</span>
            </div>
          </div>

          <nav className="hidden md:flex gap-6 text-sm font-medium">
            <Link to="/" className="text-[#888] hover:text-white">Home</Link>
            <Link to="/products" className="text-[#888] hover:text-white">Products</Link>
            <Link to="/pricing" className="text-[#888] hover:text-white">Pricing</Link>
            <Link to="/about" className="text-[#888] hover:text-white">About</Link>
            <Link to="/blog" className="text-[#888] hover:text-white">Blog</Link>
          </nav>

          <div className="flex items-center gap-4 pl-4 border-l border-[#222]">
            {user ? (
              <div className="flex items-center gap-3">
                <div className="text-right hidden sm:block">
                  <p className="text-xs font-bold text-white">{user.displayName || "Client"}</p>
                  <Link to="/dashboard" className="text-[10px] text-[#F27D26] hover:underline uppercase">Dashboard</Link>
                </div>
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-[#333] to-[#111] border border-[#444] flex items-center justify-center text-white text-xs overflow-hidden">
                   {user.photoURL ? <img src={user.photoURL} alt="User" /> : "TH"}
                </div>
              </div>
            ) : (
              <Link to="/login" className="text-white hover:text-[#F27D26] font-bold text-xs uppercase tracking-wider">Login</Link>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/blog/:postId" element={<BlogPost />} />
          <Route path="/products" element={<Products />} />
          <Route path="/products/:productId" element={<ProductDetails />} />
          <Route path="/pricing" element={<Pricing />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/quote" element={<Contact />} />
          <Route path="/login" element={<Auth />} />
          <Route path="/signup" element={<Auth />} />
          <Route path="/reset-password" element={<Auth />} />
          <Route path="/checkout/:productId" element={<Checkout />} />
          <Route path="/dashboard/*" element={<Dashboard />} />
          <Route path="/admin/*" element={<Admin />} />
        </Routes>
      </main>

      <footer className="h-12 border-t border-[#222] bg-[#0a0a0a] px-4 sm:px-8 flex items-center justify-between text-[10px] uppercase tracking-[0.2em] opacity-40 mt-auto">
        <div>TrustHash Solutions © {new Date().getFullYear()}</div>
        <div className="hidden md:flex gap-8">
          <span>Global Compliance: GSTIN Enabled</span>
          <span>Security: SSL 256-BIT</span>
        </div>
      </footer>
    </div>
  );
}

