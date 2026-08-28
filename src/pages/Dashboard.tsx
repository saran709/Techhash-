import { Routes, Route, useNavigate, useLocation, Link } from "react-router";
import { useEffect, useState } from "react";
import { auth, db } from "@/lib/firebase";
import { signOut } from "firebase/auth";
import { LayoutDashboard, Package, CreditCard, LifeBuoy, Settings, LogOut, FolderGit2, FileText, Menu, X } from "lucide-react";
import { collection, query, where, getDocs } from "firebase/firestore";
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

  if (loading) return <div className="p-8 text-[#888] animate-pulse">Loading dashboard...</div>;
  if (error) return <div className="p-8 text-red-500 bg-red-500/10 rounded-lg">{error}</div>;

  return (
    <div className="space-y-6">
      <h2 className="font-serif text-2xl tracking-tight text-white">Welcome back, {auth.currentUser?.displayName || 'User'}</h2>
      
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="bg-[#111] p-6 rounded-lg border border-[#222]">
          <h3 className="text-[10px] uppercase font-bold tracking-widest text-[#888]">Active Subscriptions</h3>
          <p className="text-3xl font-mono text-white mt-2">{orders.filter(o => o.status === 'active').length}</p>
        </div>
        <div className="bg-[#111] p-6 rounded-lg border border-[#222]">
          <h3 className="text-[10px] uppercase font-bold tracking-widest text-[#888]">Total Orders</h3>
          <p className="text-3xl font-mono text-white mt-2">{orders.length}</p>
        </div>
        <div className="bg-[#111] p-6 rounded-lg border border-[#222]">
          <h3 className="text-[10px] uppercase font-bold tracking-widest text-[#888]">Support Tickets</h3>
          <p className="text-3xl font-mono text-white mt-2">{tickets.length}</p>
        </div>
      </div>

      <div className="bg-[#111] rounded-lg border border-[#222] overflow-hidden">
        <div className="px-6 py-4 border-b border-[#222]">
          <h3 className="text-[10px] uppercase font-bold tracking-widest text-white">Recent Activity</h3>
        </div>
        <div className="p-6">
          {orders.length === 0 ? (
            <div className="text-center py-12">
              <Package className="w-8 h-8 text-[#333] mx-auto mb-4" />
              <p className="text-[#888] text-sm">No active orders or subscriptions found.</p>
              <Link to="/products" className="inline-block mt-4 text-[#F27D26] hover:underline font-bold uppercase text-[10px] tracking-widest">Explore our products</Link>
            </div>
          ) : (
            <div className="space-y-4">
              {orders.slice(0, 5).map(order => (
                <div key={order.id} className="flex justify-between items-center p-4 border border-[#222] rounded-lg bg-[#0a0a0a]">
                  <div>
                    <p className="font-bold text-white text-sm">{order.product_id}</p>
                    <p className="text-[10px] uppercase font-bold text-[#888] mt-1">Order #{order.id.slice(0,8).toUpperCase()} • {order.start_date ? formatDate(order.start_date.toDate()) : 'N/A'}</p>
                  </div>
                  <div className="text-right">
                    <p className="font-mono text-white">{formatCurrency(order.amount || 0)}</p>
                    <span className={`inline-flex items-center px-2 py-0.5 mt-1 rounded-sm text-[10px] font-bold uppercase tracking-widest bg-[#0a0a0a] border ${order.status === 'active' || order.status === 'paid' ? 'border-[#F27D26]/50 text-[#F27D26]' : 'border-neutral-500/50 text-neutral-400'}`}>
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
    if (confirm("Are you sure you want to log out?")) {
      await signOut(auth);
      navigate("/");
    }
  };

  if (!auth.currentUser) return null;

  const isActive = (path: string) => {
    if (path === "/dashboard" && location.pathname === "/dashboard") return true;
    if (path !== "/dashboard" && location.pathname.startsWith(path)) return true;
    return false;
  };

  const navClass = (path: string) => `flex items-center px-3 py-2 text-xs font-bold uppercase tracking-widest rounded-sm transition-colors ${isActive(path) ? 'bg-[#111] border border-[#333] text-[#F27D26]' : 'text-[#888] hover:bg-[#111] hover:text-white'}`;

  return (
    <div className="flex flex-col md:flex-row min-h-[calc(100vh-80px)] bg-[#050505]">
      {/* Mobile Header */}
      <div className="md:hidden flex items-center justify-between p-4 bg-[#0a0a0a] border-b border-[#222]">
        <span className="font-serif text-white tracking-tight">Client Portal</span>
        <button onClick={() => setMobileMenuOpen(!mobileMenuOpen)} className="text-[#888] hover:text-white">
          {mobileMenuOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

      {/* Sidebar */}
      <aside className={`w-full md:w-64 bg-[#0a0a0a] border-r border-[#222] flex-shrink-0 transition-all ${mobileMenuOpen ? 'block' : 'hidden md:block'}`}>
        <nav className="p-4 space-y-1">
          <Link to="/dashboard" className={navClass("/dashboard")}>
            <LayoutDashboard className="mr-3 h-4 w-4" /> Dashboard
          </Link>
          <Link to="/dashboard/products" className={navClass("/dashboard/products")}>
            <Package className="mr-3 h-4 w-4" /> My Products
          </Link>
          <Link to="/dashboard/projects" className={navClass("/dashboard/projects")}>
            <FolderGit2 className="mr-3 h-4 w-4" /> My Projects
          </Link>
          <Link to="/dashboard/billing" className={navClass("/dashboard/billing")}>
            <CreditCard className="mr-3 h-4 w-4" /> Billing & Invoices
          </Link>
          <Link to="/dashboard/documents" className={navClass("/dashboard/documents")}>
            <FileText className="mr-3 h-4 w-4" /> Secure Documents
          </Link>
          <Link to="/dashboard/support" className={navClass("/dashboard/support")}>
            <LifeBuoy className="mr-3 h-4 w-4" /> Support
          </Link>
          <Link to="/dashboard/settings" className={navClass("/dashboard/settings")}>
            <Settings className="mr-3 h-4 w-4" /> Settings
          </Link>
          
          <button onClick={handleLogout} className="flex w-full items-center px-3 py-2 text-xs font-bold uppercase tracking-widest rounded-sm text-[#ef4444] hover:bg-red-950/30 transition-colors mt-8">
            <LogOut className="mr-3 h-4 w-4" /> Logout
          </button>
        </nav>
      </aside>

      {/* Main Content */}
      <main className="flex-1 overflow-y-auto p-4 md:p-8">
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
      </main>
    </div>
  );
}
