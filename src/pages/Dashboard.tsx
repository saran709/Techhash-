import { useEffect, useState } from "react";
import { Routes, Route, Link, useNavigate, useLocation } from "react-router";
import { auth, db } from "@/lib/firebase";
import { signOut } from "firebase/auth";
import { collection, query, where, getDocs } from "firebase/firestore";
import { LayoutDashboard, CreditCard, Package, Settings, LogOut, Menu, X, LifeBuoy, FileText, FolderGit2 } from "lucide-react";
import { formatCurrency, formatDate } from "@/lib/utils";
import DashboardBilling from "./dashboard/Billing";
import DashboardSupport from "./dashboard/Support";
import DashboardSettings from "./dashboard/Settings";
import DashboardProducts from "./dashboard/Products";
import DashboardProjects from "./dashboard/Projects";
import DashboardDocuments from "./dashboard/Documents";

const DashboardHome = () => {
  const [orders, setOrders] = useState<any[]>([]);
  const [tickets, setTickets] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    if (!auth.currentUser) return;
    const fetchData = async () => {
      try {
        const qOrders = query(collection(db, "orders"), where("user_id", "==", auth.currentUser?.uid));
        const snapOrders = await getDocs(qOrders);
        setOrders(snapOrders.docs.map(doc => ({ id: doc.id, ...doc.data() })));
        
        const qTickets = query(collection(db, "support_tickets"), where("user_id", "==", auth.currentUser?.uid));
        const snapTickets = await getDocs(qTickets);
        setTickets(snapTickets.docs.map(doc => ({ id: doc.id, ...doc.data() })));
      } catch (err: any) {
        setError(err.message || "Failed to load dashboard data");
      } finally {
        setLoading(false);
      }
    };
    fetchData();
  }, []);

  if (loading) return (
    <div className="p-8 text-[#888] animate-pulse flex flex-col gap-6">
      <div className="h-8 w-48 bg-[#12141A] rounded-lg"></div>
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="h-32 bg-[#12141A] rounded-2xl"></div>
        <div className="h-32 bg-[#12141A] rounded-2xl"></div>
        <div className="h-32 bg-[#12141A] rounded-2xl"></div>
      </div>
      <div className="h-64 bg-[#12141A] rounded-2xl"></div>
    </div>
  );
  
  if (error) return <div className="p-8 text-red-500 bg-red-500/10 border border-red-500/20 rounded-2xl">{error}</div>;

  return (
    <div className="space-y-8">
      <h2 className="font-serif text-3xl tracking-tight text-white">Welcome back, {auth.currentUser?.displayName || 'User'}</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#12141A] p-8 rounded-2xl border border-[#22252D] hover:border-[#3B82F6]/30 transition-colors shadow-sm">
          <h3 className="text-xs uppercase font-semibold tracking-widest text-[#888]">Active Subscriptions</h3>
          <p className="text-4xl font-serif text-white mt-4">{orders.filter(o => o.status === 'active').length}</p>
        </div>
        <div className="bg-[#12141A] p-8 rounded-2xl border border-[#22252D] hover:border-white/10 transition-colors shadow-sm">
          <h3 className="text-xs uppercase font-semibold tracking-widest text-[#888]">Total Orders</h3>
          <p className="text-4xl font-serif text-white mt-4">{orders.length}</p>
        </div>
        <div className="bg-[#12141A] p-8 rounded-2xl border border-[#22252D] hover:border-white/10 transition-colors shadow-sm">
          <h3 className="text-xs uppercase font-semibold tracking-widest text-[#888]">Support Tickets</h3>
          <p className="text-4xl font-serif text-white mt-4">{tickets.length}</p>
        </div>
      </div>

      <div className="bg-[#12141A] rounded-2xl border border-[#22252D] overflow-hidden shadow-sm">
        <div className="px-8 py-5 border-b border-[#22252D]">
          <h3 className="text-sm font-semibold text-white">Recent Activity</h3>
        </div>
        <div className="p-8">
          {orders.length === 0 ? (
            <div className="text-center py-16">
              <Package className="w-12 h-12 text-[#22252D] mx-auto mb-6" />
              <p className="text-[#888] text-base">No active orders or subscriptions found.</p>
              <Link to="/products" className="inline-block mt-6 text-[#3B82F6] hover:text-[#2563EB] transition-colors font-semibold uppercase text-xs tracking-widest bg-[#3B82F6]/10 px-4 py-2 rounded-lg">Explore our products</Link>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.slice(0, 5).map(order => (
                <div key={order.id} className="flex justify-between items-center p-5 border border-[#22252D] rounded-xl bg-[#0A0B0E] hover:border-white/10 transition-colors">
                  <div>
                    <p className="font-bold text-white text-base">{order.product_id}</p>
                    <p className="text-xs text-[#888] mt-1 tracking-wide">Order #{order.id.slice(0,8).toUpperCase()} • {order.start_date ? formatDate(order.start_date.toDate()) : 'N/A'}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-white font-semibold text-lg">{formatCurrency(order.amount || 0)}</p>
                    <span className={`inline-flex items-center px-3 py-1 mt-2 rounded-full text-[10px] font-bold uppercase tracking-widest ${order.status === 'active' || order.status === 'paid' ? 'bg-[#3B82F6]/10 text-[#3B82F6]' : 'bg-white/5 text-[#888]'}`}>
                      {order.status}
                    </span>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default function Dashboard() {
  const navigate = useNavigate();
  const location = useLocation();
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  useEffect(() => {
    if (!auth.currentUser) {
      navigate("/login");
    }
  }, [navigate]);

  useEffect(() => {
    setMobileMenuOpen(false);
  }, [location]);

  const handleLogout = async () => {
    try {
      await signOut(auth);
      navigate("/");
    } catch (error) {
      console.error("Error signing out:", error);
    }
  };

  if (!auth.currentUser) return null;

  const isActive = (path: string) => {
    if (path === "/dashboard" && location.pathname === "/dashboard") return true;
    if (path !== "/dashboard" && location.pathname.startsWith(path)) return true;
    return false;
  };

  const navClass = (path: string) => `flex items-center px-4 py-3 text-sm font-semibold rounded-xl transition-all ${isActive(path) ? 'bg-[#22252D] text-white shadow-sm' : 'text-[#888] hover:bg-[#12141A] hover:text-white'}`;

  return (
    <div className="flex flex-col md:flex-row min-h-[calc(100vh-80px)] bg-[#0A0B0E]">
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 bg-[#12141A] border-b border-[#22252D] sticky top-20 z-30">
        <span className="font-serif text-white tracking-tight text-lg">Client Portal</span>
        <button onClick={() => setMobileMenuOpen(true)} className="text-[#888] hover:text-white p-2 rounded-lg bg-[#22252D]/50">
          <Menu className="w-5 h-5" />
        </button>
      </div>

      {/* Mobile Sidebar Overlay */}
      {mobileMenuOpen && (
        <div className="md:hidden fixed inset-0 z-50 bg-[#0A0B0E] flex flex-col">
          <div className="flex items-center justify-between p-4 bg-[#12141A] border-b border-[#22252D]">
            <span className="font-serif text-white tracking-tight text-lg">Menu</span>
            <button onClick={() => setMobileMenuOpen(false)} className="text-[#888] hover:text-white p-2 rounded-lg bg-[#22252D]/50">
              <X className="w-5 h-5" />
            </button>
          </div>
          <div className="flex-1 overflow-y-auto p-4">
            <nav className="space-y-2">
              <Link to="/dashboard" className={navClass("/dashboard")}>
                <LayoutDashboard className="mr-3 h-5 w-5" /> Dashboard
              </Link>
              <Link to="/dashboard/products" className={navClass("/dashboard/products")}>
                <Package className="mr-3 h-5 w-5" /> Subscriptions
              </Link>
              <Link to="/dashboard/projects" className={navClass("/dashboard/projects")}>
                <FolderGit2 className="mr-3 h-5 w-5" /> Projects
              </Link>
              <Link to="/dashboard/billing" className={navClass("/dashboard/billing")}>
                <CreditCard className="mr-3 h-5 w-5" /> Billing
              </Link>
              <Link to="/dashboard/documents" className={navClass("/dashboard/documents")}>
                <FileText className="mr-3 h-5 w-5" /> Documents
              </Link>
              <Link to="/dashboard/support" className={navClass("/dashboard/support")}>
                <LifeBuoy className="mr-3 h-5 w-5" /> Support
              </Link>
              <div className="pt-6 mt-6 border-t border-[#22252D]">
                <Link to="/dashboard/settings" className={navClass("/dashboard/settings")}>
                  <Settings className="mr-3 h-5 w-5" /> Settings
                </Link>
                <button onClick={handleLogout} className="flex w-full items-center px-4 py-3 text-sm font-semibold rounded-xl text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors mt-2">
                  <LogOut className="mr-3 h-5 w-5" /> Logout
                </button>
              </div>
            </nav>
          </div>
        </div>
      )}

      {/* Desktop Sidebar */}
      <aside className="hidden md:block w-72 bg-[#12141A] border-r border-[#22252D] flex-shrink-0">
        <nav className="p-6 space-y-2">
          <div className="mb-8 hidden md:block">
            <p className="text-xs font-bold uppercase tracking-widest text-[#555] mb-4 px-4">Menu</p>
          </div>
          <Link to="/dashboard" className={navClass("/dashboard")}>
            <LayoutDashboard className="mr-3 h-5 w-5" /> Dashboard
          </Link>
          <Link to="/dashboard/products" className={navClass("/dashboard/products")}>
            <Package className="mr-3 h-5 w-5" /> Subscriptions
          </Link>
          <Link to="/dashboard/projects" className={navClass("/dashboard/projects")}>
            <FolderGit2 className="mr-3 h-5 w-5" /> Projects
          </Link>
          <Link to="/dashboard/billing" className={navClass("/dashboard/billing")}>
            <CreditCard className="mr-3 h-5 w-5" /> Billing
          </Link>
          <Link to="/dashboard/documents" className={navClass("/dashboard/documents")}>
            <FileText className="mr-3 h-5 w-5" /> Documents
          </Link>
          <Link to="/dashboard/support" className={navClass("/dashboard/support")}>
            <LifeBuoy className="mr-3 h-5 w-5" /> Support
          </Link>
          <div className="pt-6 mt-6 border-t border-[#22252D]">
            <Link to="/dashboard/settings" className={navClass("/dashboard/settings")}>
              <Settings className="mr-3 h-5 w-5" /> Settings
            </Link>
            <button onClick={handleLogout} className="flex w-full items-center px-4 py-3 text-sm font-semibold rounded-xl text-red-400 hover:bg-red-500/10 hover:text-red-300 transition-colors mt-2">
              <LogOut className="mr-3 h-5 w-5" /> Logout
            </button>
          </div>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 md:p-10 lg:p-12">
        <div className="max-w-6xl mx-auto">
          <Routes>
            <Route path="/" element={<DashboardHome />} />
            <Route path="/products" element={<DashboardProducts />} />
            <Route path="/projects/*" element={<DashboardProjects />} />
            <Route path="/billing" element={<DashboardBilling />} />
            <Route path="/documents" element={<DashboardDocuments />} />
            <Route path="/support" element={<DashboardSupport />} />
            <Route path="/settings" element={<DashboardSettings />} />
            <Route path="*" element={<DashboardHome />} />
          </Routes>
        </div>
      </main>
    </div>
  );
}
