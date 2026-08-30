import { useEffect, useState } from "react";
import { auth, db } from "@/lib/firebase";
import { collection, query, where, getDocs, doc, getDoc } from "firebase/firestore";
import { formatCurrency, formatDate } from "@/lib/utils";
import { Button } from "@/components/ui/button";
import { Link, useLocation } from "react-router";
import { Package, CheckCircle2, Sparkles, ArrowRight, ShieldCheck } from "lucide-react";
import { initialProducts } from "@/lib/seed";

export default function DashboardProducts() {
  const [orders, setOrders] = useState<any[]>([]);
  const [productsCache, setProductsCache] = useState<Record<string, any>>({});
  const [loading, setLoading] = useState(true);
  const [cancellingId, setCancellingId] = useState<string | null>(null);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const location = useLocation();

  useEffect(() => {
    const params = new URLSearchParams(location.search);
    if (params.get("success") === "true") {
      setSuccess("🎉 Payment verified successfully! Your plan is active and ready to use.");
    }
    fetchOrders();
  }, [location.search]);

  const fetchOrders = async () => {
    if (!auth.currentUser) return;
    try {
      const q = query(collection(db, "orders"), where("user_id", "==", auth.currentUser.uid));
      const snap = await getDocs(q);
      const fetchedOrders = snap.docs.map(doc => ({ id: doc.id, ...doc.data() } as any));
      setOrders(fetchedOrders);
      
      const pCache: Record<string, any> = {};
      for (const order of fetchedOrders) {
        if (!pCache[order.product_id]) {
          try {
            const pSnap = await getDoc(doc(db, "products", order.product_id));
            if (pSnap.exists()) {
              pCache[order.product_id] = pSnap.data();
            } else {
              const localFallback = initialProducts.find(p => p.id === order.product_id);
              if (localFallback) pCache[order.product_id] = localFallback;
            }
          } catch {
            const localFallback = initialProducts.find(p => p.id === order.product_id);
            if (localFallback) pCache[order.product_id] = localFallback;
          }
        }
      }
      setProductsCache(pCache);
    } catch (err: any) {
      setError(err.message || "Error fetching orders.");
    } finally {
      setLoading(false);
    }
  };

  const handleCancelSubscription = async (orderId: string, razorpaySubId?: string) => {
    if (!razorpaySubId) {
      setError("This is a one-time order or it does not have a linked subscription.");
      return;
    }
    
    if (!confirm("Are you sure you want to cancel this subscription? This action cannot be undone.")) return;
    
    setCancellingId(orderId);
    setError("");
    setSuccess("");
    try {
      const res = await fetch("/api/payment/cancel-subscription", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ subscriptionId: razorpaySubId })
      });
      
      if (!res.ok) {
         const data = await res.json();
         throw new Error(data.error || "Failed to cancel subscription");
      }
      
      setSuccess("Subscription cancelled successfully.");
      setTimeout(() => setSuccess(""), 5000);
      fetchOrders(); // Refresh
    } catch (err: any) {
       console.error("Cancellation error:", err);
       setError(err.message);
    } finally {
       setCancellingId(null);
    }
  };

  if (loading) return <div className="p-8 text-[#888] animate-pulse">Loading active products and plans...</div>;

  return (
    <div className="space-y-6">
      <div className="flex justify-between items-center">
        <div>
          <h2 className="font-serif text-2xl tracking-tight text-white">Active Plans & Subscriptions</h2>
          <p className="text-xs text-[#888] mt-1">Manage your active decentralized infrastructure, licenses, and services.</p>
        </div>
        <Button asChild variant="outline" size="sm">
          <Link to="/pricing">Browse All Plans</Link>
        </Button>
      </div>
      
      {error && <div className="p-4 text-red-500 bg-red-500/10 rounded-2xl text-sm border border-red-500/20">{error}</div>}
      
      {success && (
        <div className="p-5 text-green-400 bg-green-950/40 border border-green-500/50 rounded-2xl text-sm flex items-center justify-between shadow-[0_0_20px_-3px_rgba(34,197,94,0.2)] animate-in fade-in duration-300">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-full bg-green-500/20 flex items-center justify-center text-green-400">
              <Sparkles className="w-4 h-4" />
            </div>
            <div>
              <p className="font-bold text-white text-base">Plan Activated Successfully!</p>
              <p className="text-xs text-green-300/80">{success}</p>
            </div>
          </div>
          <Button size="sm" variant="outline" className="border-green-500/40 text-green-300 hover:bg-green-500/10" asChild>
            <Link to="/dashboard/billing">View Invoice</Link>
          </Button>
        </div>
      )}

      {orders.length === 0 ? (
        <div className="bg-[#12141A] p-12 text-center rounded-3xl border border-[#22252D]">
          <Package className="w-10 h-10 text-[#333] mx-auto mb-4" />
          <h3 className="text-white font-serif text-xl font-bold mb-2">No Active Subscriptions Yet</h3>
          <p className="text-[#888] text-sm mb-6 max-w-md mx-auto">Get started with one of our pre-audited Web3 launch platforms or enterprise infrastructure plans.</p>
          <Button asChild className="bg-[#3B82F6] hover:bg-[#2563EB] text-white">
            <Link to="/pricing">Explore Pricing & Plans</Link>
          </Button>
        </div>
      ) : (
        <div className="grid grid-cols-1 gap-6">
          {orders.map(order => {
            const product = productsCache[order.product_id] || initialProducts.find(p => p.id === order.product_id);
            const isSubscription = order.type === 'subscription';
            const isActive = order.status === 'active' || order.status === 'paid';
            
            return (
              <div key={order.id} className={`bg-[#12141A] rounded-3xl border ${isActive ? 'border-[#3B82F6]/40 shadow-[0_0_20px_-5px_rgba(59,130,246,0.1)]' : 'border-[#22252D]'} p-6 sm:p-8 flex flex-col justify-between gap-6`}>
                <div className="flex flex-col md:flex-row justify-between md:items-start gap-4">
                  <div>
                    <div className="flex items-center gap-3">
                      <h3 className="text-xl font-serif text-white">{product ? product.name : order.product_id}</h3>
                      <span className={`inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-bold uppercase tracking-wider ${isActive ? 'bg-green-500/10 text-green-400 border border-green-500/30' : 'bg-neutral-500/10 text-neutral-400 border border-neutral-500/30'}`}>
                        {isActive && <CheckCircle2 className="w-3 h-3" />}
                        {order.status || 'Active'}
                      </span>
                    </div>
                    
                    <p className="text-xs text-[#888] mt-2 leading-relaxed">
                      {product?.description || "High-performance Web3 infrastructure and smart contract environment."}
                    </p>

                    <div className="flex flex-wrap gap-4 mt-4 text-xs font-semibold text-[#888] tracking-wider">
                      <span>Order #{order.id.slice(0, 8).toUpperCase()}</span>
                      <span>•</span>
                      <span>Activated: {order.start_date ? formatDate(order.start_date.toDate ? order.start_date.toDate() : new Date(order.start_date)) : 'Today'}</span>
                      {order.renewal_date && isActive && (
                        <>
                          <span>•</span>
                          <span className="text-[#3B82F6]">Next Renewal: {formatDate(order.renewal_date.toDate ? order.renewal_date.toDate() : new Date(order.renewal_date))}</span>
                        </>
                      )}
                      {order.cancelled_at && (
                        <>
                          <span>•</span>
                          <span className="text-red-400">Cancelled: {formatDate(order.cancelled_at.toDate())}</span>
                        </>
                      )}
                    </div>
                  </div>
                  
                  <div className="text-left md:text-right flex-shrink-0">
                    <p className="font-mono text-white text-2xl font-bold">{formatCurrency(order.amount || 0)}</p>
                    <p className="text-xs uppercase tracking-widest text-[#666] mt-0.5 font-semibold">
                      {order.type === 'subscription' ? 'Recurring' : 'One-time'}
                    </p>
                  </div>
                </div>

                {product?.features && (
                  <div className="border-t border-[#22252D] pt-4 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2">
                    {product.features.slice(0, 3).map((f: string, i: number) => (
                      <div key={i} className="flex items-center text-xs text-[#aaa]">
                        <CheckCircle2 className="w-3.5 h-3.5 text-[#3B82F6] mr-2 flex-shrink-0" />
                        <span>{f}</span>
                      </div>
                    ))}
                  </div>
                )}
                
                <div className="border-t border-[#22252D] pt-4 flex flex-wrap items-center justify-between gap-4">
                  <div className="flex items-center gap-2 text-xs text-[#888]">
                    <ShieldCheck className="w-4 h-4 text-[#3B82F6]" />
                    <span>Smart Contract SLA & Support Active</span>
                  </div>

                  <div className="flex items-center gap-3">
                    <Button variant="default" size="sm" className="bg-[#3B82F6] hover:bg-[#2563EB] text-white" asChild>
                      <Link to="/dashboard/projects">Open Workspace <ArrowRight className="w-3.5 h-3.5 ml-1" /></Link>
                    </Button>

                    {isSubscription && isActive && (
                      <Button 
                        variant="outline" 
                        size="sm" 
                        onClick={() => handleCancelSubscription(order.id, order.razorpay_subscription_id)}
                        disabled={cancellingId === order.id}
                        className="border-red-500/30 text-red-400 hover:bg-red-500/10 hover:text-red-400"
                      >
                        {cancellingId === order.id ? 'Cancelling...' : 'Cancel Subscription'}
                      </Button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

