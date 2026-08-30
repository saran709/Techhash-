import { Link, useLocation } from "react-router";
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
import Services from "./pages/Services";
import Admin from "./pages/Admin";
import Blog from "./pages/Blog";
import BlogPost from "./pages/BlogPost";
import { seedProductsIfEmpty } from "./lib/seed";
import { Menu, X } from "lucide-react";

export default function App() {
  const [user, setUser] = useState<User | null>(null);
  const [loading, setLoading] = useState(true);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    seedProductsIfEmpty().catch(console.error);
    const unsubscribe = onAuthStateChanged(auth, (u) => {
      setUser(u);
      setLoading(false);
    });
    return unsubscribe;
  }, []);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location.pathname]);

  if (loading) {
    return (
      <div className="flex h-screen w-full items-center justify-center bg-[#0A0B0E]">
        <div className="flex flex-col items-center gap-4">
          <div className="h-12 w-28 rounded-xl overflow-hidden border border-[#22252D] flex items-center justify-center p-2 bg-[#12141A] animate-pulse">
            <img src="/logo.png" alt="TrustHash Logo" className="max-h-full max-w-full object-contain" />
          </div>
          <div className="h-1 w-24 bg-[#12141A] rounded-full overflow-hidden">
             <div className="h-full bg-[#3B82F6] w-1/2 animate-[spin_2s_linear_infinite]" style={{ transformOrigin: 'left' }}></div>
          </div>
        </div>
      </div>
    );
  }

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "Services", path: "/services" },
    { name: "Products", path: "/products" },
    { name: "Pricing", path: "/pricing" },
    { name: "About", path: "/about" },
    { name: "Blog", path: "/blog" },
    { name: "Contact", path: "/contact" }
  ];

  return (
    <div className="min-h-screen bg-[#0A0B0E] text-[#e0e0e0] font-sans flex flex-col overflow-x-hidden selection:bg-[#3B82F6]/30">
      {/* Top Navbar */}
      <header className="sticky top-0 z-50 h-20 border-b border-[#22252D] flex items-center justify-between px-4 sm:px-10 bg-[#0A0B0E]/80 backdrop-blur-md">
        <div className="w-full mx-auto max-w-7xl flex items-center justify-between">
          <Link to="/" className="flex items-center gap-4 group">
            <div className="h-10 w-22 rounded-xl overflow-hidden shadow-[0_0_15px_-3px_rgba(59,130,246,0.4)] group-hover:shadow-[0_0_20px_-3px_rgba(59,130,246,0.6)] transition-all flex items-center justify-center p-1.5 bg-white/5">
              <img src="/logo.png" alt="TrustHash Logo" className="max-h-full max-w-full object-contain" />
            </div>
            <div className="flex flex-col">
              <span className="font-serif text-2xl tracking-tight text-white leading-none">TrustHash <span className="text-[#3B82F6]">Solutions</span></span>
              <span className="text-xs uppercase tracking-widest text-[#888] font-semibold hidden sm:block mt-1">Learn • Build • Transform</span>
            </div>
          </Link>
          
          <nav className="hidden md:flex gap-8 text-sm font-medium">
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path} 
                className={`transition-colors hover:text-white ${location.pathname === link.path ? 'text-white font-semibold' : 'text-[#888]'}`}
              >
                {link.name}
              </Link>
            ))}
          </nav>
          
          <div className="flex items-center gap-4 md:border-l md:border-[#22252D] md:pl-6">
            {user ? (
              <div className="flex items-center gap-3">
                <div className="text-right hidden md:block">
                  <p className="text-sm font-bold text-white">{user.displayName || "Client Portal"}</p>
                  <Link to="/dashboard" className="text-xs text-[#3B82F6] hover:text-white transition-colors uppercase tracking-widest font-bold">Open Dashboard</Link>
                </div>
                <Link to="/dashboard" className="w-10 h-10 rounded-full bg-[#12141A] border border-[#22252D] hover:border-[#3B82F6]/50 transition-colors flex items-center justify-center text-white text-xs overflow-hidden cursor-pointer">
                   {user.photoURL ? <img src={user.photoURL} alt="User" /> : <span className="font-serif">TH</span>}
                </Link>
              </div>
            ) : (
              <Link to="/login" className="hidden md:flex h-10 items-center justify-center px-6 rounded-xl bg-white text-black font-semibold text-sm hover:bg-[#e0e0e0] transition-colors">
                Client Login
              </Link>
            )}
            
            <button className="md:hidden text-white" onClick={() => setMobileMenuOpen(!mobileMenuOpen)}>
              {mobileMenuOpen ? <X /> : <Menu />}
            </button>
          </div>
        </div>
      </header>
      
      {/* Mobile Menu */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 top-20 z-40 bg-[#0A0B0E] border-t border-[#22252D] p-6 flex flex-col gap-6">
          <nav className="flex flex-col gap-4 text-lg">
            {navLinks.map((link) => (
              <Link 
                key={link.path} 
                to={link.path} 
                className={`py-2 border-b border-[#22252D]/50 ${location.pathname === link.path ? 'text-[#3B82F6] font-semibold' : 'text-white'}`}
              >
                {link.name}
              </Link>
            ))}
          </nav>
          {!user && (
            <Link to="/login" className="h-12 w-full flex items-center justify-center rounded-xl bg-white text-black font-semibold text-base mt-4">
              Client Login
            </Link>
          )}
        </div>
      )}

      <main className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/about" element={<About />} />
          <Route path="/services" element={<Services />} />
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

      <footer className="border-t border-[#22252D] bg-[#0A0B0E] py-8 px-4 sm:px-10 mt-auto">
        <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-4">
          <div className="text-xs uppercase tracking-[0.2em] text-[#888] font-bold">
            TrustHash Solutions © {new Date().getFullYear()}
          </div>
          <div className="flex gap-6 text-xs uppercase tracking-[0.2em] text-[#555] font-bold">
            <span>Global Compliance: GSTIN Enabled</span>
            <span>Security: SSL 256-BIT</span>
          </div>
        </div>
      </footer>
    </div>
  );
}
